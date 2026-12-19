export const stops = ["Depot", "Bridge", "Market", "Park", "Campus"];
export const roads = [
  [0, 1, 4],
  [0, 2, 6],
  [1, 4, 6],
  [2, 3, 3],
  [3, 4, 5],
  [2, 4, 11],
  [1, 3, 4],
];

// Uniform-cost search. A blocked stop cannot be entered, even as a shortcut.
export function plan(start: number, blocked: number[]) {
  const queue = [{ path: [start], minutes: 0 }];
  const visited = new Set<number>();
  while (queue.length) {
    queue.sort((a, b) => a.minutes - b.minutes);
    const state = queue.shift()!;
    const at = state.path.at(-1)!;
    if (visited.has(at) || blocked.includes(at)) continue;
    if (at === 4) return state;
    visited.add(at);
    for (const [u, v, cost] of roads) {
      if (u !== at && v !== at) continue;
      queue.push({ path: [...state.path, u === at ? v : u], minutes: state.minutes + cost });
    }
  }
  return null;
}

const examples = [
  [
    "Billing",
    "refund payment invoice charged twice card duplicate billing refund money subscription charge invoice charged payment receipt paid",
  ],
  [
    "Access",
    "login password reset account locked access login sign code verification password link locked account access unlock signin",
  ],
  [
    "Delivery",
    "order shipment tracking late delivery package parcel shipping delayed missing tracking delivery address courier order shipped arrived",
  ],
];
const tokens = (s: string): string[] => s.toLowerCase().match(/[a-z0-9]+/g) ?? [];
const vocabulary = new Set(examples.flatMap(([, s]) => tokens(s)));

// Multinomial naive Bayes, equal priors, Laplace smoothing. Reject ambiguous requests.
export function triage(input: string) {
  const words = [...new Set(tokens(input).filter((w) => vocabulary.has(w)))];
  const ranked = examples
    .map(([team, training]) => {
      const data = tokens(training);
      const score = words.reduce(
        (sum, w) =>
          sum + Math.log((1 + data.filter((x) => x === w).length) / (data.length + vocabulary.size)),
        0,
      );
      return { team, score, hits: words.filter((w) => data.includes(w)) };
    })
    .sort((a, b) => b.score - a.score);
  const review = ranked[0].hits.length < 2 || ranked[1].hits.length > 0;
  return { queue: review ? "Manual review" : ranked[0].team, words };
}

export const source = "https://github.com/mdshishirhossain/interactive-demo-engine";
export const snapshot = [
  [
    "Build without code",
    "Select Run demo, take a step, then Share to copy a self-contained link. Use Embed demo to copy an iframe, or Inspect to copy the JSON configuration for your application.",
  ],
  [
    "Start in a minute",
    "Use Node 20 or newer for the CLI. The init command refuses to overwrite existing files.",
  ],
  [
    "React and Next.js",
    "Save the configuration from the CLI alongside the component. Each mount creates an isolated engine. Import the hook only inside a client component.",
  ],
  [
    "Catch a workflow that traps a visitor",
    "The CLI flags disconnected actions and states whose shortest complete route exceeds the 60-action history limit.",
  ],
];
export function passages(markdown: string) {
  return markdown
    .replace(/```[\s\S]*?```/g, "")
    .split(/^## /m)
    .slice(1)
    .flatMap((section) => {
      const [heading, ...lines] = section.split("\n");
      return lines
        .filter((line) => line.length > 45 && !line.startsWith("|"))
        .map((line) => [heading.trim(), line.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*`]/g, "")]);
    });
}

// BM25 ranks evidence without sending visitor queries to a third party.
export function search(query: string, docs: string[][]) {
  const terms = [
    ...new Set(
      tokens(query).filter(
        (t) =>
          t.length > 2 &&
          !"how can the use what for and with are does from this where which you".split(" ").includes(t),
      ),
    ),
  ];
  const corpus = docs.map(([title, line]) => tokens(title + " " + line));
  const avg = corpus.reduce((sum, row) => sum + row.length, 0) / corpus.length;
  const weights = terms.map((t) =>
    Math.log(
      1 +
        (corpus.length - corpus.filter((row) => row.includes(t)).length + 0.5) /
          (corpus.filter((row) => row.includes(t)).length + 0.5),
    ),
  );
  return corpus
    .map((row, i) => ({
      doc: docs[i],
      score: terms.reduce((score, t, j) => {
        const count = row.filter((w) => w === t).length;
        return score + (weights[j] * count * 2.2) / (count + 1.2 * (0.25 + (0.75 * row.length) / avg));
      }, 0),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)[0]?.doc;
}
