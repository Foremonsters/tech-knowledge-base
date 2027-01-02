# 更新日志

按日期记录笔记和资源的新增、补充、修订。历史日期保留；同日更新合并。

## 2027-01-03

- 新建高速 PCB 下级目录“信号完整性”，新增[PCB 差分对设计基础](%E9%AB%98%E9%80%9FPCB%E4%B8%8E%E4%BF%A1%E5%8F%B7%E5%AE%8C%E6%95%B4%E6%80%A7/%E4%BF%A1%E5%8F%B7%E5%AE%8C%E6%95%B4%E6%80%A7/PCB%E5%B7%AE%E5%88%86%E5%AF%B9%E8%AE%BE%E8%AE%A1%E5%9F%BA%E7%A1%80.md)：依据 Phil's Lab #83 英文转录梳理差分信号、参考平面、差分阻抗、线宽线距、等时和端接，补充 BGA 扇出，配套七幅原创 SVG 与视频时间索引。更新首页、专题索引和视频资源。

## 2026-12-31

- 新增 AI 与工具专题 [ChatGPT / Codex 接入嘉立创 EDA：只读 MCP 的完整实践](ai-and-tools/easyeda-mcp/README.md)：实测记录 Gateway 配对、localhost 隔离、插件 stdio 路径校验、会话工具未发现、全局注册与多编辑器定位；新增[原创链路图](assets/images/easyeda-mcp-readonly-architecture.svg)、[只读适配器](ai-and-tools/easyeda-mcp/mcp-readonly.mjs)、[本机自检](ai-and-tools/easyeda-mcp/verify-mcp-host.mjs)。更新首页、AI 与工具索引和高速 PCB 关联入口；仅公开去标识的技术记录，不含认证信息或工程数据。

## 2026-12-30

- 补充[布线优先级/电源网络：SW 节点与两种主要干扰](%E9%AB%98%E9%80%9FPCB%E4%B8%8E%E4%BF%A1%E5%8F%B7%E5%AE%8C%E6%95%B4%E6%80%A7/%E5%B8%83%E7%BA%BF%E4%BC%98%E5%85%88%E7%BA%A7/%E7%94%B5%E6%BA%90%E7%BD%91%E7%BB%9C.md)，新增[同步 Buck 开关波形](assets/images/pcb-buck-sw-node-waveform.svg)、[高 dv/dt 与高 di/dt 干扰对照](assets/images/pcb-switching-noise-dvdt-didt.svg)、[开关电源布局优劣对照](assets/images/pcb-buck-layout-two-noise-mechanisms.svg)三幅原创 SVG；补充耦合公式、示例与输入侧快速换流回路说明，更新分类索引。

- 新建高速 PCB 下级目录[布线优先级](%E9%AB%98%E9%80%9FPCB%E4%B8%8E%E4%BF%A1%E5%8F%B7%E5%AE%8C%E6%95%B4%E6%80%A7/%E5%B8%83%E7%BA%BF%E4%BC%98%E5%85%88%E7%BA%A7/README.md)：独立整理电源网络、GND 网络、高速差分信号、高速时钟、DDR 总线、微弱模拟信号、普通 GPIO 七类短笔记；配套七张原创高清中文 PNG，解释各类网络的优先布线约束及物理原因，附检查清单、关联章节及厂商参考；更新首页与高速 PCB 专题索引。

- 新增高速 PCB 第 11 章[PCB走线设计入门](%E9%AB%98%E9%80%9FPCB%E4%B8%8E%E4%BF%A1%E5%8F%B7%E5%AE%8C%E6%95%B4%E6%80%A7/11-PCB%E8%B5%B0%E7%BA%BF%E8%AE%BE%E8%AE%A1%E5%85%A5%E9%97%A8.md)：依据 Phil's Lab #112 英文自动字幕，按初学者的概念顺序整理走线几何、RLC、供电回路、受控阻抗、延时匹配与布线检查，新增五幅原创高清 PNG 图；示例注明模型和适用范围，更新首页、专题索引、视频资源及第 01、06 章关联入口。

- 新增高速 PCB 第 10 章[传输线反射与波形叠加](%E9%AB%98%E9%80%9FPCB%E4%B8%8E%E4%BF%A1%E5%8F%B7%E5%AE%8C%E6%95%B4%E6%80%A7/10-%E4%BC%A0%E8%BE%93%E7%BA%BF%E5%8F%8D%E5%B0%84%E4%B8%8E%E6%B3%A2%E5%BD%A2%E5%8F%A0%E5%8A%A0.md)：根据学习问答整理负载边界条件、反射系数正负、负载阻抗、反射功率、同频正弦波叠加与多次反射；新增五幅原创高清 PNG 图（预渲染中文和数学标签），复用第 09 章的理想波形对比；更新首页、专题索引和第 04、09 章关联入口。

