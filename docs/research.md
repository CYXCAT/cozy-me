# Research

My research interests span autonomous agents, reinforcement learning, multimodal intelligence, and embodied AI. I study how agents represent environmental dynamics, plan toward goals, and coordinate perception and action under uncertainty and real-time constraints.

[Architectures & experimental results](research-results.md)

## Current Work

### Goal-Conditioned Model-Based Planning in Happy Match (NGSP)

*Model-Based Reinforcement Learning · Neural-Guided Search · Stochastic Planning · Goal Conditioning*

I investigate generalizable decision-making in stochastic, rule-intensive environments using Happy Match (开心消消乐). The project focuses on structured state representations, heterogeneous objectives, and compositional mechanics. I study how an agent can plan across levels with different goals and mechanisms.

I developed a programmable headless environment through runtime instrumentation and engine-level state extraction. It supports state snapshots, legal-action enumeration, stochastic transitions, and objective tracking. I extracted 19,795 level configurations from 113 resource packages, including 13,740 main-campaign levels. The planning framework combines a goal-conditioned FiLM-based network (M3Net) with stochastic search. I have also explored LLM-driven decision-making with iterative reflection and LLM-assisted mechanism discovery and parameter generation.

In an initial ten-level evaluation in the original game engine, NGSP completed ten levels on the first attempt and the greedy baseline completed nine. Neither agent produced rejected exchanges. This pilot demonstrates execution feasibility; broader evaluations are needed to establish comparative performance.

**Status** — Active research. The programmable environment, level extraction pipeline, planning framework, and preliminary engine validation are complete. Generalization and simulator–engine consistency remain under investigation.

### Autonomous Mechanism Discovery in Rhythm Games

*Audio-Visual Learning · Mechanism Discovery · Cross-Game Generalization · Real-Time Agents*

I explore how agents can discover interaction rules through observation and experimentation. Rhythm games provide a setting for studying synchronized perception, temporal reasoning, and action execution under latency constraints.

The proposed framework separates hypothesis generation and evidence evaluation from low-latency execution. I conducted an initial model-selection pilot using osu!(lazer) mania 4K, evaluating rule hypotheses and short-horizon action predictions across 60 decision points.

**Status** — Early-stage research. Autonomous discovery, cross-game transfer, and possible future transfer to physical robotic execution remain to be validated.

### Unity + AR + Realtime Chat

*Embodied Conversational Agents · Multimodal Interaction · Augmented Reality · Human–AI Interaction*

I develop a real-time conversational prototype that connects dialogue with animated 3D characters. I am interested in how speech, character animation, and spatial context can support coherent interaction.

The Unity-based prototype integrates speech recognition, LLM dialogue, speech synthesis, lip synchronization, and humanoid animation. My character workflow includes Blender modeling, texture authoring, rigging, and stylized rendering. The AR extension explores plane detection, spatial placement, and occlusion.

**Status** — Active development. The conversational prototype and character asset workflow are developed. AR integration and contextual tool use are ongoing or planned.

### Fast–Slow Attack Timing with Vision-Language Models

*Vision-Language Models · Temporal Reasoning · Action Anticipation · Dynamic Visual Understanding*

I am interested in how vision-language models distinguish visually similar actions that require different response timings. The fast–slow attack timing problem provides a setting for examining the relationship between action recognition and temporal understanding.

This research direction concerns action phases, short-horizon prediction, and the use of visual information for time-sensitive decisions.

### Substance 3D Painter MCP Server and Asset Generation

*Model Context Protocol · Tool-Augmented Agents · 3D Asset Generation · Workflow Automation*

I am exploring extensions to a Substance 3D Painter MCP server to connect domain-specific operations into an asset production pipeline. My focus is on how agents can invoke structured tools across multiple steps of asset creation and refinement.

My related work with Blender, Substance Painter, and Unity provides a practical setting for investigating how procedural operations and intermediate assets can be inspected and revised during production.

## Research Interests

### Multimodal Perception and Temporal Reasoning

I study how visual, auditory, and linguistic observations can inform decisions about changing environments, particularly when action timing matters.

### Mechanism Discovery and World Modeling

I am interested in how agents use interaction and feedback to test hypotheses about environmental rules and build representations useful for planning.

### Reinforcement Learning and Generalizable Planning

I explore goal conditioning, model-based planning, and neural-guided search across different objectives and environment configurations.

### Real-Time Agent Architectures

I am interested in coordinating deliberative reasoning with low-latency execution and in allocating computation according to the demands of an interaction.

### Embodied Intelligence and Sim-to-Real Transfer

I study the transfer of perceptual and decision-making skills across environments and am interested in future experiments with physical embodiments.

### Tool-Augmented Intelligence

I explore how agents use structured tool interfaces and intermediate feedback to carry out multi-stage workflows in professional software.
