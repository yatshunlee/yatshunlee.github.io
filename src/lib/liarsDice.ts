export interface DiceHeatmapInput {
  nPlayers: number;
  isWild: boolean;
  playerDice: number[];
  degreeOfBelief: number;
}

export interface DiceHeatmapRow {
  bid: number;
  probabilities: number[];
}

export interface DiceHeatmap {
  faces: number[];
  rows: DiceHeatmapRow[];
}

type Distribution = Map<number, number>;

const DICE_PER_PLAYER = 5;
const MAX_FACE = 6;

function binomialProbability(n: number, k: number, p: number): number {
  if (k < 0 || k > n) return 0;

  const m = Math.min(k, n - k);
  let combinations = 1;
  for (let i = 1; i <= m; i++) {
    combinations = (combinations * (n - i + 1)) / i;
  }

  return combinations * p ** k * (1 - p) ** (n - k);
}

function singlePlayerDistribution(p: number): Distribution {
  const distribution = new Map<number, number>();
  for (let matches = 0; matches < DICE_PER_PLAYER; matches++) {
    distribution.set(
      matches,
      binomialProbability(DICE_PER_PLAYER, matches, p),
    );
  }
  distribution.set(DICE_PER_PLAYER, 0);
  distribution.set(
    DICE_PER_PLAYER + 1,
    binomialProbability(DICE_PER_PLAYER, DICE_PER_PLAYER, p),
  );
  return distribution;
}

function conditionOnAtLeast(
  distribution: Distribution,
  atLeast: number,
): Distribution {
  const conditional = new Map<number, number>();
  for (let matches = 0; matches < atLeast; matches++) {
    conditional.set(matches, 0);
  }

  let probabilityAtLeast = 1;
  for (let matches = 0; matches < atLeast; matches++) {
    probabilityAtLeast -= distribution.get(matches) ?? 0;
  }

  for (let matches = atLeast; matches <= DICE_PER_PLAYER + 1; matches++) {
    conditional.set(
      matches,
      (distribution.get(matches) ?? 0) / probabilityAtLeast,
    );
  }
  return conditional;
}

function convolve(
  nPlayers: number,
  distribution: Distribution,
  initial: Distribution = new Map([[0, 1]]),
): Distribution {
  let result = initial;
  for (let player = 0; player < nPlayers; player++) {
    const combined = new Map<number, number>();
    for (const [currentTotal, currentProbability] of result) {
      for (const [matches, probability] of distribution) {
        const total = currentTotal + matches;
        combined.set(
          total,
          (combined.get(total) ?? 0) + currentProbability * probability,
        );
      }
    }
    result = combined;
  }
  return result;
}

export function predictDiceHeatmap({
  nPlayers,
  isWild,
  playerDice,
  degreeOfBelief,
}: DiceHeatmapInput): DiceHeatmap {
  if (!Number.isInteger(nPlayers) || nPlayers < 2 || nPlayers > 10) {
    throw new RangeError('Number of players must be from 2 to 10.');
  }
  if (
    playerDice.length !== DICE_PER_PLAYER ||
    playerDice.some((face) => !Number.isInteger(face) || face < 1 || face > MAX_FACE)
  ) {
    throw new RangeError('Provide exactly five dice with faces from 1 to 6.');
  }
  if (![0, 1, 2].includes(degreeOfBelief)) {
    throw new RangeError('Degree of belief must be 0, 1, or 2.');
  }

  const singlePlayer = singlePlayerDistribution(isWild ? 1 / 3 : 1 / 6);
  const opponentDistribution =
    degreeOfBelief === 0
      ? convolve(nPlayers - 1, singlePlayer)
      : convolve(
          nPlayers - 2,
          singlePlayer,
          conditionOnAtLeast(singlePlayer, degreeOfBelief),
        );

  const faces = isWild ? [2, 3, 4, 5, 6] : [1, 2, 3, 4, 5, 6];
  const ownCounts = new Map<number, number>();
  for (const face of faces) {
    const faceCount = playerDice.filter((die) => die === face).length;
    const wildOnes = isWild ? playerDice.filter((die) => die === 1).length : 0;
    ownCounts.set(face, faceCount + wildOnes);
  }

  const hasSpecialCombination =
    [2, 3, 4, 5, 6].every((face) => ownCounts.get(face) === 1);
  if (hasSpecialCombination) {
    for (const face of faces) ownCounts.set(face, 0);
  }
  for (const face of faces) {
    const count = ownCounts.get(face) ?? 0;
    if (count >= DICE_PER_PLAYER) ownCounts.set(face, DICE_PER_PLAYER + 1);
  }

  const maxBid = (DICE_PER_PLAYER + 1) * nPlayers;
  const faceProbabilities = faces.map((face) => {
    const count = ownCounts.get(face) ?? 0;
    const probabilities = Array.from({ length: maxBid + 1 }, () => 0);

    for (let bid = 0; bid <= count; bid++) {
      probabilities[bid] = 1;
    }
    for (let bid = count + 1; bid <= maxBid; bid++) {
      probabilities[bid] = Math.max(
        0,
        probabilities[bid - 1] -
          (opponentDistribution.get(bid - count - 1) ?? 0),
      );
    }
    return probabilities;
  });

  const threshold = 0.01;
  const visibleRows = Array.from({ length: maxBid + 1 }, (_, index) => maxBid - index)
    .map((bid) => ({
      bid,
      probabilities: faceProbabilities.map((probabilities) => probabilities[bid]),
    }))
    .filter((row) => row.probabilities.some((probability) => probability > threshold))
    .map((row) => ({
      ...row,
      probabilities: row.probabilities.map((probability) =>
        probability > threshold ? probability : 0,
      ),
    }));

  return {
    faces,
    rows: visibleRows.slice(0, Math.max(0, visibleRows.length - nPlayers)),
  };
}
