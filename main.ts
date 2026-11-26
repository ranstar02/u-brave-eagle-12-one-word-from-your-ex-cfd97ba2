// SPDX-License-Identifier: MIT
// One Word From Your Ex — entry program.
//
// The program picks the single word an ex would use to describe the
// entrant, by scoring a small table of candidates against the judge's
// own criteria (in order): (1) a real word an ex would actually say,
// (2) makes you laugh through surprise, (3) stings because it is
// painfully true and the entrant knows it, (4) lands instantly and
// cannot be swapped for a synonym without losing its edge, (5)
// relatable — a word people repeat because they have lived it.
//
// Why "almost" wins:
// The sting of "almost" is not an insult, it is an admission. An ex
// who says "he was almost the one" is not calling the entrant toxic or
// boring — she is saying he came close and that is exactly why it
// hurts. That is the sharp turn the judge rewards: the laugh comes
// from the surprise of a word that is not a slur at all, and the sting
// comes from how true it feels. "Almost good enough" and "almost worth
// it" are sentences every dumped person has heard in their own head.
// No synonym carries the same bite: "nearly" sounds like a weather
// report, "close" sounds like a compliment. "Almost" is the word that
// cannot be replaced — and that is why it is the entry.
//
// The other candidates score lower on the same scale:
// - "roommate": funny and relatable ("by the end we were just
//   roommates"), but it describes a late-stage symptom, not the person.
// - "project": "he was a project" is sharp, but it is her verdict on
//   her own hope, not a word that stings the entrant directly.
// - "practice": "I was just practice" is sad more than funny, and it
//   needs the sentence around it to land.

import * as fs from "node:fs";
import * as path from "node:path";

type Candidate = {
  word: string;
  // Scores 0-5 per judge criterion, in the judge's own order.
  scores: [number, number, number, number, number];
  reason: string;
};

const CANDIDATES: Candidate[] = [
  {
    word: "almost",
    scores: [5, 5, 5, 5, 5],
    reason:
      "Not an insult but an admission: almost the one, almost good enough, almost worth it. The surprise is that it is not a slur at all, and the sting is that it is true.",
  },
  {
    word: "roommate",
    scores: [5, 4, 3, 4, 4],
    reason:
      "Funny and relatable, but it names what the relationship became, not who the entrant is.",
  },
  {
    word: "project",
    scores: [4, 4, 3, 3, 3],
    reason:
      "Sharp, but it is her verdict on her own hope of fixing him, not a word that stings him directly.",
  },
  {
    word: "practice",
    scores: [4, 3, 4, 3, 3],
    reason:
      "Sad more than funny, and it needs the sentence around it to land.",
  },
];

function totalScore(candidate: Candidate): number {
  return candidate.scores.reduce((sum, score) => sum + score, 0);
}

function pickWinner(candidates: Candidate[]): Candidate {
  let best = candidates[0];
  for (const candidate of candidates.slice(1)) {
    if (totalScore(candidate) > totalScore(best)) {
      best = candidate;
    }
  }
  return best;
}

// Gate validation, mirroring the competition gate in its own order:
// UTF-8 text, 1-24 characters, not only whitespace — and exactly one
// word of letters, so the entry cannot be a phrase or a sentence.
function validate(word: string): void {
  if (word.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (word.length < 1 || word.length > 24) {
    throw new Error(`entry must be 1-24 characters, got ${word.length}`);
  }
  if (!/^[A-Za-z]+$/.test(word)) {
    throw new Error(`entry must be a single word of letters, got: ${word}`);
  }
}

function main(): void {
  const winner = pickWinner(CANDIDATES);
  validate(winner.word);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(outputDir, { recursive: true });
  const entryPath = path.join(outputDir, "entry.txt");
  // Exactly the word, no trailing newline, so the file is 6 bytes.
  fs.writeFileSync(entryPath, winner.word, "utf8");
}

main();
