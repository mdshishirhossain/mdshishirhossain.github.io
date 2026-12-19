"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronRight, Route, Inbox, BookOpen } from "lucide-react";
import { plan, roads, stops, triage, snapshot, passages, source, search } from "@/lib/ai-lab";

const control =
  "rounded-xl border border-border bg-background px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-violet-500";
const action =
  "cursor-pointer rounded-xl bg-foreground px-4 py-2 text-sm font-medium text-background disabled:opacity-50";
const label = "font-mono text-xs uppercase tracking-widest text-muted-foreground";
const points = [
  [38, 80],
  [176, 30],
  [126, 138],
  [253, 118],
  [356, 62],
];

function Dispatch() {
  const [blocked, setBlocked] = useState([1]);
  const [history, setHistory] = useState([0]);
  const current = history.at(-1)!;
  const route = plan(current, blocked);
  const path = route?.path ?? [current];
  const arrived = current === 4;
  return (
    <>
      <h3 className="text-2xl font-semibold tracking-tight">Campus dispatch</h3>
      <p>
        Close a stop, then move the shuttle. The agent replans from its current position to minimize travel
        time.
      </p>
      <svg viewBox="0 0 400 175" className="w-full rounded-2xl bg-[#101224]" aria-hidden="true">
        <defs>
          <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r=".8" fill="#383754" />
          </pattern>
        </defs>
        <rect width="400" height="175" fill="url(#dots)" />
        {roads.map(([a, b, c]) => {
          const [x, y] = points[a],
            [u, v] = points[b];
          const active = path.some(
            (n, i) => (n === a && path[i + 1] === b) || (n === b && path[i + 1] === a),
          );
          return (
            <g key={a + "-" + b}>
              <line
                x1={x}
                y1={y}
                x2={u}
                y2={v}
                stroke={active ? "#58e8ea" : "#484962"}
                strokeWidth={active ? 3 : 1.5}
              />
              <text
                x={c === 11 ? x + (u - x) * 0.33 : (x + u) / 2}
                y={(c === 11 ? y + (v - y) * 0.33 : (y + v) / 2) + 4}
                fill="white"
                fontSize="12"
                textAnchor="middle"
                stroke="#101224"
                strokeWidth="5"
                paintOrder="stroke"
              >
                {c}
              </text>
            </g>
          );
        })}
        {points.map(([x, y], i) => (
          <g key={i} transform={`translate(${x},${y})`}>
            {i === current && <circle r="13" fill="#8b5cf6" opacity=".45" />}
            <circle r="6" fill={blocked.includes(i) ? "#fb7185" : current === i ? "#c4b5fd" : "#67e8f9"} />
            <text y={i === 1 || i === 4 ? -13 : 24} fontSize="13" fill="white" textAnchor="middle">
              {stops[i]}
            </text>
          </g>
        ))}
      </svg>
      <fieldset className="flex flex-wrap gap-4">
        <legend className={label + " mb-2"}>Closed stops</legend>
        {[1, 2, 3].map((i) => (
          <label key={i} className="flex items-center gap-2">
            <input
              type="checkbox"
              className="size-4 accent-violet-600"
              checked={blocked.includes(i)}
              disabled={current === i || arrived}
              onChange={() =>
                setBlocked(blocked.includes(i) ? blocked.filter((x) => x !== i) : [...blocked, i])
              }
            />
            {stops[i]}
          </label>
        ))}
      </fieldset>
      <p aria-live="polite" className="font-medium">
        {arrived
          ? "Arrived at Campus"
          : route
            ? route.minutes + " min left · " + path.map((i) => stops[i]).join(" → ")
            : "No safe route. Reopen a stop to resume."}
      </p>
      <div className="flex gap-3">
        <button
          className={action}
          disabled={!route || arrived}
          onClick={() => setHistory([...history, path[1]])}
        >
          Move one stop
        </button>
        <button
          className={control + " cursor-pointer"}
          onClick={() => {
            setHistory([0]);
            setBlocked([1]);
          }}
        >
          Reset
        </button>
      </div>
      <small>Uniform-cost search · Simulated roads, costs in minutes</small>
    </>
  );
}

