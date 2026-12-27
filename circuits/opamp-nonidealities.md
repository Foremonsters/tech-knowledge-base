# 实际运算放大器的性能限制

**关键词：** 增益带宽积（GBW）、压摆率（SR）、失调、输出摆幅、稳定性  
**学习状态：** 入门摘要，待仿真验证

![运放压摆率限制示意图](../assets/images/opamp-slew.svg)

*原创定性示意图：理想跟踪输入的目标输出和受正负压摆率限制的实际响应。没有指定运放型号，也不是实测波形。*

## 从虚短虚断走向真实电路

虚短、虚断是理想负反馈运放在线性工作区的近似。在真实器件中：

- 有限开环增益和带宽使闭环增益产生误差，高频跟踪能力下降；单主极点近似下的闭环小信号带宽约为 GBW 除以噪声增益。
- 压摆率限制输出电压变化速度。正弦输出 $v_o=V_p\sin(2\pi ft)$ 所需最大斜率为 $2\pi fV_p$；不发生压摆率限制需满足 $2\pi fV_p\leq SR$（还应满足小信号带宽、驱动及摆幅限制）。
- 失调电压与输入偏置电流产生直流误差；输出摆幅、输入共模范围和电流能力受电源及负载等条件限制。
- 电容性负载可能改变反馈环路稳定性，导致过冲、振铃甚至振荡。

## 工程直觉

观察电路时先判断是小信号带宽问题，还是大信号压摆率问题。若输出幅度改变会显著影响可跟踪的最高频率，压摆率限制值得优先检查。

可在 LTspice 对比理想运放和具体器件模型：同一闭环增益下依次提高频率、幅度，观察波形衰减与斜率限制；再查对应真实数据手册。

## 来源

- [Engineering LibreTexts：Practical Limitations of Op Amp Circuits](https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Operational_Amplifiers_and_Linear_Integrated_Circuits_-_Theory_and_Application_%28Fiore%29/05%3A_Practical_Limitations_of_Op_Amp_Circuits)。
- [TI Precision Labs 运放课程](https://www.ti.com/zh-tw/design-development/educational-resources/video/series/precision-labs/ti-precision-labs-op-amps) — 输入/输出限制、带宽、压摆率与实验章节。
- [TI 压摆率实验](https://www.ti.com/video/4078795309001)。


---
*更新时间：2026-12-27（北京时间）*
