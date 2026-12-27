# MOSFET 的非理想性

**关键词：** 栅极电荷、寄生电容、米勒平台、导通电阻、开关损耗  
**学习状态：** 入门摘要，待仿真验证

## 栅极并非理想控制端

![MOSFET 开通时栅极电压与漏源电压示意图](../assets/images/mosfet-miller.svg)

*原创定性示意图：以带感性负载的典型功率 NMOS 开通过程为例，非实测；横向的阶段边界不代表固定时间，平台电压不等于阈值电压。*

MOS 栅绝缘使稳态栅电流很小，但开关过程中需要对栅极电容充放电。开通时，栅漏电容提供反馈，在漏源电压快速变化的阶段形成米勒平台。实际寄生电容随偏压变化，栅极电荷曲线比单一电容值更能反映开关驱动需求。

## 关键对应关系

常见数据手册小信号电容定义：

- $C_{iss}=C_{gs}+C_{gd}$
- $C_{oss}=C_{ds}+C_{gd}$
- $C_{rss}=C_{gd}$

数据手册的 $V_{GS(th)}$ 通常对应规定的小电流，不能据此认定完全导通；实际驱动电压应依据 $R_{DS(on)}$ 的测试条件及器件限制。

## 工程意义

- 充分导通时，导通损耗常近似 $I_{\mathrm{rms}}^2R_{DS(on)}$；注意温度、栅压。
- 开关过渡期电压电流重叠，可能造成开关损耗；栅极驱动与寄生参数会改变速度、尖峰与 EMI。
- 实际功率 MOSFET 还有体二极管、输出电容及安全工作区域等约束。

**思考：** 为什么一个 MCU 引脚可以控制栅压，却未必能快速驱动较大的功率 MOSFET？如何从 $Q_g$、驱动电流与切换速度建立联系？

## 来源

- 东芝：[MOSFET 数据表：电容和开关特性](https://toshiba-semicon-storage.com/cn/semiconductor/knowledge/e-learning/discrete/chap3/chap3-25.html)。
- 东芝：[分立半导体器件基础知识](https://toshiba-semicon-storage.com/cn/semiconductor/knowledge/e-learning/discrete.html)，第 III 章包括导通电阻、电容、最大额定值和体二极管。
- ROHM：[MOSFET Basics: Parasitic Capacitance, Gate Charge, Miller Region, and Threshold Voltage](https://techweb.rohm.com/product/transistors-diodes/transistors/5277/)。
- [米勒平台实测视频](https://www.youtube.com/watch?v=bw_ZIye2j64)。


---
*更新时间：2026-12-27（北京时间）*
