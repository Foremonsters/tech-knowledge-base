// Local stdio MCP adapter for the already configured Run API Gateway.
// It exposes only fixed, read-only operations, never arbitrary JS or EDA methods.
import readline from 'node:readline';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const dir = path.dirname(fileURLToPath(import.meta.url));
const bridge = path.join(dir, 'bridge.mjs');
const env = {...process.env, EASYEDA_GATEWAY_HOME: path.join(dir, 'runtime')};
for (const name of ['EASYEDA_GATEWAY_URL','EASYEDA_GATEWAY_TOKEN','EASYEDA_GATEWAY_HOST','EASYEDA_GATEWAY_PORT','EASYEDA_GATEWAY_WINDOW']) delete env[name];

const semantic = Object.freeze({
  eda_ro_context: ['eda_context', {}],
  eda_ro_project: ['eda_project', {action:'get_status'}],
  eda_ro_schematic: ['eda_schematic', {action:'get_snapshot'}],
  eda_ro_pcb: ['eda_pcb', {action:'get_snapshot'}],
  eda_ro_stackup: ['eda_pcb', {action:'get_stackup'}],
  eda_ro_netlist: ['eda_check', {action:'get_netlist'}],
});

// Exact parameterless getters listed by PCB_Drc in the official API reference
// and present in the user's version 4.1.148 gateway API index. The live
// signature is checked via eda_api before any low-level getter is invoked.
const getters = Object.freeze({
  eda_ro_rule_config: 'getCurrentRuleConfiguration',
  eda_ro_net_rules: 'getNetRules',
  eda_ro_net_classes: 'getAllNetClasses',
  eda_ro_diff_pairs: 'getAllDifferentialPairs',
  eda_ro_length_groups: 'getAllEqualLengthNetGroups',
});

const desc = {
  eda_ro_status: 'List connected EasyEDA Pro windows and current project/page names. Call this first; does not change the editor.',
  eda_ro_context: 'Read the selected window context and runtime capabilities.',
  eda_ro_project: 'Read the selected open project and document list.',
  eda_ro_schematic: 'Read the snapshot of the currently active schematic page. User must open the desired page.',
  eda_ro_pcb: 'Read the active PCB snapshot (components, tracks, vias and other available geometry). User must open the PCB.',
  eda_ro_stackup: 'Read layer stack and layer properties of the active PCB.',
  eda_ro_netlist: 'Read the netlist of the currently active schematic or PCB document.',
  eda_ro_rule_config: 'Read the active PCB design rule configuration and values, using the fixed PCB_Drc getter.',
  eda_ro_net_rules: 'Read which rule names are assigned to each PCB network and network class.',
  eda_ro_net_classes: 'Read network class definitions and their members on the active PCB.',
  eda_ro_diff_pairs: 'Read the active PCB differential pair definitions.',
  eda_ro_length_groups: 'Read the active PCB equal-length net group definitions.',
};
const tools = Object.keys(desc).map(name=>({
  name, description:desc[name],
  inputSchema:{type:'object',properties:name==='eda_ro_status'?{}:{window:{type:'string',minLength:1,maxLength:512,description:'Exact clientId from eda_ro_status, or unique project name. Required when multiple editor windows are connected.'}},additionalProperties:false},
  annotations:{readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false},
}));

function redact(key,value){
  return /^(pairingCode|agentToken|serverToken|accessToken|token|authorization|secret)$/i.test(key)?'[redacted]':value;
}
function invokeCli(args){
  const result=spawnSync(process.execPath,[bridge,...args],{cwd:dir,env,encoding:'utf8',windowsHide:true,maxBuffer:32*1024*1024,timeout:40000});
  if(result.error) throw new Error(result.error.message);
  let payload;
  try {payload=JSON.parse(result.stdout);} catch {
    throw new Error('Gateway unavailable or invalid response. Keep start-local.cmd and EDA bridge panel open.');
  }
  if(result.status!==0||payload?.status==='error'||payload?.ok===false){
    const message=payload?.error?.message||payload?.message||'Gateway call failed';
    throw new Error(`${payload?.error?.code||'GATEWAY_ERROR'}: ${message}`);
  }
  return payload;
}
function call(tool, payload){
  // Never start a second gateway or overwrite the user's running endpoint.
  return invokeCli(['call',tool,JSON.stringify(payload),'--no-start','--timeout','25000']);
}
function status(){return invokeCli(['status']);}

