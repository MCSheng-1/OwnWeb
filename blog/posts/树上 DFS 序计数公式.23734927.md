# 树的深度优先遍历序计数推导

设树有 $n$ 个结点，结点 $i$ 的度数为 $d[i]$。

## 第一步：固定起点 $s$ 的方案数

以结点 $s$ 为根时，根有 $d[s]$ 个子结点，排列顺序有 $d[s]!$ 种；  
其他结点 $i \neq s$ 各有 $d[i]-1$ 个子结点，排列顺序有 $(d[i]-1)!$ 种。

因此以 $s$ 为起点的 DFS 序数量为：

$$
F(s) = d[s]! \times \prod_{i \neq s} (d[i] - 1)!
$$

## 第二步：变形提取公因子

将 $d[s]!$ 拆分为 $d[s] \times (d[s]-1)!$：

$$
F(s) = d[s] \times (d[s]-1)! \times \prod_{i \neq s} (d[i] - 1)!
$$

合并所有结点的 $(d[i]-1)!$：

$$
F(s) = d[s] \times \prod_{i=1}^{n} (d[i] - 1)!
$$

## 第三步：对所有起点求和

总方案数为所有起点方案数之和：

$$
\text{Ans} = \sum_{s=1}^{n} F(s)
= \sum_{s=1}^{n} \left( d[s] \times \prod_{i=1}^{n} (d[i] - 1)! \right)
$$

公因子 $\prod_{i=1}^{n} (d[i] - 1)!$ 与 $s$ 无关，提取出来：

$$
\text{Ans} = \left( \prod_{i=1}^{n} (d[i] - 1)! \right) \times \sum_{s=1}^{n} d[s]
$$

## 第四步：利用树的度数性质

在树中，所有结点的度数之和等于边数的两倍：

$$
\sum_{s=1}^{n} d[s] = 2(n-1)
$$

## 第五步：最终公式

$$
\boxed{\text{Ans} = 2(n-1) \times \prod_{i=1}^{n} (d[i] - 1)! \bmod 10^9}
$$
