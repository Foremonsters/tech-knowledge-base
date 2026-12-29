# 电感器的非理想性

**关键词：** DCR、饱和电流、磁芯损耗、匝间电容、自谐振  
**学习状态：** 入门摘要，待仿真验证

## 先建立直觉：电感与电容的对偶关系

![电感与电容的储能方式及电路特性](../assets/images/inductor-capacitor-duality.svg)

电容抵抗电压变化，电感抵抗电流变化。在电流、电压有限时，电容电压、电感电流均不能突变；两者的理想阻抗随频率变化的趋势正好相反。

![RC 与 RL 串联电路的暂态响应比较](../assets/images/inductor-rl-rc-transient.svg)

*初始未储能、接通直流电源：电容电压和电感电流逐渐建立，而非瞬间达到稳态。图中曲线是理想一阶模型计算结果。*

## 电感在电路中的三种典型应用

![LC 低通滤波、Buck 降压及 LC 谐振电路](../assets/images/inductor-typical-applications.svg)

- **滤波：** 串联电感阻碍高频电流变化，配合并联电容旁路高频噪声。
- **储能：** 开关电源中维持相对平滑的电流；续流支路不可缺少。
- **选频：** LC 谐振用于振荡和射频电路。磁珠、共模扼流圈也是常见的干扰抑制器件，但具体作用取决于频段和结构。

## 两个重要直觉

![磁芯逐渐饱和时增量电感量下降示意图](../assets/images/inductor-saturation.svg)

*原创概念图，非实测。实际曲线、额定饱和电流定义随器件和测试条件变化。*

- 电感值并非一直固定。磁性材料接近饱和时，增量电感常下降，开关电源电流斜率可能变大。
- 高频下，匝间与封装寄生电容可能造成自谐振，谐振以上不再表现为单纯电感。

在近似恒定电感区，$v=L\,di/dt$。绕组 DCR 造成近似 $I_{\mathrm{rms}}^2R_{\mathrm{DCR}}$ 的直流电阻损耗；高频还有交流绕组损耗和磁芯损耗。实际等效电路可用串联 R-L 支路旁接寄生电容表征一阶高频特性。

![实际电感简化等效电路及阻抗频率特性](../assets/images/inductor-impedance-frequency.svg)

*定性示意：自谐振附近阻抗可能达到峰值，以上逐渐表现为容性；具体频段以实际型号的阻抗曲线为准。*

## 工程意义

功率电感选型同时查看电感随电流变化的曲线、饱和电流的定义、温升电流、DCR 和目标频率相关损耗，而非只看标称 μH。

**思考：** 为什么在相同电压作用下，饱和后的电流可能上升更快？如何区分热额定电流与饱和额定电流？

## 来源

- TDK：[基础知识](https://www.tdk.cn/zh/tech-mag/electronics_primer/1)、[直流重叠特性](https://product.tdk.cn/zh/contact/faq/inductors-0028.html)、[功率电感使用方法](https://product.tdk.cn/zh/techlibrary/applicationnote/howto_power-inductors.html)。
- ADI：[学子专区电感自谐振实验](https://ez.analog.com/cn/a/articlecollection/c/category-258626267/AR3299/adalm2000-1507452411) — 测量自谐振频率、估计寄生电容。


---
*更新时间：2026-12-29（北京时间）*