function InboxDemo() {
  const [message, setMessage] = useState("My card was charged twice. Can I get a refund?");
  const [jobs, setJobs] = useState<{ message: string; queue: string }[]>([]);
  const result = triage(message);
  const duplicate = jobs.some((j) => j.message === message.trim());
  return (
    <>
      <h3 className="text-2xl font-semibold tracking-tight">Inbox routing</h3>
      <p>
        Try an English request about billing, account access or delivery. Mixed or unfamiliar requests go to a
        human.
      </p>
      <label className="grid min-w-0 grid-cols-1 gap-2">
        Sample ticket
        <textarea
          className={control}
          rows={3}
          maxLength={400}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>
      <div className="flex flex-wrap gap-2">
        {["Reset my locked account", "My package is late", "Refund a late shipment"].map((s) => (
          <button className={control + " cursor-pointer"} key={s} onClick={() => setMessage(s)}>
            {s}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <p className={label}>Predicted queue</p>
        <p className="my-2 text-2xl font-semibold">{result.queue}</p>Matched terms ·{" "}
        {result.words.join(", ") || "None"}
      </div>
      <button
        className={action}
        disabled={!message.trim() || duplicate}
        onClick={() => setJobs([{ message: message.trim(), queue: result.queue }, ...jobs])}
      >
        {duplicate ? "Already queued" : "Add to test queue"}
      </button>
      {jobs.length > 0 && (
        <ol className="grid w-full grid-cols-1 max-h-36 gap-2 overflow-auto">
          {jobs.map((j) => (
            <li className="break-all border-t pt-2" key={j.message}>
              <strong>{j.queue}</strong> · {j.message}
            </li>
          ))}
        </ol>
      )}
      <small>Naive Bayes · Small sample vocabulary · Queue clears when you leave this demo</small>
    </>
  );
}

function Evidence() {
  const [data, setData] = useState(snapshot);
  const [status, setStatus] = useState("Bundled excerpts");
  const [query, setQuery] = useState("How do I embed a demo?");
  const match = search(query, data);
  async function refresh() {
    setStatus("Loading…");
    try {
      const response = await fetch(
        "https://raw.githubusercontent.com/mdshishirhossain/interactive-demo-engine/main/README.md",
        { signal: AbortSignal.timeout(8000), cache: "no-store" },
      );
      if (!response.ok) throw Error();
      const fresh = passages(await response.text());
      if (!fresh.length) throw Error();
      setData(fresh);
      setStatus("GitHub README");
    } catch {
      setData(snapshot);
      setStatus("GitHub unavailable · Bundled excerpts");
    }
  }
  return (
    <>
      <h3 className="text-2xl font-semibold tracking-tight">Documentation search</h3>
      <p>
        Search my Interactive Demo Engine guide. Refresh the index directly from GitHub or explore the bundled
        excerpts.
      </p>
      <label className="grid min-w-0 grid-cols-1 gap-2">
        Search the guide
        <input
          className={control}
          type="search"
          maxLength={160}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      <div className="flex flex-wrap gap-2">
        {["React hook", "Node CLI", "History limit"].map((s) => (
          <button className={control + " cursor-pointer"} key={s} onClick={() => setQuery(s)}>
            {s}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="rounded-xl border border-border bg-background p-5">
        {match ? (
          <>
            <p className={label}>Closest passage</p>
            <blockquote className="my-3 max-h-48 overflow-auto [overflow-wrap:anywhere]">{match[1]}</blockquote>
            <a
              className="inline-flex items-center gap-1 underline underline-offset-4"
              href={
                source +
                "#" +
                match[0]
                  .toLowerCase()
                  .replace(/[^\w -]/g, "")
                  .replaceAll(" ", "-")
              }
              target="_blank"
              rel="noopener"
            >
              {match[0]} <ArrowUpRight size={15} />
            </a>
          </>
        ) : query.trim() ? (
          "No matching passage. Try another term."
        ) : (
          "Enter a search term."
        )}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button className={action} disabled={status === "Loading…"} onClick={refresh}>
          Refresh from GitHub
        </button>
        <span role="status">
          {status} · {data.length} passages
        </span>
      </div>
      <small>BM25 retrieval · Queries stay in your browser</small>
    </>
  );
}
const projects = [
  { category: "Agentic AI engineering", name: "Campus dispatch", icon: Route, Demo: Dispatch },
  { category: "AI automation", name: "Inbox routing", icon: Inbox, Demo: InboxDemo },
  { category: "AI integration", name: "Documentation search", icon: BookOpen, Demo: Evidence },
];
export function AiLab() {
  const [selected, select] = useState(0);
  const Demo = projects[selected].Demo;
  return (
    <section id="ai" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20">
      <p className={label}>Applied AI · Interactive prototypes</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">AI engineering lab.</h2>
      <div className="mt-10 grid items-start gap-5 lg:grid-cols-[2fr_3fr]">
        <div className="grid min-w-0 grid-cols-1 gap-2" role="group" aria-label="Choose a prototype">
          {projects.map(({ category, name, icon: Icon }, i) => (
            <button
              key={name}
              aria-pressed={selected === i}
              aria-controls="ai-demo"
              onClick={() => select(i)}
              className="flex cursor-pointer items-center gap-4 rounded-2xl border border-transparent p-4 text-left transition hover:bg-muted aria-pressed:border-violet-500/40 aria-pressed:bg-violet-500/10 lg:p-6"
            >
              <Icon className="shrink-0 text-violet-600 dark:text-violet-400" />
              <span>
                <span className={label}>{category}</span>
                <span className="block text-lg font-semibold tracking-tight">{name}</span>
              </span>
              <ChevronRight className="ml-auto size-4 shrink-0" />
            </button>
          ))}
        </div>
        <div
          id="ai-demo"
          className="grid min-w-0 grid-cols-1 justify-items-start gap-5 rounded-3xl border bg-card p-5 text-sm leading-relaxed shadow-sm sm:p-8 [&>label]:w-full [&>p:first-of-type]:text-muted-foreground [&>small]:text-muted-foreground"
        >
          <Demo />
        </div>
      </div>
    </section>
  );
}
