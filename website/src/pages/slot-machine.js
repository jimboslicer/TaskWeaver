import React, { useEffect, useMemo, useState } from "react";
import styles from "./slot-machine.module.css";

const symbols = [
  { icon: "$", label: "Lucky Dollar", weight: 1.2 },
  { icon: "#", label: "Crystal Hash", weight: 1 },
  { icon: "!", label: "Pulse Spark", weight: 1 },
];

const symbolClass = {
  $: "symbolDollar",
  "#": "symbolHash",
  "!": "symbolBang",
};

const createWeightedPicker = (pool) => {
  const cumulative = [];
  let running = 0;
  pool.forEach((item) => {
    running += item.weight;
    cumulative.push(running);
  });
  const total = running;

  return () => {
    const roll = Math.random() * total;
    const index = cumulative.findIndex((threshold) => roll <= threshold);
    return pool[index].icon;
  };
};

const picker = createWeightedPicker(symbols);

const buildGrid = () =>
  Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => picker()));

const evaluateGrid = (grid) => {
  const winningRows = [];
  grid.forEach((row, rowIndex) => {
    if (row.every((cell) => cell === row[0])) {
      winningRows.push({ rowIndex, symbol: row[0] });
    }
  });

  if (winningRows.length === 0) {
    return { tier: "none", message: "No match — give it another whirl!", rows: [] };
  }

  const hasDollar = winningRows.some((row) => row.symbol === "$");
  const tier = hasDollar ? "big" : "medium";
  const callout = tier === "big" ? "BIG WIN" : "MEDIUM WIN";
  const lines = winningRows.map((row) => row.rowIndex + 1).join(", ");

  return {
    tier,
    message: `${callout}! Line${winningRows.length > 1 ? "s" : ""} ${lines} lit up.`,
    rows: winningRows.map((row) => row.rowIndex),
  };
};

export default function SlotMachinePage() {
  const [grid, setGrid] = useState(buildGrid());
  const [isSpinning, setIsSpinning] = useState(false);
  const [resultMessage, setResultMessage] = useState(
    "Spin the neon reels for a chance at the jackpot!"
  );
  const [highlightRows, setHighlightRows] = useState([]);
  const [spinWave, setSpinWave] = useState(0);

  const payoutChart = useMemo(
    () => [
      {
        title: "BIG",
        detail: "Any row of $ $ $ unlocks the cosmic jackpot.",
        accent: "#ffd166",
      },
      {
        title: "MEDIUM",
        detail: "Any row of matching icons (# # # or ! ! !) pulses a solid win.",
        accent: "#6cffc3",
      },
      {
        title: "MISS",
        detail: "No aligned row? The skyline still dazzles—try again!",
        accent: "#7aa0ff",
      },
    ],
    []
  );

  useEffect(() => {
    setHighlightRows([]);
  }, []);

  const triggerSpin = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setResultMessage("The reels blur into neon streaks...");
    setHighlightRows([]);
    setSpinWave((wave) => wave + 1);

    const spinInterval = setInterval(() => {
      setGrid(buildGrid());
    }, 120);

    setTimeout(() => {
      clearInterval(spinInterval);
      const finalGrid = buildGrid();
      const evaluation = evaluateGrid(finalGrid);
      setGrid(finalGrid);
      setResultMessage(evaluation.message);
      setHighlightRows(evaluation.rows);
      setIsSpinning(false);
    }, 1400);
  };

  return (
    <div className={styles.page}>
      <div className={styles.overlayGlow} />
      <div className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.kicker}>Neon Reelworks</p>
          <h1 className={styles.title}>3D Slot Spectacular</h1>
          <p className={styles.subtitle}>
            Three shimmering reels, three symbols, and the skyline is yours. Align three
            matching icons to score a win—hit three dollars in a line and you detonate the
            BIG prize.
          </p>
          <div className={styles.prizeGrid}>
            {payoutChart.map((tier) => (
              <div key={tier.title} className={styles.prizeCard} style={{ borderColor: tier.accent }}>
                <div className={styles.prizeBadge} style={{ background: tier.accent }}>
                  {tier.title}
                </div>
                <p>{tier.detail}</p>
              </div>
            ))}
          </div>
          <button className={styles.spinButton} onClick={triggerSpin} disabled={isSpinning}>
            {isSpinning ? "Spinning..." : "Spin the reels"}
          </button>
          <p className={styles.result}>{resultMessage}</p>
        </div>
        <div className={styles.machineWrap}>
          <div className={styles.machine}>
            <div className={`${styles.reelFrame} ${styles[`wave${spinWave % 2}`]}`}>
              {grid.map((row, rowIndex) => (
                <div
                  key={`row-${rowIndex}`}
                  className={`${styles.row} ${
                    highlightRows.includes(rowIndex) ? styles.winningRow : ""
                  }`}
                  style={{ transform: `translateZ(${highlightRows.includes(rowIndex) ? 25 : 0}px)` }}
                >
                  {row.map((cell, colIndex) => (
                    <div
                      key={`cell-${rowIndex}-${colIndex}`}
                      className={`${styles.cell} ${styles[symbolClass[cell]]} ${
                        isSpinning ? styles.spinning : ""
                      }`}
                    >
                      <span>{cell}</span>
                      <div className={styles.spark} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className={styles.machineBase}>
              <div className={styles.machineShadow} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
