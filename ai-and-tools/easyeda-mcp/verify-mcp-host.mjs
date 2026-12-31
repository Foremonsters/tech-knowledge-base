import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { writeFileSync } from 'node:fs';
const dir=dirname(fileURLToPath(import.meta.url));
const request=(id,method,params={})=>({jsonrpc:'2.0',id,method,params});
const calls=[request(1,'initialize',{protocolVersion:'2025-06-18',capabilities:{},clientInfo:{name:'local-host-check',version:'1'}}),{jsonrpc:'2.0',method:'notifications/initialized'},request(2,'tools/list'),request(3,'tools/call',{name:'eda_ro_status',arguments:{}})];
const result=spawnSync(process.execPath,[join(dir,'mcp-readonly.mjs')],{cwd:dir,encoding:'utf8',input:calls.map(x=>JSON.stringify(x)).join('\n')+'\n',timeout:50000,maxBuffer:8*1024*1024,windowsHide:true});
const responses=[];
for(const line of (result.stdout||'').split(/\r?\n/)){try{responses.push(JSON.parse(line));}catch{}}
const init=responses.find(x=>x.id===1)?.result;
const listed=responses.find(x=>x.id===2)?.result?.tools||[];
const status=responses.find(x=>x.id===3)?.result;
let payload={};try{payload=JSON.parse(status?.content?.[0]?.text||'{}');}catch{}
const windows=Array.isArray(payload.windows)?payload.windows:[];
const report={checkedAt:new Date().toISOString(),mcpHandshake:init?.serverInfo?.name==='easyeda-readonly',toolCount:listed.length,allReadOnly:listed.length===12&&listed.every(x=>x.annotations?.readOnlyHint===true),statusCallOk:!!status&&!status.isError,gatewayPort:payload.port??null,edaConnected:payload.edaConnected===true,paired:payload.paired===true,project:typeof payload.project==='string'?payload.project:payload.project?.name??null,editorSessions:windows.map(w=>({online:w.online===true,runtime:!!w.runtime,project:w.project?.name??null,document:w.document?.name??null,type:w.document?.type??null})),error:status?.isError?payload.error??'MCP status returned an error':result.error?String(result.error.code??'PROCESS_ERROR'):status?null:'No MCP status response'};
if(!process.argv.includes('--no-save'))writeFileSync(join(dir,'direct-mcp-host-test.json'),JSON.stringify(report,null,2)+'\n','utf8');
console.log(JSON.stringify(report,null,2));
process.exitCode=report.statusCallOk&&report.edaConnected&&report.paired?0:1;
