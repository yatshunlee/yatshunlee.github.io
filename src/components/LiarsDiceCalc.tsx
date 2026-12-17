import { useState } from 'react';
import { Dices } from 'lucide-react';
import { predictDiceHeatmap } from '../lib/liarsDice';

interface DiceCalculatorTheme {
  bg: string;
  text: string;
  muted: string;
  subtle: string;
  border: string;
  cardBg: string;
  cardHover: string;
  calloutBg: string;
  pillActive: string;
  divider: string;
}

const diceSymbols = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
const faces = [1, 2, 3, 4, 5, 6];
const colorStops = [
  { point: 0, color: [165, 0, 38] },
  { point: 0.25, color: [244, 109, 67] },
  { point: 0.5, color: [255, 255, 191] },
  { point: 0.75, color: [166, 217, 106] },
  { point: 1, color: [0, 104, 55] },
];

function getHeatmapCellStyle(value: number) {
  const upperIndex = colorStops.findIndex((stop) => stop.point >= value);
  const upper = colorStops[Math.max(1, upperIndex)];
  const lower = colorStops[Math.max(0, upperIndex - 1)];
  const progress = (value - lower.point) / (upper.point - lower.point);
  const [red, green, blue] = lower.color.map((channel, index) =>
    Math.round(channel + (upper.color[index] - channel) * progress),
  );
  const luminance = (red * 299 + green * 587 + blue * 114) / 1000;

  return {
    backgroundColor: `rgb(${red}, ${green}, ${blue})`,
    color: luminance < 140 ? '#ffffff' : '#202020',
  };
}

