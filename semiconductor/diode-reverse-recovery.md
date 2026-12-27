# 二极管的反向恢复

**关键词：** 非平衡少子、存储电荷、反向恢复时间 $t_{rr}$、恢复电荷 $Q_{rr}$  
**学习状态：** 入门摘要，待仿真验证

## 直观现象

![二极管反向恢复电流的定性波形](../assets/images/diode-reverse-recovery.svg)

*原创定性示意图。阴影用于表示从电流过零到恢复过程的反向电荷概念，非实测。数据手册的恢复时间终止准则可能不同。*

理想开关二极管在偏置反向后不会反向导通。正向导通的 PN 结存在注入和存储的非平衡载流子；切换到反偏时，载流子需要被抽取或复合，因此可出现一段明显反向电流。恢复完成后电流接近反向漏电水平。

## 工程意义

- 高频开关时，恢复过程可能增加开关损耗、峰值电流与电磁干扰。
- 快恢复 PN 二极管通过器件设计减少恢复时间/电荷；肖特基二极管没有相同的少子存储机制，但结电容充放电与寄生电感仍可能造成瞬态反向电流。
- 比较数据手册时，应关注正向电流、反向电压、换流速度和温度等测试条件，不能只看单个 $t_{rr}$ 数值。

## 联系课堂

结合少子注入、扩散与复合、结电容。思考为何相同反偏电压下，不同正向导通历史可能导致不同恢复波形。

## 来源

- 东芝：[二极管反向恢复时间](https://toshiba-semicon-storage.com/cn/semiconductor/knowledge/faq/diode/what-is-trr.html)。
- 东芝：[快速恢复二极管](https://toshiba-semicon-storage.com/cn/semiconductor/knowledge/e-learning/discrete/chap2/chap2-4.html)、[肖特基势垒二极管的反向恢复特性](https://toshiba-semicon-storage.com/cn/semiconductor/knowledge/e-learning/discrete/chap2/chap2-11.html)。
- [同主题实验视频](../resources/videos.md)。


---
*更新时间：2026-12-27（北京时间）*
