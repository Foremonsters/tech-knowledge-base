# 电容器的非理想性

**关键词：** ESR、ESL、自谐振频率（SRF）、直流偏压、漏电流  
**学习状态：** 入门摘要，待仿真验证

## 先建立直觉：电容在高频可能呈现感性

![真实电容阻抗与自谐振频率示意图](../assets/images/capacitor-impedance.svg)

*原创定性示意图，双对数坐标，非某款器件实测曲线。蓝线表示理想特性，绿色表示简化真实模型。*

理想电容的阻抗幅值随频率升高而降低。实际器件的电极、引出结构与材料带来损耗和电感；经过阻抗最低的自谐振区后，寄生电感可能主导阻抗，导致高频滤波效果变差。

![真实电容简化等效电路](../assets/images/capacitor-equivalent.svg)

## 理想模型与实际模型

简化串联模型忽略漏电和介质吸收：

$$Z=R_{\mathrm{ESR}}+j\left(\omega L_{\mathrm{ESL}}-\frac{1}{\omega C}\right)$$

- ESR（等效串联电阻）：反映器件损耗，可能造成发热。
- ESL（等效串联电感）：与封装、电极和引出结构相关，使高频阻抗上升；PCB 连接还会引入额外寄生。
- 近似自谐振频率 $f_0=1/(2\pi\sqrt{L_{\mathrm{ESL}}C})$，在常值串联 RLC 模型下阻抗最小值为 ESR。
- 高介电常数 MLCC（如部分 X5R/X7R）在直流偏压下有效容量可能下降；应以实际型号、偏置与温度曲线为准。
- 介质并非完美绝缘，漏电可近似用并联绝缘电阻表示。介质吸收在精密采样保持等场景也会影响性能。

## 工程直觉

去耦设计不只是找容量大的电容，还要检查目标频段的阻抗曲线、有效电容量、连接回路及额定条件。不要默认不同电容并联一定改善所有频段；寄生参数与 PCB 网络可能产生反谐振。

## 验证与思考

在 LTspice 中对理想电容、串联 ESR、再串联 ESL 进行交流扫频。观察最低阻抗和拐点变化。再对照真实型号的厂商曲线。

1. 为什么选更大容量的同类电容，未必更适合更高的目标频率？
2. 电容自身的 ESL 与 PCB 走线寄生电感有何区别？
3. 哪些应用必须关注漏电和直流偏置？

## 来源

- 村田：[电容器阻抗/ESR频率特性](https://article.murata.com/zh-cn/article/impedance-esr-frequency-characteristics-in-capacitors) — 优先读理想/实际模型与频率分区。
- 村田：[静电容量的电压特性](https://article.murata.com/zh-cn/article/voltage-characteristics-of-electrostatic-capacitance) — 为什么有效电容随偏压变化。
- 村田：[绝缘电阻与漏电流](https://article.murata.com/zh-cn/article/insulation-resistance-and-leakage-current-of-capacitor)、[发热特性](https://article.murata.com/zh-cn/article/heat-generation-characteristics-capacitors-measurement)。
- ADI：[MT-101 去耦技术中文 PDF](https://www.analog.com/media/cn/training-seminars/tutorials/mt-101_cn.pdf) — 第 3 页的真实电容模型。


---
*更新时间：2026-12-27（北京时间）*
