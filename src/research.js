import ngsp from '../docs/research-figures/ngsp-fcr.svg';
import search from '../docs/research-figures/ngsp-search.svg';
import rhythm from '../docs/research-figures/rhythm-pilot-b.svg';
import latency from '../docs/research-figures/rhythm-latency.svg';

export const RESEARCH = [
  {
    title: 'Neural-Guided Stochastic Planning',
    tags: 'Match-3 · Reinforcement Learning · Planning',
    body: 'I investigate generalizable decision-making in Happy Match (开心消消乐), using structured objectives and stochastic transitions to study planning across unfamiliar levels. A goal-conditioned FiLM network supplies policy priors and value estimates to open-loop PUCT search.',
    architecture: ['Observable board + goals', 'M3Net policy / value', 'Stochastic PUCT', 'Legal action'],
    results: 'On 200 held-out generated levels, NGSP with 400 simulations achieved 79% first-clear rate (95% CI 72.8–84.1%), compared with 58% for Greedy v1. Mean runtime was approximately 35 s versus 0.5 s per level. The paired comparison used shared evaluation seeds.',
    figures: [{src: ngsp, caption: 'First-clear rates on 200 generated test levels.'}, {src: search, caption: 'Search budget with the same CRN-8 network.'}],
    limits: 'The separate original-engine check cleared 10/10 levels for NGSP and 9/10 for greedy. This small test supports execution compatibility. Broader transfer and training-seed evaluations remain open.',
    status: 'Active research · Benchmark and initial engine validation completed'
  },
  {
    title: 'Learning to Act Before Knowing the Rules',
    tags: 'Audio-Visual Agents · Mechanism Discovery · Real Time',
    body: 'I study how multimodal agents can infer executable interaction rules while a dynamic environment continues running. The prototype separates slow hypothesis generation from a fast controller and validates rule updates before execution.',
    architecture: ['Causal screen / audio capture', 'Slow rule discovery', 'Rule validation', 'Fast timed execution'],
    results: 'Pilot A compared models at 60 decision points with structural priors. Sonnet low achieved F1 0.968 at ±50 ms with 7.6 s median latency. Pilot B comprised 24 live development episodes. Sonnet low averaged 97% hit rate with default mappings and 29% with hidden permuted mappings.',
    figures: [{src: latency, caption: 'Pilot A median model latency; prediction horizon was one second.'}, {src: rhythm, caption: 'Pilot B live hit rate, three songs per condition.'}],
    limits: 'Pilot B used one episode per model, song and mapping condition. The controller retains structural priors. Cross-game transfer and physical sim-to-real experiments remain future work.',
    status: 'Prototype implemented · Exploratory pilots completed'
  },
  {
    title: 'Unity + AR + Realtime Chat',
    tags: 'Embodied Conversation · AR · Multimodal Interaction',
    body: 'I develop a real-time Unity conversational prototype with animated humanoid characters, speech recognition, language generation, speech synthesis and lip synchronization. I am exploring spatial context for mobile interaction.',
    architecture: ['Speech recognition', 'Dialogue manager / LLM', 'Speech synthesis', 'Character animation'],
    results: 'The 3D dialogue prototype and character asset workflow are developed. AR Foundation and ARKit extensions specify plane detection, placement and depth occlusion. Latency, frame rate and anchor drift have yet to be measured.',
    figures: [],
    limits: 'Spatial actions and contextual tools remain specified extensions. A paired ordinary/AR evaluation is planned.',
    status: 'Prototype developed · AR extension design'
  },
  {
    title: 'Fast–Slow Visual Timing with VLMs',
    tags: 'Vision-Language Models · Temporal Reasoning',
    body: 'I am interested in how vision-language models distinguish visually similar actions with different timing requirements.',
    architecture: [], figures: [], status: 'Research direction'
  },
  {
    title: 'Substance 3D Painter MCP Server',
    tags: 'MCP · 3D Assets · Tool Automation',
    body: 'I am exploring extensions to the Substance 3D Painter MCP server for multi-stage asset generation and refinement through structured tool calls.',
    architecture: [], figures: [], status: 'Research and engineering direction'
  }
];
