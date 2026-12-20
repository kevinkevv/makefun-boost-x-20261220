// Boost X entry for the make.fun round that opened 2026-12-20 20:00 UTC.
// Bounty: https://make.fun/bounty/boost-x-daily-20261220-2000
//
// The four quote posts below were published from @diaoyu326547, each one
// quoting a different @makefunai post from the eligible pool and carrying
// its own play code. POSTS.json is the machine-readable copy of the same
// four URLs; this file keeps the human context next to them.

interface Entry {
  original: string;
  quote: string;
  playCode: string;
  angle: string;
}

const entries: Entry[] = [
  {
    original: "https://x.com/makefunai/status/2134561356611563936",
    quote: "https://x.com/diaoyu326547/status/2134750355569422446",
    playCode: "makefun-eel-trail-quilt",
    angle: "SpaceJump: a one-person Mac app at $10.4K revenue",
  },
  {
    original: "https://x.com/makefunai/status/2134561673784774671",
    quote: "https://x.com/diaoyu326547/status/2134750764576784778",
    playCode: "makefun-kite-daybreak-thistle",
    angle: "Agents building Rego in plain JavaScript to earn USDC",
  },
  {
    original: "https://x.com/makefunai/status/2134494021510918246",
    quote: "https://x.com/diaoyu326547/status/2134751038297313692",
    playCode: "makefun-cricket-foam-truffle",
    angle: "CodeSpring: $250K ARR before the first hire",
  },
  {
    original: "https://x.com/makefunai/status/2134387151068676250",
    quote: "https://x.com/diaoyu326547/status/2134751326039142753",
    playCode: "makefun-reindeer-plover-palette",
    angle: "Tiny Harvest: $43,834 from players of a cozy game",
  },
];

/** Engagement score used by the bounty: likes + 2*reposts + 2*quotes. */
function score(likes: number, reposts: number, quotes: number): number {
  return likes + 2 * reposts + 2 * quotes;
}

function validate(list: Entry[]): void {
  if (list.length !== 4) throw new Error(`expected 4 posts, got ${list.length}`);
  const originals = new Set(list.map((e) => e.original));
  if (originals.size !== list.length) throw new Error("originals must be distinct");
  const codes = new Set(list.map((e) => e.playCode));
  if (codes.size !== list.length) throw new Error("play codes must be distinct");
}

validate(entries);
for (const entry of entries) {
  console.log(`${entry.angle}\n  quote: ${entry.quote}\n  code:  ${entry.playCode}`);
}
console.log(`score(10, 3, 2) = ${score(10, 3, 2)}`);
