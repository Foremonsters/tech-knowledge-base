# 电感器的非理想性

**关键词：** DCR、饱和电流、磁芯损耗、匝间电容、自谐振  
**学习状态：** 入门摘要，待仿真验证

## 两个重要直觉

![磁芯逐渐饱和时增量电感量下降示意图](../assets/images/inductor-saturation.svg)

*原创概念图，非实测。实际曲线、额定饱和电流定义随器件和测试条件变化。*

- 电感值并非一直固定。磁性材料接近饱和时，增量电感常下降，开关电源电流斜率可能变大。
- 高频下，匝间与封装寄生电容可能造成自谐振，谐振以上不再表现为单纯电感。

在近似恒定电感区，$v=L\,di/dt$。绕组 DCR 造成近似 $I_{\mathrm{rms}}^2R_{\mathrm{DCR}}$ 的直流电阻损耗；高频还有交流绕组损耗和磁芯损耗。实际等效电路可用串联 R-L 支路旁接寄生电容表征一阶高频特性。

## 工程意义

功率电感选型同时查看电感随电流变化的曲线、饱和电流的定义、温升电流、DCR 和目标频率相关损耗，而非只看标称 μH。

**思考：** 为什么在相同电压作用下，饱和后的电流可能上升更快？如何区分热额定电流与饱和额定电流？

## 来源

- TDK：[基础知识](https://www.tdk.cn/zh/tech-mag/electronics_primer/1)、[直流重叠特性](https://product.tdk.cn/zh/contact/faq/inductors-0028.html)、[功率电感使用方法](https://product.tdk.cn/zh/techlibrary/applicationnote/howto_power-inductors.html)。
- ADI：[学子专区电感自谐振实验](https://ez.analog.com/cn/a/articlecollection/c/category-258626267/AR3299/adalm2000-1507452411) — 测量自谐振频率、估计寄生电容。


---
*更新时间：2026-12-27（北京时间）*
