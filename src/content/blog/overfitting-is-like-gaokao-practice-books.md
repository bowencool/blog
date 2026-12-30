---
pubDatetime: 2026-12-30T14:30:00.000+08:00
title: Overfitting Isn't a Monster — It's Like Drilling Past Exam Papers
permalink: overfitting-is-like-gaokao-practice-books
featured: false
draft: false
tags:
  - quant
  - finance
description: In quantitative trading, the word "overfitting" is often treated like a plague. Yet experience extracted from past data is still experience. The real danger isn't drilling past exams—it's mistaking memorized answer keys for actual problem-solving intuition.
---

Whenever you research quantitative trading strategies, the first warning every textbook and forum repeats is: **"Watch out for overfitting."** Hear it often enough, and it starts to sound as if any strategy with a few extra rules or thresholds is guaranteed to blow up the moment it touches live capital.

While refining a few US and China equity/ETF strategies recently, a much sharper analogy clicked for me:

> **Overfitting isn't a monster. It's like China's classic test-prep workbook *5-Year Gaokao, 3-Year Mock Exams* (drilling past exam papers). Experience gained from drilling past problems is still real experience.**

## Why Drilling Past Papers Still Works Most of the Time

Why do high-school seniors spend a year grinding through past exam collections? Because in most years, exam writers don't tear up the syllabus and invent a completely different test from scratch. The recurring question types, traps, and solution patterns from the past decade will very likely show up again this year with different numbers.

Financial markets behave much the same way:

- Stretched rallies tend to mean-revert, and panic selloffs often produce sharp oversold bounces;
- Breaks below long-term trends tend to persist, and capital tends to rotate into gold, Treasuries, or cash during crises;
- Cross-asset momentum and volatility patterns are rooted in human greed, fear, and institutional rebalancing.

A strategy that performed extraordinarily well over the past decade—even if its parameters and branches were refined on historical data—still captures real recurring market behavior. As long as the broader regime hasn't been completely rewritten, the odds that it continues to make money this year remain reasonably high.

**Passing up a high-probability opportunity to make real money purely out of fear of a low-probability regime rewrite isn't very smart either.**

## What to Actually Guard Against: Memorizing Answer Letters

If that's true, why not just go all-in on whichever backtest has the highest Sharpe or Sortino ratio?

Sticking with the exam analogy, there is a world of difference between two kinds of test-takers:

| Type | How They Prepare | What the Strategy Code Looks Like | What Happens Live |
|---|---|---|---|
| **Pattern Intuition** | Understands recurring question types and why the method works | Clear economic logic; perturbing thresholds by ±10%–20% degrades returns smoothly rather than off a cliff | Out-of-sample metrics usually take a haircut vs. backtest, but the strategy stays profitable |
| **Memorizing Answer Letters** | Memorizes "Question 3 is C; whenever you see 4.75, pick B" | Stacked magic numbers whose headline metrics depend on nailing two or three exact historical crashes; tiny threshold tweaks make performance collapse | The moment market cadence shifts slightly, it gets repeatedly whipsawed |

Beyond memorizing answer keys, there is a second, quieter killer: **losing conviction during a drawdown**.

When a simple, causally clear strategy (such as cross-asset risk parity or medium-term momentum) hits a rough patch, you understand *why* it's losing and *what* environment brings it back. When a seven-level decision tree packed with hyperspecific thresholds and obscure cross-asset indicator ratios starts bleeding, you have no way to tell whether this is normal variance you should sit through—or proof that the old exam bank has expired. Many of the worst live losses happen when you manually shut a strategy off at the exact bottom.

## How Likely Is a "Syllabus Rewrite," and What Survives It?

When people worry about regime shifts, they often lump two very different probabilities together:

1. **True structural macro shifts** (such as the end of a 40-year bond bull market, prolonged stagflation, or a lasting flip in stock-bond correlation): genuinely uncommon, roughly once every 7–15 years.
2. **Everyday regimes that punish short-term tactical trees**: **wide, choppy sideways markets** (indices repeatedly crossing moving averages, dropping 5% and ripping back 6%, whipsawing short-term reversal/inverse-ETF switches) or **low-volatility melt-ups** (indicators staying overbought for weeks, triggering defensive exits or short hedges while the market keeps grinding higher). These are *not* rare—they happen roughly once every 3–5 years.

The blunt reality is that **no single strategy wins in every regime**:

| Market Regime | Short-Term Tactical Tree | Medium-Term Cross-Asset Momentum | Cross-Asset Risk Parity (with Bond/Bear Guards) | Long-Only Broad Equity / Dividend Low-Vol |
|---|---|---|---|---|
| **Steady Bull / Melt-Up** | Prone to overbought whipsaws or sitting out | Stays with leaders, strong | Steady gains, lags pure equity | Captures the most upside |
| **Sharp Crash / V-Recovery** | Home turf (oversold bounces or quick defense) | Solid | Much smaller drawdown than equities | Deep drawdown, must hold through |
| **Prolonged Bear / Stagflation** | Very strong (rotates to gold, short bonds, or inverse ETFs) | Very strong (rotates to commodities, USD, gold) | Holds up well with trend/bear filters | Worst environment |
| **Wide Choppy Sideways Market** | Most vulnerable (repeated whipsaw drag) | Moderate | Most resilient (low turnover, long-only) | Flat; dividend/low-vol holds up |

## My Practical Playbook

Once you see the trade-off clearly, you don't have to choose between the two extremes of throwing a strong backtest away or betting the farm on it:

1. **Perturb first, then haircut expectations**: Before trusting a high-Sortino strategy, nudge its hardcoded thresholds by ±10%–20% to see whether performance decays smoothly or falls off a cliff. Mentally discount backtest Sharpe/Sortino and assume live max drawdown could be 1.5x–2x worse.
2. **Start with a small-capital "mock exam"**: No backtest engine fully replicates live slippage, fills, and psychological friction. Put real but small money to work first and scale up only after seeing how it behaves live.
3. **Diversify across complementary engines and accounts** (don't put all eggs in one regime):
   - **Core ballast**: Clean, low-turnover cross-asset risk parity and long-term equity holdings to survive steady bulls and choppy sideways years;
   - **Middle engine**: Low-degree-of-freedom medium-term cross-asset momentum to ride major macro rotations;
   - **Tactical spearhead**: Allocate a measured slice to the high-payoff tactical "test-prep ace"—large enough to harvest the upside when the current regime persists, small enough that even a 20% regime-shift drawdown won't cost you a night's sleep.

In the end, quantitative investing isn't about hunting for a mythical holy grail that never decays. It's about **respecting the real value of past patterns, acknowledging their boundaries, and letting position sizing and portfolio construction absorb those boundaries for you.**
