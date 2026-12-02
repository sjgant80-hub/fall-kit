# Fall Kit · the shared brain, and the Lego socket

**Live: https://sjgant80-hub.github.io/fall-kit/** — the page explains itself (start here, how it works, the blueprint,
the paper), shows the real request the kit builds, works out what recycling saves your team, sets a year of the kit
against a rented assistant seat on sourced figures (`costcase.mjs`), and reads all 100 builds' sockets live.

**Newest: https://sjgant80-hub.github.io/fall-kit/core/phase7/** — client builds (go-live Phase 7): a real client's
booking engine (wishwood) as an organ of the estate's mesh, and the same engine grown as the client's own organism from a
seed phrase. 12 of 13 sealed claims held; B3 failed and is kept. **Its fix, Phase 7b, is on the same page:
https://sjgant80-hub.github.io/fall-kit/core/phase7/#the-bridge** — a bridge node shares on what it adopted; 6 of 6 held.

Every phase of the estate going live, each sealed before its code, each receipt re-derived byte for byte in CI:
[the foundation](https://sjgant80-hub.github.io/fall-kit/core/) (9 of 9) ·
[Phase 2](https://sjgant80-hub.github.io/fall-kit/core/phase2/) (13 of 15) ·
[Phase 3](https://sjgant80-hub.github.io/fall-kit/core/phase3/) (11 of 13; [3b and 3c](https://sjgant80-hub.github.io/fall-kit/core/phase3/#fix)) ·
[Phase 4](https://sjgant80-hub.github.io/fall-kit/core/phase4/) (8 of 10) ·
[Phase 5](https://sjgant80-hub.github.io/fall-kit/core/phase5/) (14 of 17; 5b 4 of 6) ·
[Phase 6](https://sjgant80-hub.github.io/fall-kit/core/phase6/) (9 of 11; [6b](https://sjgant80-hub.github.io/fall-kit/core/phase6/#the-fix) 9 of 9) ·
[Phase 7](https://sjgant80-hub.github.io/fall-kit/core/phase7/) (12 of 13; [7b](https://sjgant80-hub.github.io/fall-kit/core/phase7/#the-bridge) 6 of 6).
Every failed claim stays on its receipt with the reason.

Fall Kit is one small script. Put it in a web page and that page gets an AI helper the person using it controls:
**off** (the default; the page works without AI), a model **inside their own browser** (WebLLM, nothing sent), or
**their own key** to a frontier model, sent from the browser straight to the provider. No server, no account, no
middleman. MIT.

## The shared foundation (core/)

**Live: https://sjgant80-hub.github.io/fall-kit/core/** — the modules every estate node runs (Phase 1 of the estate going
live: nine claims sealed first, the receipt re-runs byte for byte in CI).

**Live: https://sjgant80-hub.github.io/fall-kit/core/phase2/** — Phase 2, LIGHT everywhere: the estate keeps and carries
everything as signed LIGHT, and one mutation-tested edge (`core/edge.mjs`) speaks the outside's formats. Fifteen claims
sealed first over five passes (`core/phase2/claims.json`): 13 held, 2 failed and kept. Re-run it with
`node core/phase2/measure.mjs --check`.

**Live: https://sjgant80-hub.github.io/fall-kit/core/phase3/** — Phase 3, the mesh is live: foundation nodes as separate
processes on thin relays that read no body (`core/relay.mjs`), joined by the founder's roster (`core/roster.mjs`), routing
by answers that check, routing around a dead node or relay, a shared map by CRDT, and shared immunity. Thirteen claims
sealed first (`core/phase3/claims.json`): 11 held, 2 failed and kept (J3, J4: each asker routes on its own evidence).
Run a mesh in your browser on the page, or re-run the whole thing with `node core/phase3/measure.mjs --check`.

**Live: https://sjgant80-hub.github.io/fall-kit/core/phase3/#fix** — Phase 3b, the fix for J3 and J4: routing that shares
what it learns (`core/node.mjs`). Askers share signed notes of a silence or a lie, nothing moves until the receiver's own
check agrees (the liar's own signed answer, or its own unanswered probe), and every asker tries every holder once. Four
claims sealed first (`core/phase3b/claims.json`), measured on Phase 3's scenario with Phase 3's routing as the control:
1 ask to the dead node instead of 4, the dishonest link at 3.1% instead of 50%; W1–W3 held, W4 failed and kept (four false
notes answered "already judged" instead of refused; none moved a link). Phase 3c fixed W4 as its own sealed claim
(`core/phase3c/claims.json`): a note's bytes are judged against the holder it names before they are checked as a repeat;
V1 (W4's bar) and V2 (W1–W3 unchanged, digest for digest) held. Re-run Phase 3c with `node core/phase3c/measure.mjs --check`;
Phase 3b's receipt is about the node it measured, so re-derive it there:
`git worktree add .phase3b 2960fae && node .phase3b/core/phase3b/measure.mjs --check`.

**Live: https://sjgant80-hub.github.io/fall-kit/core/phase5/** — Phase 5, a website that thinks at its door: the living website. Every request (its address, a message, a record, a packet) crosses one door on raw bytes before any code uses it (`core/site.mjs`); a small language model on the visitor's own machine (WebLLM, or Ollama) reads what they want and can only pick one of seven routes (`core/mind.mjs`); what the door refuses it remembers and shares with the mesh, where break-it's node refuses it on sight; it calls nothing outside itself until the visitor wakes the mind (`core/egress.mjs`); and it hands a visitor their own DIGI. Seventeen claims sealed first (`core/phase5/claims.json`), every failure kept. Re-run: `node core/phase5/measure.mjs --check`.

**Live: https://sjgant80-hub.github.io/fall-kit/core/phase4/** — Phase 4, it grows what it lacks: a self-model (`core/selfmodel.mjs`) that sees every skill, node and link against what turned out true, finds the gaps and predicts its own next round; and gated growth (`core/growth.mjs`) that grows a specialist for the worst gap and lets it in only if it beats chance and the mesh without it on rows it never saw. Bounded, with a receipt for every step, on five real UCI datasets. Ten claims sealed first (`core/phase4/claims.json`): 8 held, 2 failed and kept (G2: a control grown on shuffled answers still carried signal and got in; G3: a node good on average did no better on the date-ordered work it actually got). Plant it in your browser on the page, or re-run it with `node core/phase4/measure.mjs --check`.

Phase 5b, the fix for M3, is sealed as its own claims (`core/phase5b/claims.json`): 4 of 6 held, B2 and B3 failed and kept. Re-run: `node core/phase5b/measure.mjs --check`.

**Live: https://sjgant80-hub.github.io/fall-kit/core/phase6/** — Phase 6, every node keeps its own books: each node records the work it relied on as signed contribution entries, an auditor re-checks every entry against the holder's own signed answer, the books re-derive from nothing (JSON, a LIGHT vault and the published evidence), a sandbox allocation is exact, and the switch is off. Eleven claims sealed first (`core/phase6/claims.json`): 9 held, C8 (a node's name taken under another key) and C10 (barred words in module code and test data) failed and kept. Re-run: `node core/phase6/measure.mjs --check`.

**Live: https://sjgant80-hub.github.io/fall-kit/core/phase6/#the-fix** — Phase 6b, the fix for C8: a node's name bound to its key at every door (`core/names.mjs`), and books that will not merge into a network without the rule. Nine claims sealed first (`core/phase6b/claims.json`): 9 held. Re-run: `node core/phase6b/measure.mjs --check`.

**Live: https://sjgant80-hub.github.io/fall-kit/core/phase7/** — Phase 7, client builds: Model A puts the client's real booking engine (sjgant80-hub/wishwood, its node in the client's own repo) into the estate's mesh; Model B grows the same engine as the client's own organism from a seed phrase (`core/seed.mjs`); the pilot (break-it's) is the wedge. Thirteen claims sealed first (`core/phase7/claims.json`): 12 held, B3 failed and kept (coupled, immunity stopped at the bridge node). Re-run: `node core/phase7/measure.mjs --check`.

**Live: https://sjgant80-hub.github.io/fall-kit/core/phase7/#the-bridge** — Phase 7b, the fix for B3: `createNode({ relay: true })` keeps every antibody a node adopts and shares it on; receivers re-run it before adopting. Phase 7's three worlds replayed with the desk as a bridge and without. Six claims sealed first (`core/phase7b/claims.json`): 6 held. Re-run: `node core/phase7b/measure.mjs --check`.

## The business case

The page's *For a business* section carries the roles, security and data protection, roll-out, support and the case for
the board, and a cost case worked out by `costcase.mjs` (mutation-tested) from `basis/basis.json`: sourced figures (ONS,
DESNZ, the ECB, the vendors' own price pages), copied byte for byte from sovereign-enterprise at the commit
`basis/SOURCES.json` pins; `node basis/vendor.mjs --check` (in CI) refuses a single changed byte. No price of ours
appears anywhere: the kit is MIT. Supplied by AI Native Solutions (https://www.ai-nativesolutions.com); support,
service levels, warranty and liability are agreed per deployment.

Powered by the Konomi architecture, created by Thomas Frumkin.

Draws on Distributed Synthetic Intelligence (DSI): Gary W. Floyd, Lumiea Systems Research Division — ThunderStruck Service LLC — "NEXUS — Distributed Synthetic Intelligence: Architecture, Ethics, and the GEP-Native Mind," 2026. Open Defensive Prior Art (Creative Commons).

## v3.2.0

- **The mesh speaks LIGHT.** Every message on the same-device mesh is a LIGHT packet signed by this device's own
  key (made by WebCrypto, its private half unextractable, kept in this origin's IndexedDB) and checked before it is
  read: the sender, the signature, and a counter per tab, so a changed or replayed message is refused. The LIGHT part
  is one gated module on this origin (`core/mesh.mjs`), loaded only when the mesh is switched on; an old JSON message
  still arrives, marked legacy; on a page served anywhere else the mesh speaks JSON as before. `FallKit.meshStats()`
  counts what it heard. Part of Phase 2 of the estate going live: https://sjgant80-hub.github.io/fall-kit/core/phase2/

## v3.1.1

- **Ask about this page.** The chip's panel answers questions from the page's own words, through the brain the
  person picked, so the chip is useful in every build whether or not the build calls the kit itself.
  `FallKit.askPage(question)` → `{ text, why }`; the page is read once per talk and sent byte-identical, so it recycles.
- **Keys are held in the tab.** Every estate page shares one origin and so one browser storage; a key kept there
  could be read by any of them. A key is now held in tab memory and stored only if the owner ticks *remember my
  keys on this device*. Keys stored by v1/v2 are moved out on the first v3 load. *Forget my keys* clears them all.
  Google's key travels in a header, not the URL.
- **Recycling.** The opening (system prompt) goes first, byte-identical, marked for Anthropic's cache; the other big
  providers cache repeated openings themselves. `FallKit.lastUsage()` reports `{ read, recycled, written, out }`.
  `recycle.mjs` prices a talk and a team's month with and without it at published rates.
- **Conversations.** `FallKit.aiChat(system, history, question)` → `{ text, assistant }`; append both as they are.
- **Claude 5.** Opus 5.5 (default), Sonnet 5.5, Haiku 5.5; answers read from text blocks only (thinking is never
  shown); low effort with room to think; server-side fallback where offered.

## The Lego socket

Five studs every estate build carries, each measured from the build's own files and written to its `kard.json`
(`kard.v1`): **brain** (Fall Kit), **manifest** (the kard itself), **mesh** (same-device, and the build's own
WebRTC across devices), **memory** (the build's own IndexedDB or localStorage) and **proof** (CI workflows and
tests). A build fits when it has every stud.

```bash
node kard-writer.mjs <build-dir> --name <repo> --title "<title>" --retires "<rented tool>" --category "<category>"
node kard-writer.mjs <build-dir> ... --check      # exits 1 if kard.json no longer matches the files
node kard-writer.mjs <build-dir> ... --page docs/index.html   # a site served from a folder: kard.json goes beside its page
```

## Use it

```html
<script src="https://sjgant80-hub.github.io/fall-kit/shim.js" defer></script>
```

or copy it into a page so it works offline: `node porter.mjs [--update] <build-dir>`. Then call
`FallKit.aiComplete(system, question)` or `FallKit.aiChat(system, history, question)`; both return `null` when AI
is off, and your page does its own thing.

## Proof

- `npm test` — `node --test`: `test.mjs` (the kit under Node), `socket.test.mjs`, `recycle.test.mjs`, `markup.test.mjs`,
  `costcase.test.mjs`, `page.test.mjs` (the page explains itself, and every number written in its text is its
  kernel's), and every `core/**/*.test.mjs`.
- CI also checks this repo's own `kard.json`, checks the cost basis against its source (`node basis/vendor.mjs --check`)
  and runs the mutation witness (v0.6, every mutant tried) on `socket.mjs`, `recycle.mjs`, `markup.mjs`, `costcase.mjs`
  and every organ and judge in `core/`: every planted bug must be caught, or be baselined with a written reason in
  `core/witness.baseline.json`.
- The `gate` workflow checks the page: scripts parse, no placeholders, no dead links, no committed keys.
- `node socket-snapshot.mjs` writes `socket-kards.json`: for each build its kard, the commit its site serves, every
  GitHub run on that commit and `verdictOf` them (green only when one succeeded and none failed), and its live status.
  Kardlings vendors it byte for byte to make its gear cards; each run id is a receipt.
- The `socket-watch` workflow clones all 100 builds daily and re-measures each against its own `kard.json`
  (`node socket-watch.mjs [name...]`); a kard that no longer matches its build turns it red, by name.

Design note: [SPEC.md](SPEC.md) · agent notes: [CLAUDE.md](CLAUDE.md) · machine summary: [llms.txt](llms.txt)

## License

MIT · Copyright 2026 AI-Native Solutions · https://ai-nativesolutions.com