- 新增高速 PCB 第 09 章[数字边沿与EMI/SI设计方法](%E9%AB%98%E9%80%9FPCB%E4%B8%8E%E4%BF%A1%E5%8F%B7%E5%AE%8C%E6%95%B4%E6%80%A7/09-%E6%95%B0%E5%AD%97%E8%BE%B9%E6%B2%BF%E4%B8%8EEMI-SI%E8%AE%BE%E8%AE%A1%E6%96%B9%E6%B3%95.md)：依据 Phil's Lab #64 技术讲解字幕和关键幻灯片，整理时间轴、场与微带/带状线、数字边沿、IBIS、临界长度、端接、叠层及 EMI/SI 设计检查；重新核算视频内外层临界长度示例，纠正 35/41 mm 的对应关系。新增七幅原创 SVG：[场线对比](assets/images/pcb-emi-microstrip-stripline-fields.svg)、[边沿与关注频率](assets/images/pcb-emi-edge-bandwidth.svg)、[IBIS 时间定义](assets/images/pcb-emi-ibis-ramp.svg)、[临界长度](assets/images/pcb-emi-critical-length.svg)、[四层叠层](assets/images/pcb-emi-stackup-four-layer.svg)、[端接拓扑](assets/images/pcb-emi-termination-topologies.svg)、[端接波形](assets/images/pcb-emi-termination-waveforms.svg)。更新首页、专题索引、资源与关联章节入口。

- 新增高速 PCB 第 08 章[过孔结构与高频设计](%E9%AB%98%E9%80%9FPCB%E4%B8%8E%E4%BF%A1%E5%8F%B7%E5%AE%8C%E6%95%B4%E6%80%A7/08-%E8%BF%87%E5%AD%94%E7%BB%93%E6%9E%84%E4%B8%8E%E9%AB%98%E9%A2%91%E8%AE%BE%E8%AE%A1.md)：基于 Phil's Lab #77 截图及配套作者文章，按六类过孔设计知识组织，补充参考平面、回流、寄生参数及定量教学表。新增八幅原创 SVG：[过孔结构](assets/images/pcb-via-anatomy.svg)、[信号寄生模型](assets/images/pcb-signal-via-model.svg)、[电源并联过孔](assets/images/pcb-power-via-parallel.svg)、[回流转换](assets/images/pcb-transfer-via-return.svg)、[参考面切换](assets/images/pcb-via-reference-change.svg)、[地缝合](assets/images/pcb-ground-stitching.svg)、[屏蔽围栏](assets/images/pcb-via-fence.svg)、[反焊盘空洞](assets/images/pcb-via-antipad-voiding.svg)。更新首页、专题索引、第 05 章关联入口及视频收藏，保留历史日期。

## 2026-12-29

- 补充高速 PCB 第 04 章[传输线与受控阻抗：差分阻抗、3H 间距与串扰](%E9%AB%98%E9%80%9FPCB%E4%B8%8E%E4%BF%A1%E5%8F%B7%E5%AE%8C%E6%95%B4%E6%80%A7/04-%E4%BC%A0%E8%BE%93%E7%BA%BF%E4%B8%8E%E5%8F%97%E6%8E%A7%E9%98%BB%E6%8A%97.md)，新增[差分对间距几何](assets/images/pcb-differential-pair-spacing.svg)、[参考平面高度与电磁场扩展](assets/images/pcb-reference-plane-field-spread.svg)、[差分阻抗耦合曲线](assets/images/pcb-differential-impedance-ratio.svg)三幅原创图；扩充静态参数表及离线计算器，更新分类索引。

