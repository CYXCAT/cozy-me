# Research — Architectures & Experimental Results

*Research portfolio · December 21, 2026*

This report expands the [research overview](research.md) with reported measurements and system designs. Results come from the supplied project report. Figures are generated from its values; underlying logs and experiments have not been independently verified.

## Neural-Guided Stochastic Planning (NGSP)

### Architecture

I combine a goal-conditioned policy/value network with stochastic search. Training and the main benchmark use a NumPy surrogate. A separate bridge supports validation in the original game engine.

```mermaid
flowchart TD
  L[Level configurations] --> E[NumPy surrogate / Gymnasium]
  E --> O[Board, goals, legal actions]
  O --> M[M3Net: FiLM residual network]
  M --> P[Policy prior and value]
  P --> S[Open-loop PUCT search]
  E -->|Independent simulated transitions| S
  S --> A[Selected legal action]
  A --> E
  A --> B[Original-engine bridge]
  B --> N[Native game engine]
```

The network uses a 21 × 9 × 9 board input including coordinate channels, a 33-dimensional goal vector, six FiLM residual blocks, and 144 candidate swap logits. The reported model has 612,003 parameters. Teacher demonstrations precede behavior cloning and REINFORCE fine-tuning. The CRN-8 teacher compares actions using eight shared hypothetical random seeds.

### Data and evaluation

| Resource | Count |
|---|---:|
| Source packages | 113 |
| Extracted configurations | 19,795 |
| Loadable main-campaign configurations | 13,740 |
| Generated training / validation / test pools | 2,998 / 150 / 400 |
| Held-out levels used in main benchmark | 200 |
| Compatible real layouts evaluated in surrogate | 38 |

The planner receives observable state and has no access to the true evaluation RNG. First-clear rate (FCR) measures successful first attempts with legal swaps and no boosters.

![Held-out first-clear rates](research-figures/ngsp-fcr.svg)

| Method | FCR | Wilson 95% CI | Mean time / level |
|---|---:|---:|---:|
| NGSP CRN-8, 400 simulations | 79.0% | 72.8–84.1% | ≈35 s |
| NGSP CRN-8, 100 simulations | 68.0% | 61.2–74.1% | ≈9 s |
| Greedy v1 | 58.0% | 51.1–64.6% | 0.5 s |
| MCTS UCT | 44.5% | 37.8–51.4% | 24.4 s |
| PPO from scratch | 11.5% | 7.8–16.7% | 0.2 s |

NGSP-400 exceeded greedy by 21 percentage points in the paired comparison (exact McNemar p < 10⁻⁶). Only one training seed per method is reported. The comparison does not establish superiority over all RL training regimes.

![Search budget comparison](research-figures/ngsp-search.svg)

With the same CRN-8 network, policy-only FCR was 39.5%. Search increased observed success at a substantial time cost. In the separate original-engine check, NGSP cleared 10/10 levels and greedy 9/10, with zero rejected exchanges for both. Mean time per level was 71 s and 23 s respectively. This small check supports execution compatibility; it cannot establish a robust performance difference or simulator equivalence.

## Learning to Act Before Knowing the Rules

### Architecture

I separate slow hypothesis generation and rule revision from a fast controller that executes time-sensitive actions. A deterministic compiler validates structured rules before replacing the active rule set.

```mermaid
flowchart LR
  G[Game screen and audio] --> C[Causal capture and tracking]
  C --> S[Slow multimodal reasoning]
  S --> V[Rule validation and compilation]
  V --> F[Fast controller]
  C --> F
  F --> X[Independent input executor]
  X --> G
  S --> P[Exploratory probes]
  P --> G
  G --> S
```

The prototype uses osu!(lazer) mania 4K. The controller retains structural assumptions about descending targets, key regions and hold interactions. The no-instruction condition withholds explicit game-specific bindings and layout; it does not remove these priors.

### Pilot A — model selection

The pilot used 60 decision points from three songs, with explicit structural priors. Predictions were scored against chart references using one-to-one lane/time matching.

| Model configuration | F1 ±50 ms | F1 ±30 ms | Median latency |
|---|---:|---:|---:|
| Haiku low | 0.824 | 0.659 | 9.7 s |
| Haiku medium | 0.833 | 0.773 | 12.6 s |
| Sonnet low | 0.968 | 0.928 | 7.6 s |
| Sonnet medium | 0.984 | 0.902 | 8.7 s |

![Pilot A latency](research-figures/rhythm-latency.svg)

These are offline prediction results for a one-second horizon. The model latencies motivate independent fast execution. Sonnet low was selected provisionally for development.

### Pilot B — live development batch

The first batch comprised 24 episodes across four configurations, three songs and two key-mapping conditions. Each cell had one episode.

| Model | Default mapping | Hidden permuted mapping |
|---|---:|---:|
| Haiku low | 31% | 13% |
| Haiku medium | 37% | 47% |
| Sonnet low | 97% | 29% |
| Sonnet medium | 97% | 26% |

![Live hit rates](research-figures/rhythm-pilot-b.svg)

The drop for Sonnet under permuted mappings illustrates why default-map performance alone cannot establish autonomous discovery. The sample is exploratory. Held-out songs, cross-game transfer and physical execution remain unvalidated. The known-rule controller diagnostics are separate from discovery performance.

## Unity + AR + Realtime Chat

### Existing prototype and proposed extension

I developed a Unity real-time 3D dialogue prototype and a character asset workflow. The AR extension specifies spatial placement and contextual actions using AR Foundation and ARKit.

```mermaid
flowchart TD
  U[User speech] --> A[Speech recognition]
  A --> D[Dialogue manager and LLM]
  D --> T[Speech synthesis]
  T --> L[Lip sync and character animation]
  D --> V[Proposed action validation]
  V --> C[Spatial controller and tools]
  R[Proposed AR tracking and planes] --> C
  C --> L
```

AR placement, depth-only occlusion and contextual tool routing are specified extensions. End-to-end latency, FPS, anchor drift and interaction quality have not been measured in the supplied report. A planned paired evaluation would compare ordinary and AR modes on the same device and dialogue tasks.

## Research connections

Across these projects, I study how structured state, learned reasoning and explicit execution interact. NGSP evaluates planning under stochastic transitions; the rhythm prototype examines rule discovery under deadlines; the conversational system explores coordination across language, animation and spatial context.