function chooseWindow(info, selector){
  if(info.edaConnected!==true) throw new Error('EDA_NOT_CONNECTED: open Run API Gateway in the EDA editor and keep its panel open.');
  const windows=(info.windows||[]).filter(w=>w.online&&w.runtime&&w.project&&w.clientId);
  const matches=selector?windows.filter(w=>w.clientId===selector||w.project.name===selector||w.project.uuid===selector):windows;
  if(matches.length!==1) throw new Error(`WINDOW_REQUIRED: select exactly one active editor using its clientId. ${JSON.stringify(windows.map(w=>({clientId:w.clientId,project:w.project?.name,document:w.document?.name,type:w.document?.type})))}`);
  if(matches[0].busy) throw new Error('WINDOW_BUSY: wait until the selected editor is idle.');
  return matches[0];
}
function checkedGetter(name,w){
  if(!String(w.document?.type||'').toLowerCase().includes('pcb')) throw new Error('PCB_REQUIRED: open the PCB page manually and use eda_ro_status again.');
  const method=getters[name];
  const documentation=call('eda_api',{className:'PCB_Drc',methodName:method,window:w.clientId});
  // Refuse unless the current API returns a recognizable zero-argument signature.
  const text=JSON.stringify(documentation);
  const zeroArgs=new RegExp(method+'\\s*\\(\\s*\\)');
  const explicitEmpty=(text.includes('"name":"'+method+'"')||text.includes('"methodName":"'+method+'"'))&&/"(?:parameters|params)":\[\]/.test(text);
  if(!zeroArgs.test(text)&&!explicitEmpty) throw new Error('API_SIGNATURE_UNVERIFIED: the current gateway does not expose a verifiable zero-argument signature for '+method+'. No getter was executed.');
  return call('eda_call',{className:'PCB_Drc',method,args:[],intent:'Read-only PCB design constraint inspection',window:w.clientId});
}

function result(value,isError=false){
  let s=JSON.stringify(value,redact,2);
  if(s.length>1_500_000) return {content:[{type:'text',text:'Output exceeds the safe response size; request a narrower document or inspect the locally exported data.'}],isError:true};
  return {content:[{type:'text',text:s}],isError};
}
function run(name,args){
  if(!Object.hasOwn(desc,name)) return result({error:'TOOL_NOT_ALLOWED: this server exposes read-only operations only.'},true);
  if(!args||typeof args!=='object'||Array.isArray(args)||Object.keys(args).some(k=>k!=='window'||name==='eda_ro_status')||('window' in args&&(typeof args.window!=='string'||!args.window.trim()||args.window.length>512||/[\x00-\x1f]/.test(args.window)))) return result({error:'INVALID_ARGUMENTS: only a valid window selector is permitted.'},true);
  try{
    const info=status();
    if(name==='eda_ro_status') return result(info);
    const w=chooseWindow(info,args.window);
    if(Object.hasOwn(getters,name)) return result(checkedGetter(name,w));
    if((name==='eda_ro_pcb'||name==='eda_ro_stackup')&&!String(w.document?.type||'').toLowerCase().includes('pcb')) return result({error:'PCB_REQUIRED: open the PCB page manually first.'},true);
    if(name==='eda_ro_schematic'&&!String(w.document?.type||'').toLowerCase().includes('schematic')) return result({error:'SCHEMATIC_REQUIRED: open the schematic page manually first.'},true);
    const [tool,payload]=semantic[name];
    return result(call(tool,{...payload,window:w.clientId}));
  }catch(e){return result({error:e instanceof Error?e.message:String(e)},true);}
}

const supported=['2025-11-25','2025-06-18','2025-03-26','2024-11-05'];
function handle(req){
  if(!req||req.jsonrpc!=='2.0'||typeof req.method!=='string') return {jsonrpc:'2.0',id:req?.id??null,error:{code:-32600,message:'Invalid request'}};
  if(!Object.hasOwn(req,'id')) return null;
  const base={jsonrpc:'2.0',id:req.id};
  switch(req.method){
    case 'initialize': return {...base,result:{protocolVersion:supported.includes(req.params?.protocolVersion)?req.params.protocolVersion:supported[0],capabilities:{tools:{listChanged:false}},serverInfo:{name:'easyeda-readonly',version:'1.0.0'},instructions:'Inspect only already-open EasyEDA Pro documents. First list windows; choose the exact clientId. This server does not edit, save, order, route, run scripts or switch documents.'}};
    case 'ping': return {...base,result:{}};
    case 'tools/list': return {...base,result:{tools}};
    case 'tools/call': return {...base,result:run(req.params?.name,req.params?.arguments??{})};
    default: return {...base,error:{code:-32601,message:'Method not found'}};
  }
}
const rl=readline.createInterface({input:process.stdin,crlfDelay:Infinity,terminal:false});
rl.on('line',line=>{
  if(!line.trim()) return;
  let response;
  try{response=handle(JSON.parse(line));}catch(e){response={jsonrpc:'2.0',id:null,error:{code:-32700,message:'Parse error'}};}
  if(response) process.stdout.write(JSON.stringify(response,redact)+'\n');
});