- 新建[高速PCB与信号完整性](%E9%AB%98%E9%80%9FPCB%E4%B8%8E%E4%BF%A1%E5%8F%B7%E5%AE%8C%E6%95%B4%E6%80%A7/README.md)专题：七章笔记、六幅原创 SVG 示意图、微带线阻抗和铜厚载流量静态对照表，以及[离线交互计算器](%E9%AB%98%E9%80%9FPCB%E4%B8%8E%E4%BF%A1%E5%8F%B7%E5%AE%8C%E6%95%B4%E6%80%A7/PCB%E5%8F%82%E6%95%B0%E8%AE%A1%E7%AE%97%E5%99%A8.html)；补充厂商教程、视频及工程社区讨论索引，更新首页分类索引。
- 新增半导体工艺专题[薄膜沉积技术（CVD、PVD与ALD）](%E5%8D%8A%E5%AF%BC%E4%BD%93%E5%B7%A5%E8%89%BA/%E8%96%84%E8%86%9C%E6%B2%89%E7%A7%AF%E6%8A%80%E6%9C%AF%EF%BC%88CVD%E3%80%81PVD%E4%B8%8EALD%EF%BC%89.md)，配套四幅原创图：[CVD流程](assets/images/cvd-deposition-flow.svg)、[PVD蒸发与溅射](assets/images/pvd-deposition-mechanisms.svg)、[ALD四步循环](assets/images/ald-deposition-cycle.svg)及[沟槽台阶覆盖对比](assets/images/deposition-step-coverage.svg)；补充适用条件、优缺点、工程选型及 MOS 栅介质联系，更新首页索引。
- 新增半导体工艺专题[扩散与离子注入](%E5%8D%8A%E5%AF%BC%E4%BD%93%E5%B7%A5%E8%89%BA/%E6%89%A9%E6%95%A3%E4%B8%8E%E7%A6%BB%E5%AD%90%E6%B3%A8%E5%85%A5.md)与[退火与杂质激活](%E5%8D%8A%E5%AF%BC%E4%BD%93%E5%B7%A5%E8%89%BA/%E9%80%80%E7%81%AB%E4%B8%8E%E6%9D%82%E8%B4%A8%E6%BF%80%E6%B4%BB.md)，配套五幅原创示意图：[扩散剖面流程](assets/images/dopant-diffusion-flow.svg)、[离子注入流程](assets/images/ion-implantation-flow.svg)、[浓度深度分布](assets/images/dopant-depth-profiles.svg)、[退火晶格与激活](assets/images/annealing-activation-lattice.svg)、[热预算与再扩散](assets/images/annealing-thermal-budget.svg)；补充工程参数、模型和思考问题，更新首页索引。
- 新增半导体工艺专题[硅的氧化与掩蔽作用](%E5%8D%8A%E5%AF%BC%E4%BD%93%E5%B7%A5%E8%89%BA/%E7%A1%85%E7%9A%84%E6%B0%A7%E5%8C%96%E4%B8%8E%E6%8E%A9%E8%94%BD%E4%BD%9C%E7%94%A8.md)，配套[热氧化三步剖面图](assets/images/silicon-thermal-oxidation-flow.svg)和[硅消耗厚度示意图](assets/images/silicon-oxidation-consumption.svg)；更新半导体工艺分类索引。
- 新建半导体工艺分类，新增[光刻与刻蚀的完整流程](%E5%8D%8A%E5%AF%BC%E4%BD%93%E5%B7%A5%E8%89%BA/%E5%85%89%E5%88%BB%E4%B8%8E%E5%88%BB%E8%9A%80%E7%9A%84%E5%AE%8C%E6%95%B4%E6%B5%81%E7%A8%8B.md)，配套[原创六步开窗剖面图](assets/images/photolithography-etching-flow.svg)，补充光刻与刻蚀的关系、关键工艺参数及入门资料。
- 更新首页分类索引。

## 2026-12-27

- 建立私有知识库、首页、维护规则和[统一笔记模板](templates/note.md)。
- 新增[图文教程收藏](resources/websites.md)与[实验视频收藏](resources/videos.md)。
- 新增硬件专题：[电容](hardware/capacitor-nonidealities.md)、[电感](hardware/inductor-nonidealities.md)、[测量寄生参数](hardware/measurement-parasitics.md)。
- 新增半导体专题：[二极管反向恢复](semiconductor/diode-reverse-recovery.md)、[MOSFET 非理想性](semiconductor/mosfet-nonidealities.md)。
- 新增模拟电路专题：[运放非理想性](circuits/opamp-nonidealities.md)。
- 增加原创概念曲线与等效电路图，均注明示意用途。
- 建立 AI 与工具、科研分类入口；后续按需要补充。


---
*更新时间：2026-12-27（北京时间）*

*更新时间：2026-12-29（北京时间）*

*更新时间：2026-12-30（北京时间）*

*更新时间：2026-12-31（北京时间）*

*更新时间：2027-01-03（北京时间）*
