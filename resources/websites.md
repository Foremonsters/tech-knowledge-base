# 优质图文学习网站

**本次主题：** 器件非理想性与硬件工程直觉。以图文材料为主，避免无目标地观看长视频。

## 系统学习平台

| 网站 | 语言与定位 | 阅读重点 |
|---|---|---|
| [ROHM 电子小知识](https://www.rohm.com.cn/electronics-basics) | 中文；综合入门 | 电阻、电容、晶体管、运放及典型失效 |
| [东芝分立半导体器件课程](https://toshiba-semicon-storage.com/cn/semiconductor/knowledge/e-learning/discrete.html) | 中文；器件原理与工程参数 | 第二章二极管、第三章晶体管与 MOSFET 数据表 |
| [村田电容器指南](https://article.murata.com/zh-cn/series/capacitor-guide) | 中文；无源器件专题 | 阻抗、偏压、漏电与发热 |
| [TDK 电感器基础知识](https://www.tdk.cn/zh/tech-mag/electronics_primer/1) | 中文；磁性元件 | 电感原理，进一步学习磁饱和 |
| [ADI 实验与课件](https://www.analog.com/cn/resources/courses-and-tutorials.html) · [实验目录](https://wiki.analog.com/university/courses/electronics/labs) | 中英文；工程实验 | 实际元件、仿真、测量与模拟电路 |
| [Engineering LibreTexts 运放实际性能限制](https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Operational_Amplifiers_and_Linear_Integrated_Circuits_-_Theory_and_Application_%28Fiore%29/05%3A_Practical_Limitations_of_Op_Amp_Circuits) | 英文；开放教材 | 增益带宽积、压摆率、噪声 |
| [TI Precision Labs 运放系列](https://www.ti.com/zh-tw/design-development/educational-resources/video/series/precision-labs/ti-precision-labs-op-amps) | 中英文；工程教程 | 输入输出限制、失调、带宽、稳定性与实验 |

## 关键文章与专题索引

- 村田：[电容阻抗和 ESR 频率特性](https://article.murata.com/zh-cn/article/impedance-esr-frequency-characteristics-in-capacitors)、[静电容量的电压特性](https://article.murata.com/zh-cn/article/voltage-characteristics-of-electrostatic-capacitance)、[绝缘电阻及漏电流](https://article.murata.com/zh-cn/article/insulation-resistance-and-leakage-current-of-capacitor) → [实际电容笔记](../hardware/capacitor-nonidealities.md)
- TDK：[直流重叠特性](https://product.tdk.cn/zh/contact/faq/inductors-0028.html)，ADI：[电感自谐振实验](https://ez.analog.com/cn/a/articlecollection/c/category-258626267/AR3299/adalm2000-1507452411) → [实际电感笔记](../hardware/inductor-nonidealities.md)
- 东芝：[二极管反向恢复时间](https://toshiba-semicon-storage.com/cn/semiconductor/knowledge/faq/diode/what-is-trr.html)、[快速恢复二极管](https://toshiba-semicon-storage.com/cn/semiconductor/knowledge/e-learning/discrete/chap2/chap2-4.html) → [二极管笔记](../semiconductor/diode-reverse-recovery.md)
- 东芝：[MOSFET 电容与开关特性](https://toshiba-semicon-storage.com/cn/semiconductor/knowledge/e-learning/discrete/chap3/chap3-25.html)；ROHM：[MOSFET 寄生电容与米勒平台](https://techweb.rohm.com/product/transistors-diodes/transistors/5277/) → [MOSFET 笔记](../semiconductor/mosfet-nonidealities.md)

## 使用建议

先读电容阻抗、二极管反向恢复和 MOSFET 电容/开关特性这三个专题；将波形形状与物理机制对应，再用实验或仿真验证。厂商文章提供工程角度，但不能替代完整教材。网站及文章为原始链接，后续可能迁移。


---
*更新时间：2026-12-27（北京时间）*

## 高速PCB与信号完整性

- [TI High Speed Layout Guidelines](https://www.ti.com/lit/an/scaa082a/scaa082a.pdf)：高速回流、参考平面、叠层及反射。
- [ADI：模数混合 PCB 布局指南](https://www.analog.com/en/resources/analog-dialogue/articles/what-are-the-basic-guidelines-for-layout-design-of-mixed-signal-pcbs.html)：模拟与数字分区、接地选择。
- [LearnEMC 设计指南](https://learnemc.com/the-most-important-emc-design-guidelines)：回路面积、参考面与噪声耦合。
- [嘉立创阻抗计算器](https://jlcpcb.com/pcb-impedance-calculator) · [Altium 受控阻抗布线](https://www.altium.com/documentation/altium-designer/pcb/high-speed-design/interactively-routing-controlled-impedance) · [DigiKey 载流线宽计算器](https://www.digikey.com/en/resources/conversion-calculators/conversion-calculator-pcb-trace-width)：把设计参数转成工程工具设置。
- 学习次序及更多教材、社区讨论见[专题索引](../%E9%AB%98%E9%80%9FPCB%E4%B8%8E%E4%BF%A1%E5%8F%B7%E5%AE%8C%E6%95%B4%E6%80%A7/README.md)。

---
*更新时间：2026-12-29（北京时间）*

### 数字边沿与 EMI/SI 综合设计

- [IBIS Open Forum — IBIS Modeling Cookbook §5.1.3.10](https://www.ibis.org/cookbook/cookbook-v4.pdf#page=57)：核查 [Ramp] 的 20%–80% 电压摆幅、时间、负载和波形表。
- [Phil Salmony — High-Speed PCB Design Tips and Guidelines](https://resources.altium.com/p/high-speed-pcb-design-tips)：从边沿时间和临界长度理解参考平面、叠层、受控阻抗和间距。
- 视频关联笔记与经验公式核算：[数字边沿与EMI/SI设计方法](../%E9%AB%98%E9%80%9FPCB%E4%B8%8E%E4%BF%A1%E5%8F%B7%E5%AE%8C%E6%95%B4%E6%80%A7/09-%E6%95%B0%E5%AD%97%E8%BE%B9%E6%B2%BF%E4%B8%8EEMI-SI%E8%AE%BE%E8%AE%A1%E6%96%B9%E6%B3%95.md)。

*更新时间：2026-12-30（北京时间）*