export default function LiarsDiceCalc({ theme }: { theme: DiceCalculatorTheme }) {
  const [nPlayersInput, setNPlayersInput] = useState('2');
  const [playerDice, setPlayerDice] = useState([1, 1, 1, 1, 1]);
  const [isWild, setIsWild] = useState(true);
  const [degreeOfBelief, setDegreeOfBelief] = useState(0);

  const nPlayers = Number(nPlayersInput);
  const validPlayerCount =
    Number.isInteger(nPlayers) && nPlayers >= 2 && nPlayers <= 10;
  const heatmap = validPlayerCount
    ? predictDiceHeatmap({ nPlayers, isWild, playerDice, degreeOfBelief })
    : null;
  const diceCounts = faces.map(
    (face) => playerDice.filter((die) => die === face).length,
  );
  const controlClass = `w-full rounded-md border px-3 py-2 text-sm transition-colors ${theme.bg} ${theme.border} ${theme.text} focus:outline-none focus:ring-2 focus:ring-amber-500/60`;

  const updateDie = (index: number, face: number) => {
    setPlayerDice((dice) => dice.map((die, dieIndex) => (dieIndex === index ? face : die)));
  };

  return (
    <section
      aria-label="Liar's Dice probability calculator"
      className={`space-y-5 rounded-xl border p-4 sm:p-5 ${theme.calloutBg} ${theme.border}`}
    >
      <div className="flex items-start gap-2.5">
        <Dices className={`mt-0.5 h-4 w-4 shrink-0 ${theme.muted}`} />
        <div>
          <h4 className={`text-sm font-semibold tracking-tight ${theme.text}`}>Calculator</h4>
          <p className={`mt-1 text-xs leading-relaxed ${theme.muted}`}>
            Estimate how likely each bid is, based on your dice and the table rules.
          </p>
        </div>
      </div>

      <label className={`block space-y-1.5 text-xs font-medium ${theme.muted}`}>
        <span className="block">
          Number of players 幾多玩家 (including yourself 計埋自己)
        </span>
        <input
          type="number"
          min={2}
          max={10}
          step={1}
          value={nPlayersInput}
          onChange={(event) => setNPlayersInput(event.target.value)}
          className={controlClass}
        />
      </label>

      <div className="space-y-2">
        <p className={`text-xs font-medium ${theme.muted}`}>
          Input your combination of 5 dice 輸入5顆骰子嘅面值
        </p>
        <div className="grid grid-cols-5 gap-2">
          {playerDice.map((die, index) => (
            <label key={index} className={`space-y-1 text-xs ${theme.subtle}`}>
              <span className="block">Die 骰子 {index + 1}</span>
              <select
                aria-label={`Die ${index + 1}`}
                value={die}
                onChange={(event) => updateDie(index, Number(event.target.value))}
                className={`w-full rounded-md border px-2 py-2 text-lg ${theme.bg} ${theme.border} ${theme.text} focus:outline-none focus:ring-2 focus:ring-amber-500/60`}
              >
                {faces.map((face) => (
                  <option key={face} value={face} className="text-black">
                    {face}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <div className="space-y-2">
          <p className={`text-xs font-medium ${theme.muted}`}>
            Your current dice combination 你嘅骰子組合:
          </p>
          <div
            aria-label={`Dice combination: ${diceCounts
              .map((count, index) => (count > 0 ? `${count} showing ${index + 1}` : null))
              .filter(Boolean)
              .join(', ')}`}
            className="flex flex-wrap gap-2"
          >
            {diceCounts.map(
              (count, index) =>
                count > 0 && (
                  <span
                    key={faces[index]}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 ${theme.cardBg} ${theme.border}`}
                  >
                    <span className={`text-2xl leading-none ${theme.text}`}>
                      {diceSymbols[index]}
                    </span>
                    <span className={`text-sm font-semibold tabular-nums ${theme.muted}`}>
                      × {count}
                    </span>
                  </span>
                ),
            )}
          </div>
        </div>
      </div>

      <fieldset className="space-y-2">
        <legend className={`text-xs font-medium ${theme.muted}`}>
          Select an option 選擇以下一個選項:
        </legend>
        <div className="flex flex-wrap gap-2">
          <label
            className={`inline-flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
              isWild
                ? theme.pillActive
                : `${theme.border} ${theme.cardBg} ${theme.cardHover} ${theme.muted}`
            }`}
          >
            <input
              type="radio"
              name="wild-rule"
              checked={isWild}
              onChange={() => setIsWild(true)}
              className="accent-amber-600 focus-visible:outline-amber-500"
            />
            Wild 1 走齌
          </label>
          <label
            className={`inline-flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
              !isWild
                ? theme.pillActive
                : `${theme.border} ${theme.cardBg} ${theme.cardHover} ${theme.muted}`
            }`}
          >
            <input
              type="radio"
              name="wild-rule"
              checked={!isWild}
              onChange={() => setIsWild(false)}
              className="accent-amber-600 focus-visible:outline-amber-500"
            />
            Not Wild 齌
          </label>
        </div>
      </fieldset>

      <label className="block space-y-1.5">
        <span className={`block text-xs font-medium leading-relaxed ${theme.muted}`}>
          Degree of belief 上手可信度 (0 possibly lying 唔係好信 – 2 honest guy aka 老實人)
        </span>
        <input
          type="range"
          min={0}
          max={2}
          step={1}
          value={degreeOfBelief}
          onChange={(event) => setDegreeOfBelief(Number(event.target.value))}
          className="w-full accent-amber-600"
        />
        <span className={`block text-xs ${theme.subtle}`}>
          {degreeOfBelief === 0
            ? '0 — No assumption about the previous player'
            : `${degreeOfBelief} — Assume the previous player has at least ${degreeOfBelief} matching dice`}
        </span>
      </label>

      <div className="space-y-2">
        <h5 className={`text-sm font-semibold tracking-tight ${theme.text}`}>
          Probability heatmap 機率熱圖
        </h5>
        {heatmap ? (
          heatmap.rows.length > 0 ? (
            <div className={`max-h-[50vh] overflow-auto rounded-lg border ${theme.border} ${theme.cardBg}`}>
              <table className={`w-full border-collapse text-center text-xs tabular-nums ${theme.text}`}>
                <caption className="sr-only">
                  Probability that the total number of matching dice is at least the bid.
                </caption>
                <thead className={`sticky top-0 z-10 ${theme.calloutBg}`}>
                  <tr>
                    <th
                      scope="col"
                      className={`sticky left-0 px-2 py-2 text-left ${theme.calloutBg}`}
                    >
                      Bids
                    </th>
                    {heatmap.faces.map((face) => (
                      <th key={face} scope="col" className="min-w-12 px-2 py-2 text-lg">
                        {diceSymbols[face - 1]}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {heatmap.rows.map((row) => (
                    <tr key={row.bid} className={`border-t ${theme.divider}`}>
                      <th
                        scope="row"
                        className={`sticky left-0 px-2 py-1.5 text-left font-medium ${theme.calloutBg}`}
                      >
                        {row.bid}
                      </th>
                      {row.probabilities.map((probability, index) => (
                        <td
                          key={heatmap.faces[index]}
                          title={`${(probability * 100).toFixed(2)}%`}
                          style={getHeatmapCellStyle(probability)}
                          className="px-2 py-1.5"
                        >
                          {probability.toFixed(2)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className={`text-sm ${theme.muted}`}>
              No bids meet the heatmap display threshold.
            </p>
          )
        ) : (
          <p role="alert" className="text-sm text-rose-500">
            Enter a whole number of players from 2 to 10.
          </p>
        )}
      </div>
    </section>
  );
}
