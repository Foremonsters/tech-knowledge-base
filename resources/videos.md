# 实验与演示视频

**阅读方式：** 不追求看完所有视频。先读专题笔记，再带着一个具体问题观看关键实验与对比波形。本清单依据视频页面上的实验介绍筛选，不代表已完整观看。

| 视频 | 看点 | 对应笔记 |
|---|---|---|
| [EEVblog #859 Bypass / Decoupling Capacitor Tutorial](https://www.youtube.com/watch?v=BcJ6UdDx1vg) | 用阻抗分析仪演示去耦电容与寄生效应 | [电容](../hardware/capacitor-nonidealities.md) |
| [EEVblog #1085 Bypass Capacitors Visualised](https://www.youtube.com/watch?v=1xicZF9glH0) | 位置、类型与回路面积如何影响噪声 | [电容](../hardware/capacitor-nonidealities.md) |
| [w2aew #201 Diode Reverse Recovery](https://www.youtube.com/watch?v=SBqLOrlA7QI) · [B站同主题实验](https://www.bilibili.com/video/BV1XP4y117EC/) | 反向偏置后为何有短时反向电流 | [二极管](../semiconductor/diode-reverse-recovery.md) |
| [Element14 Measuring a MOSFET's Miller Plateau](https://www.youtube.com/watch?v=bw_ZIye2j64) · [B站通俗讲解](https://www.bilibili.com/video/BV1QA4y1R7gJ/) | 实测栅极平台与开关波形 | [MOSFET](../semiconductor/mosfet-nonidealities.md) |
| [w2aew #172 Op Amp GBW and Slew Rate](https://www.youtube.com/watch?v=UooUGC7tNRg) · [TI Slew Rate Lab](https://www.ti.com/video/4078795309001) | 实际 LM358 的带宽、幅度限制 | [运放](../circuits/opamp-nonidealities.md) |
| [Pico Technology You're testing your PCB wrong](https://www.youtube.com/watch?v=P4e7Tjz6iFc) · [w2aew #68](https://www.youtube.com/watch?v=zodpCuxwn_o) | 长地线与接地弹簧测量结果对比 | [探头寄生](../hardware/measurement-parasitics.md) |


---
*更新时间：2026-12-27（北京时间）*

## 高速PCB与信号完整性

| 视频 | 看点 | 对应笔记 |
|---|---|---|
| [Phil's Lab #56：PCB Stack-Up and Build-Up](https://fedevel.com/blog/pcb-stack-up-and-build-up-phils-lab-56) | PCB制造叠层、介质与参考平面 | [六层PCB叠层与换层](../%E9%AB%98%E9%80%9FPCB%E4%B8%8E%E4%BF%A1%E5%8F%B7%E5%AE%8C%E6%95%B4%E6%80%A7/05-%E5%85%AD%E5%B1%82PCB%E5%8F%A0%E5%B1%82%E4%B8%8E%E6%8D%A2%E5%B1%82.md) |
| [Phil's Lab #64：PCB Design for EMI & SI](https://fedevel.com/blog/pcb-design-for-emi-si-phils-lab-64) | 电磁场、上升时间、参考层与换层 | [高频回流与跨分割](../%E9%AB%98%E9%80%9FPCB%E4%B8%8E%E4%BF%A1%E5%8F%B7%E5%AE%8C%E6%95%B4%E6%80%A7/02-%E9%AB%98%E9%A2%91%E5%9B%9E%E6%B5%81%E4%B8%8E%E8%B7%A8%E5%88%86%E5%89%B2.md) |

---
*更新时间：2026-12-29（北京时间）*

### 过孔与回流路径（补充）

| 视频 | 看点 | 对应笔记 |
|---|---|---|
| [Phil's Lab #77：PCB Vias 101](https://www.youtube.com/watch?v=WPT96w3eLAM) | 过孔尺寸、供电、换层回流、缝合与平面空洞；依据截图与作者配套文章整理，视频待完整观看 | [过孔结构与高频设计](../%E9%AB%98%E9%80%9FPCB%E4%B8%8E%E4%BF%A1%E5%8F%B7%E5%AE%8C%E6%95%B4%E6%80%A7/08-%E8%BF%87%E5%AD%94%E7%BB%93%E6%9E%84%E4%B8%8E%E9%AB%98%E9%A2%91%E8%AE%BE%E8%AE%A1.md) |


### EMI/SI 综合设计（补充）

| 视频 | 看点 | 对应笔记 |
|---|---|---|
| [Phil's Lab #64：PCB Design for EMI and Signal Integrity](https://www.youtube.com/watch?v=VtzPL8wQ8-E)（19:05） | 已阅读技术讲解段落的英文转录并核对部分幻灯片，包含 IBIS、临界长度、叠层与端接；临界长度示例有内外层数值对调，笔记已核算 | [数字边沿与EMI/SI设计方法](../%E9%AB%98%E9%80%9FPCB%E4%B8%8E%E4%BF%A1%E5%8F%B7%E5%AE%8C%E6%95%B4%E6%80%A7/09-%E6%95%B0%E5%AD%97%E8%BE%B9%E6%B2%BF%E4%B8%8EEMI-SI%E8%AE%BE%E8%AE%A1%E6%96%B9%E6%B3%95.md) |

### PCB 走线基础（补充）

| 视频 | 看点 | 对应笔记 |
|---|---|---|
| [Phil's Lab #112：PCB Traces 101](https://www.youtube.com/watch?v=xEVntmYLARw)（30:18） | 已阅读英文自动字幕；走线几何、寄生 RLC、供电、阻抗、等时匹配与布线建议 | [PCB走线设计入门](../%E9%AB%98%E9%80%9FPCB%E4%B8%8E%E4%BF%A1%E5%8F%B7%E5%AE%8C%E6%95%B4%E6%80%A7/11-PCB%E8%B5%B0%E7%BA%BF%E8%AE%BE%E8%AE%A1%E5%85%A5%E9%97%A8.md) |

*更新时间：2026-12-30（北京时间）*

### 差分对设计

| 视频 | 看点 | 对应笔记 |
|---|---|---|
| [Phil's Lab #83：PCB Differential Pair Design Basics](https://www.youtube.com/watch?v=xwrdvhm4vgw)（21:51） | 依据英文转录整理；重点关注参考平面、阻抗求解、等时与端接 | [PCB 差分对设计基础](../%E9%AB%98%E9%80%9FPCB%E4%B8%8E%E4%BF%A1%E5%8F%B7%E5%AE%8C%E6%95%B4%E6%80%A7/%E4%BF%A1%E5%8F%B7%E5%AE%8C%E6%95%B4%E6%80%A7/PCB%E5%B7%AE%E5%88%86%E5%AF%B9%E8%AE%BE%E8%AE%A1%E5%9F%BA%E7%A1%80.md) |

*更新时间：2027-01-03（北京时间）*
