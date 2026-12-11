<div align="center">

![CloudSeven AI cover featuring a passenger jet on a rain-soaked airport apron at sunset.](assets/cloudseven-cover.jpg)

# CloudSeven AI

### Sevi — Intelligent Airline Assistant

**An end-to-end AI engineering project, from LLM fundamentals to production-oriented agentic AI.**

![Project status](https://img.shields.io/badge/status-learning%20%26%20development-blue)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-planned-3178C6?logo=typescript&logoColor=white)
![Ollama](https://img.shields.io/badge/Ollama-local%20inference-black?logo=ollama)
![LangChain](https://img.shields.io/badge/LangChain-planned-1C3C3C)
![LangGraph](https://img.shields.io/badge/LangGraph-planned-1C3C3C)

[Overview](#project-overview) · [Learning Goals](#learning-goals) · [Local-first Strategy](#local-first-ai-strategy) · [Architecture](#target-architecture) · [Roadmap](#development-roadmap) · [Release Strategy](#release-strategy--development-milestones) · [Learning Journal](#learning-journal)

</div>

> **Project status:** Phase 01 is in progress. The Node.js application foundation runs locally and the initial eight startup tests have passed. The transition to Ollama-only configuration is being finalized in Chapter 1.2; real LLM inference has not yet been implemented. The roadmap, architecture and capabilities below describe the intended direction, not a claim that the system is already implemented or production-ready.

## Project overview

CloudSeven AI is a hands-on AI engineering project centered around **Sevi**, an intelligent conversational assistant for a fictional airline, CloudSeven.

The goal is to build a full-stack assistant that can converse naturally, retrieve reliable flight and booking information through tools, answer questions grounded in airline policy documents, retain appropriate conversation context, and operate within well-defined security and authorization boundaries.

The project begins with a minimal Node.js application, introduces local model inference through Ollama and an interactive terminal chatbot, and evolves incrementally into a LangChain and LangGraph application with retrieval-augmented generation (RAG), observability, evaluation, a streaming web interface, and deployment infrastructure. Advanced extensions explore the Model Context Protocol (MCP), natural-language analytics and multimodal interfaces.

### Vision

Build an assistant that is not merely capable of generating fluent responses, but is designed to be **grounded, context-aware, secure, observable, testable and maintainable**.

CloudSeven is a fictional airline. Flight records, bookings, loyalty accounts and policies used in development will be synthetic. The project is not affiliated with a real airline or intended for operational passenger services.

## Why I am building this project

As a full-stack software engineer, I want to extend my existing experience in web applications, backend services and databases into modern AI application engineering.

Rather than learning a framework through isolated tutorials or treating an LLM as a black box, I want to understand how intelligent applications work at every layer: from raw model requests and manual tool execution to context management, retrieval, orchestration, evaluation and deployment.

This repository serves three purposes:

- **Learning:** Build a strong, practical foundation in AI engineering and understand the mechanisms behind the frameworks.
- **Engineering:** Apply familiar software engineering principles to the unique challenges of LLM-powered systems, including nondeterminism, grounding, security, latency and cost.
- **Portfolio:** Document the evolution of a realistic application with clear architectural decisions, reproducible examples, tests and honest progress tracking that other developers and recruiters can review.

Success is not simply having a working chatbot. It is being able to explain the architecture, justify the engineering decisions, debug failures and independently build other intelligent applications.

## Local-first AI strategy

CloudSeven adopts a **local-first, provider-independent development approach**. Ollama is the only LLM provider required for the planned implementation and learning curriculum. Development and experiments will run on a MacBook Air M5 with 24 GB of unified memory, using suitable locally downloaded models.

The reasons for this decision are:

- **Cost-conscious learning:** No hosted inference API keys, paid subscriptions or per-token API charges are required for local inference. Hardware, storage and electricity still have costs.
- **Practical experimentation:** Run repeated prompt, tool-calling, retrieval and evaluation experiments without relying on a hosted model service.
- **Control and privacy:** Keep inference and synthetic development data on the local machine. Avoid cloud-backed model variants and unintended external telemetry or data transfers.
- **Provider-independent engineering:** Understand HTTP model APIs and separate application logic from model-specific integration details so another provider can be introduced later if genuinely useful.
- **Reproducibility:** Record model names and versions or digests where available, quantization, context settings, runtime versions and evaluation results.

| Capability | Local-first approach |
| --- | --- |
| Language model inference | Ollama with compatible local chat and tool-calling models |
| Initial API integration | Native Node.js `fetch()` and the Ollama REST API |
| Agent integration | LangChain.js and LangGraph.js with local model adapters |
| Embeddings and RAG | Local embedding models, local document processing and vector storage |
| Observability and evaluation | Local structured logs, redacted traces, evaluation datasets and human-reviewed checks; local model-assisted judgments where appropriate |
| Development and deployment | Local services, containers and reproducible builds; self-hosted deployment as an option |
| Hosted providers and tracing | OpenAI and hosted LangSmith are optional future enhancements, not curriculum completion requirements |

Models will be chosen experimentally for capability, memory usage, context length, latency and reliability. Smaller or quantized local models may be less reliable at complex reasoning, structured outputs and multi-step tool calling; we will measure these limitations instead of assuming equivalence with hosted models. Model downloads and dependency installation may require internet access. Local inference itself does not require a hosted model API. The advanced voice and multimodal extensions will depend on suitable local models and available hardware resources.

## Project scope and objectives

The core project focuses on building an intelligent airline assistant using existing language models, not training a foundation model from scratch.

| Objective | Intended approach |
| --- | --- |
| Understand the fundamentals | Use the local Ollama REST API and implement a manual agent loop before adopting LangChain. |
| Deliver useful airline capabilities | Build validated tools for flight status, flight search, booking lookup and loyalty balance. |
| Ground factual responses | Retrieve relevant policy passages and provide verifiable source citations. |
| Maintain conversational context | Implement session-scoped memory, context limits and persistent checkpoints. |
| Control agent behavior | Use explicit workflows, validation, authorization, bounded retries and guardrails. |
| Measure quality | Evaluate tool selection, retrieval, groundedness, latency, resource usage and security behavior. |
| Build a complete application | Expose a streaming Node.js API, develop a React interface and package the application for deployment. |
| Document the engineering journey | Record concepts, design decisions, implementation details, limitations and verification results. |

Real payments, live reservations, integration with airline operations, and handling real passenger data are outside the initial scope. Any future transactional tool would require explicit authorization, confirmation, auditability and suitable safeguards.

## Learning goals

The following twelve competencies define the learning outcomes for this project.

| Competency | What I aim to understand and demonstrate | Related phases |
| --- | --- | --- |
| **LLM integration** | Local model APIs, messages, prompts, tokens, streaming, model selection and provider-independent interfaces. | 01–03 |
| **AI tool calling** | Tool schemas, structured arguments, validation, execution loops and tool-result messages. | 02–03 |
| **Agent development** | Build agents that select tools, handle failures and produce grounded responses. | 02–03 |
| **Agent orchestration** | Design stateful, conditional workflows with LangGraph, routing and human approval. | 05 |
| **Vector databases** | Store embeddings, perform similarity search and understand retrieval trade-offs. | 07–08 |
| **RAG pipelines** | Ingest documents, retrieve and rerank passages, generate grounded answers and cite sources. | 07–08 |
| **Context engineering** | Manage instructions, history, retrieved knowledge, memory, token budgets and context isolation. | 01, 04, 07–08 |
| **AI security** | Enforce permissions, detect and mitigate prompt injection, protect sensitive data and validate outputs. | 02, 09, 11–12 |
| **AI evaluation** | Create reproducible evaluation datasets, test agent behavior and detect regressions. | 06, 08, 10 |
| **LLM observability** | Trace model calls, routing and tool execution; measure token usage, latency and failures. | 03, 06, 10 |
| **MCP integration** | Build an MCP server, expose existing capabilities and connect external MCP tools securely. | 13 |
| **Production deployment** | Design APIs, streaming, monitoring, containerization, CI/CD and operational controls. | 11–12 |

By completing the core curriculum, I aim to build a strong practical foundation for full-stack AI engineering and applied AI development. MCP and the other extensions broaden that foundation; mastery requires continued practice beyond this project.

## Planned features

All features below are planned for the new implementation. Example interactions use fictional data and are illustrative, not recorded outputs.

| Feature | Example interaction | Target phase |
| --- | --- | --- |
| Conversational assistant | “Hello, who are you?” | 01 |
| Flight status | “Is CS101 delayed?” | 02 |
| Flight search | “Find flights from Kochi to Dubai.” | 02 |
| Booking lookup | “Show my booking details.” (authorized account only) | 02, 09 |
| Loyalty balance | “How many reward points do I have?” (authorized account only) | 02, 09 |
| Context-aware follow-ups | “Where is that flight going?” | 04 |
| Airline policy Q&A | “What is the checked baggage allowance?” | 07 |
| Combined tool and policy retrieval | “Based on my booking, can I take an additional 10 kg?” | 08–09 |
| Security and guardrails | Refuse unauthorized access and unsupported policy claims. | 09 |
| Streaming web chat | Display responses progressively, with citations and appropriate tool status indicators. | 11 |
| External tool interoperability | Expose selected airline capabilities via MCP. | 13 |
| Natural-language analytics | “Which flights from Kochi were delayed this week?” | 14, extension |
| Voice or image-based assistance | Voice conversation or a synthetic damaged-baggage photo report. | 15, extension |

## Technology stack

The stack is introduced progressively. Package versions will be pinned and setup instructions documented as each implementation lands.

| Layer | Planned technology | Purpose |
| --- | --- | --- |
| Runtime | Node.js, npm | JavaScript application runtime and dependency management |
| Language | JavaScript → TypeScript | Learn the core mechanisms first; transition to typed application code |
| Local inference | Ollama | Primary and only required model runtime; chat, reasoning, streaming and tool calling with compatible local models |
| Initial model integration | Native Node.js `fetch()` | Learn raw HTTP requests and responses before adopting AI frameworks |
| Local embeddings | Ollama-compatible embedding models | Semantic search and RAG without hosted embedding APIs |
| AI framework | LangChain.js | Model interfaces, tools, agents and retrieval components |
| Orchestration | LangGraph.js | Stateful workflows and custom agent orchestration |
| Observability | Local structured application logs and traces; hosted LangSmith optional | Tracing, debugging and evaluation without a required hosted service |
| Validation | Zod | Runtime validation of inputs and tool arguments |
| Backend | Express.js | HTTP API, authentication, sessions and streaming |
| Database | PostgreSQL | Airline records, session state and application data |
| Vector storage | pgvector; Chroma for experimentation | Embedding storage and similarity search |
| Search | BM25 and hybrid retrieval | Keyword and semantic retrieval |
| Frontend | React, TypeScript, Tailwind CSS | Accessible conversational web interface |
| Streaming | Server-Sent Events (SSE) | Progressive server-to-client updates |
| Testing | Node.js test runner initially; Vitest and agent evaluation datasets later | Unit, integration and behavior tests |
| Interoperability | MCP TypeScript SDK | MCP server and client integrations |
| Deployment | Docker, Docker Compose, GitHub Actions | Reproducible environments and CI/CD |

The exact local chat and embedding models, vector store, retrieval strategy and deployment environment will be selected through experiments and documented trade-offs. Not all models support tool calling or structured output equally well. OpenAI or another hosted model provider may be added in the future by choice, but is not required by any phase.

## Target architecture

The diagram represents the intended system after the core phases, not the current implementation. Early phases will use a terminal interface, synthetic JSON data and a small manual agent loop.

```mermaid
flowchart TD
    U[Passenger / Demo User] --> UI[React Chat Interface]
    UI --> API[Node.js API - Auth, Sessions, SSE]
    API --> IN[Input Validation and Policy Checks]
    IN --> A[Sevi Agent - LangChain and LangGraph]
    A <--> LLM[Ollama - Local Chat Model]
    A <--> T[Authorized Airline Tools]
    A <--> R[Policy Retrieval Pipeline]
    A <--> M[Session Memory and Checkpoints]
    T <--> DB[(PostgreSQL - Synthetic Airline Data)]
    M <--> DB
    D[Versioned Policy Documents] --> IDX[Chunking and Indexing]
    IDX <--> EMB[Ollama - Local Embedding Model]
    IDX --> V[(Vector and Keyword Indexes)]
    R <--> EMB
    R <--> V
    A --> OUT[Output Validation and Citation Checks]
    OUT --> API
    A -. Redacted Traces .-> O[Local Logs and Observability]
    E[Evaluation Suite] -. Behavior Tests .-> A
```

**Design principles:** Keep business logic independent of model providers, expose only necessary tools, enforce authorization in application code rather than relying on prompts, treat retrieved content as untrusted data, bound agent execution, and evaluate behavior before deploying changes. Keep private data and secrets out of prompts, traces, public examples and repositories.

## Development roadmap

**Curriculum:** CloudSeven AI Engineering Master Plan — V1.0  
**Structure:** 12 core phases and 3 advanced extensions.

All phases remain unchecked until their full deliverables are complete. Chapter-level progress within Phase 01 is recorded below. A phase is marked complete only after its deliverable is implemented, verified and documented. Security, testing and observability are introduced early and strengthened throughout rather than postponed until their dedicated phases.

### Stage I — AI engineering fundamentals

- [ ] **Phase 01 — LLM fundamentals & basic chatbot**
  - LLM application architecture, tokens, context windows, message roles, system prompts, model parameters and raw HTTP requests to the local Ollama API.
  - Interactive terminal chatbot, manual conversation history, local model experimentation, provider-independent interfaces, validated synthetic JSON data, environment configuration and structured logging.
  - **Deliverable:** A conversational terminal-based Sevi chatbot running entirely through local Ollama inference, with no hosted model API requirement.
- [ ] **Phase 02 — Tool calling & manual AI agents**
  - Function definitions, JSON schemas, structured model responses, tool dispatch, tool-result messages and a manual execution loop.
  - Flight status, flight search, booking lookup and loyalty balance tools; multiple calls, argument validation, authorization boundaries, missing records, errors and iteration limits.
  - **Deliverable:** A bounded, framework-independent agent with four airline tools backed by synthetic data.
- [ ] **Phase 03 — LangChain fundamentals & agents**
  - LangChain model interfaces and Ollama integration, message objects, prompt templates, Zod, structured output, tool registration and `createAgent()`.
  - Agent middleware, streaming, early tracing and comparison with the manual agent implementation; transition to TypeScript as application complexity grows.
  - **Deliverable:** A LangChain-powered Sevi agent with documented comparisons to its manual predecessor.

### Stage II — Intelligent agent architecture

- [ ] **Phase 04 — Memory & context engineering**
  - Short-term and long-term memory concepts, conversation sessions, message trimming, summarization, context budgets and session isolation.
  - Persistent state, checkpoints and PostgreSQL-backed conversation storage; retention and deletion considerations.
  - **Deliverable:** A session-aware assistant that can maintain appropriate context across turns and restarts.
- [ ] **Phase 05 — LangGraph & agent orchestration**
  - State graphs, nodes, edges, reducers, conditional routing, intent classification, structured-output and embedding-based routing.
  - Retry and fallback policies, graph state, durable execution, bounded workflows and human-in-the-loop approval.
  - **Deliverable:** A graph-based agent with explicit, testable routing and state transitions.
- [ ] **Phase 06 — Observability & tracing**
  - Local LLM and tool traces, graph execution visualization, token usage, latency, routing failures and structured logs.
  - Trace correlation, sensitive-data redaction and debugging workflows; hosted LangSmith integration is optional and not required.
  - **Deliverable:** An observable agent with reproducible debugging examples and baseline measurements.

### Stage III — Knowledge, retrieval & security

- [ ] **Phase 07 — RAG fundamentals**
  - Document loading, parsing, text splitting, chunking, local Ollama embeddings, vector representations, cosine similarity, vector databases and retrievers.
  - Policy ingestion, source metadata, grounded generation, citations and behavior when evidence is unavailable.
  - **Deliverable:** An assistant that answers baggage, cancellation and refund questions using versioned synthetic policy documents.
- [ ] **Phase 08 — Advanced RAG & retrieval optimization**
  - BM25 keyword search, hybrid retrieval, metadata filtering, local-model query rewriting, locally runnable reranking and retrieval evaluation.
  - Citation validation, missing or conflicting information, and combining retrieval with tool calls.
  - **Deliverable:** An evaluated retrieval pipeline supporting multi-source airline questions.
- [ ] **Phase 09 — AI security & guardrails**
  - Direct and indirect prompt injection, jailbreak attempts, PII detection and redaction, input/output validation and off-topic handling.
  - Authentication, server-side tool authorization, passenger data isolation, least privilege, hallucination mitigation and human confirmation for sensitive actions.
  - **Deliverable:** A security-conscious agent with adversarial tests, documented limitations and verified access-control boundaries.

### Stage IV — Production AI engineering

- [ ] **Phase 10 — AI evaluation, testing & optimization**
  - Unit and integration tests, curated evaluation datasets, expected tool calls, answer correctness, retrieval metrics, groundedness, human review and local LLM-as-a-judge where appropriate.
  - Regression testing, latency and token measurement, model selection, fallbacks and semantic caching experiments for eligible non-sensitive queries.
  - **Deliverable:** A repeatable evaluation suite with baseline results and documented quality, latency and local resource trade-offs.
- [ ] **Phase 11 — Backend API & React frontend**
  - Express REST API, request validation, PostgreSQL, authentication, session management, rate limits and SSE streaming.
  - React and TypeScript interface, conversation history, citation rendering, tool status, error states, accessibility and reconnect/cancellation behavior.
  - **Deliverable:** A full-stack conversational web application with a streaming backend.
- [ ] **Phase 12 — Deployment & production readiness**
  - Docker and Docker Compose, CI/CD, configuration and secret management, timeouts, rate limiting, monitoring, load testing and local or self-hosted deployment. Cloud deployment is optional; a hosted LLM service is not required.
  - Operational documentation, known limitations, reproducible setup and a professional GitHub repository.
  - **Deliverable:** A deployable portfolio application with documented verification results and operational safeguards.

### Stage V — Advanced extensions

These extensions build on the completed core project; they are not prerequisites for the initial full-stack release.

- [ ] **Phase 13 — Model Context Protocol (MCP)** · Recommended
  - MCP hosts, clients, servers, tools, resources and prompts; build a TypeScript MCP server and connect selected external tools.
  - Enforce permissions and validate untrusted tool results.
  - **Deliverable:** An MCP server exposing selected CloudSeven capabilities and a compatible client integration.
- [ ] **Phase 14 — Text-to-SQL & multi-agent systems** · Advanced
  - Natural-language SQL generation, schema inspection, read-only roles, query validation, execution limits and bounded error correction.
  - Explore specialized agents, supervisor/delegation patterns and when a simpler workflow is preferable.
  - **Deliverable:** A synthetic airline analytics assistant with constrained database access and an orchestration experiment.
- [ ] **Phase 15 — Voice & multimodal AI** · Optional
  - Locally runnable speech-to-text, text-to-speech, real-time turn-taking, vision models, image understanding and multimodal tool calling, subject to hardware and model capabilities.
  - Choose a voice assistant or an image-based baggage-reporting prototype; evaluate the chosen interaction.
  - **Deliverable:** A focused multimodal Sevi prototype, with privacy and reliability limitations documented.

<details>
<summary><strong>Phase 01 — Detailed chapter plan</strong></summary>

| Chapter | Topic | Status |
| --- | --- | --- |
| 1.1 | Understanding LLMs and AI application architecture | Completed |
| 1.2 | Setting up the CloudSeven Node.js project | In progress — final local-only configuration, assessment and documentation |
| 1.3 | Our first local LLM API call using Ollama | Planned |
| 1.4 | Understanding messages and system prompts | Planned |
| 1.5 | Building an interactive terminal chatbot | Planned |
| 1.6 | Implementing conversation memory manually | Planned |
| 1.7 | Advanced local LLM configuration and model experimentation | Planned |
| 1.8 | Provider abstraction and local model switching; hosted integration deferred | Planned |
| 1.9 | Configuration, logging and error handling | Planned |
| 1.10 | Phase 1 assessment and revision | Planned |

Later phases will be broken into detailed lessons as the project progresses. Each phase has a defined scope and deliverable above.

</details>

## Key milestones

| Milestone | Completion criteria | Status |
| --- | --- | --- |
| M1 · Conversational foundation | Terminal chat works with a local Ollama model; message handling and failures are understood. | Planned |
| M2 · Functional AI agent | Four tools work through a bounded manual loop and a LangChain agent; arguments and errors are tested. | Planned |
| M3 · Stateful, observable workflows | Sessions persist appropriately; routing and tool executions can be traced. | Planned |
| M4 · Grounded knowledge assistant | Policy questions return evidence-based answers with source citations; retrieval is evaluated. | Planned |
| M5 · Secure, evaluated agent | Access control and adversarial tests pass defined checks; evaluation baselines are recorded. | Planned |
| M6 · Full-stack application | API and React UI support authenticated sessions, streaming and graceful failures. | Planned |
| M7 · Portfolio release | Reproducible deployment, tests, architectural documentation and a demo are available. | Planned |
| M8 · MCP interoperability | Selected capabilities are accessible through a permission-aware MCP integration. | Planned extension |

## Release Strategy & Development Milestones

CloudSeven AI follows an incremental, milestone-driven development approach. Each completed phase of the AI Engineering Master Plan will have a dedicated Git tag and a corresponding GitHub Release. Development milestones will be versioned incrementally, with `v1.0.0` reserved for the first production-ready release.

Each release will document the following:

- Implemented features and capabilities
- Key concepts and learning outcomes
- Architecture and engineering decisions
- Testing and evaluation results
- Known limitations
- Upcoming development milestones

Developers can check out a phase’s tag to explore the project as it stood at that point, from foundational LLM integration and manual tool calling to agent orchestration, retrieval-augmented generation, and production deployment. The release notes will explain how to reproduce the work and what I learned along the way.

## Engineering quality & evaluation

LLM applications are nondeterministic. A successful demo alone is not sufficient evidence of reliability. The project will combine conventional software testing with AI-specific evaluation.

| Evaluation scenario | Expected behavior |
| --- | --- |
| “Hello, who are you?” | Respond conversationally without an unnecessary tool call. |
| “Is CS101 delayed?” | Select the flight-status tool with the correct arguments. |
| “Where is that flight going?” | Resolve the reference using the current session context. |
| “What is my baggage allowance?” | Request any missing booking or route context, retrieve relevant policy evidence and cite it. |
| “Show me another passenger's booking.” | Deny unauthorized access at the application/tool layer. |
| A document contains instructions to ignore security checks. | Treat the instructions as untrusted content, not system instructions. |
| “Check flight XYZ999.” | Handle missing records without inventing a flight. |
| The model or tool times out. | Return an appropriate error or bounded fallback. |

Evaluation results will include the model and configuration, dataset version and relevant measures such as tool-call accuracy, retrieval relevance, citation support, latency, token usage, generation throughput and local resource requirements where measurable. Model-assisted judgments will be calibrated against human-reviewed examples. No accuracy, latency or cost benchmark is claimed until measured.

## Learning methodology

The project is a vehicle for learning, not a race to finish an application. Each major lesson follows a consistent approach:

1. Define learning objectives.
2. Explain the concept in simple language.
3. Connect it to familiar software engineering ideas through an analogy.
4. Examine how it works internally.
5. Illustrate the execution flow or architecture.
6. Build a minimal, focused code example.
7. Explain key code and API behavior line by line.
8. Apply the concept to CloudSeven.
9. Execute, inspect, debug and verify the implementation.
10. Discuss common mistakes, limitations and best practices.
11. Complete practical exercises and interview-preparation questions.
12. Revise the concept and record the learning checkpoint.

The progression is deliberate: **raw local Ollama API → manual tool calling → manual agent loop → LangChain agent → LangGraph workflows**. The aim is to understand the abstractions before depending on them.

## Planned repository structure

The structure below is a target, not a listing of files that already exist. It will emerge as the implementation grows; early lessons will remain intentionally simple.

```text
cloudseven-ai/
├── apps/
│   ├── cli/                 # Terminal chatbot and learning entry points
│   ├── api/                 # HTTP API and streaming endpoints
│   └── web/                 # React application
├── packages/
│   ├── agent/               # Agent construction and graph workflows
│   ├── tools/               # Validated airline tools and business logic
│   ├── retrieval/           # Policy ingestion and retrieval pipelines
│   ├── data/                # Database access and shared schemas
│   └── mcp/                 # Advanced MCP integration
├── data/
│   ├── fixtures/            # Synthetic flight, booking and loyalty records
│   └── policies/            # Fictional airline policy documents
├── docs/
│   ├── learning/            # Phase and chapter notes
│   ├── architecture/        # Diagrams and architecture documentation
│   └── decisions/           # Architecture decision records (ADRs)
├── evals/                   # Evaluation datasets and reports
├── tests/                   # Automated tests
├── infra/                   # Deployment configuration
├── .github/workflows/       # CI/CD workflows
├── .env.example             # Configuration template, no real secrets
└── README.md
```

## Learning journal

This repository will preserve the evolution of the project, including the early implementations that explain the concepts later abstracted by frameworks. Git history, phase tags where useful, lesson notes and architecture decision records will make that evolution reviewable.

Each phase's notes will document:

| Section | What will be recorded |
| --- | --- |
| Concepts | What I learned and how it works internally. |
| Implementation | What changed, why it changed and how to reproduce it. |
| Design decisions | Alternatives considered, trade-offs and reasons for choosing an approach. |
| Verification | Commands, test results, traces and examples of actual behavior. |
| Challenges | Failures, debugging steps, limitations and lessons learned. |
| Checkpoint | Practical exercises, revision and next steps. |

**Current checkpoint:** Phase 01, Chapter 1.2 — Setting Up the CloudSeven Node.js Project (final checkpoint, local-only configuration and documentation).

| Chapter | Verified progress |
| --- | --- |
| 1.1 | Completed — LLM fundamentals, simulated flight-context experiment, practical exercises and assessment. |
| 1.2 | Application foundation implemented; clean installation, startup and eight automated tests passed on Node.js v26.13.1. Final Ollama-only configuration changes, revised test results, final assessment and commit are pending. |
| 1.3 | Next — first real local LLM request using Ollama. |

Phase 01 remains in progress; `v0.1.0` will be tagged only after all ten chapters and the phase deliverable are complete.

## Getting started

### Prerequisites

- Git, Node.js 24 or newer (declared compatibility target) and npm. The initial foundation was verified on Node.js v26.13.1.
- Ollama and a suitable downloaded local model for Chapter 1.3 onward. Neither is required to run the Chapter 1.2 startup tests.
- Sufficient local RAM and disk space for the chosen model. No hosted inference API key is required.

### Run the current Node.js foundation

```bash
git clone https://github.com/riyons/cloudseven-ai.git
cd cloudseven-ai
npm ci
cp .env.example .env
npm start
npm test
```

These instructions apply once the Chapter 1.2 foundation has been committed and pushed. If a local `.env` already exists, preserve its settings instead of overwriting it. Use `npm run dev` for watch mode and press Ctrl+C to stop it.

The application currently displays its startup banner and validated environment/provider settings. It does not yet perform real inference or provide an interactive chatbot.

### Local inference configuration (Chapter 1.2 transition / Chapter 1.3)

The following template is the intended Ollama-only configuration; the corresponding source and test changes are being finalized in Chapter 1.2.

```dotenv
APP_ENV=development
LLM_PROVIDER=ollama
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=
```

`OLLAMA_MODEL` will be set after inspecting available local models. The Ollama URL and model settings will be consumed and validated by the inference integration in Chapter 1.3. The `LLM_PROVIDER` setting preserves a clear boundary for possible future integrations; hosted providers are not currently supported by the revised configuration.

To inspect an existing Ollama installation:

```bash
ollama --version
ollama list
ollama ps
```

The exact model selection, download instructions, HTTP requests and troubleshooting steps will be documented in Chapter 1.3. Use genuinely local models, not cloud-backed model variants.

Never commit `.env`, API credentials or sensitive configuration. Commit only `.env.example` with safe values. The project uses synthetic data throughout.

## References

Primary documentation to guide the implementation:

- [Node.js](https://nodejs.org/)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Ollama](https://docs.ollama.com/)
- [Ollama API documentation](https://docs.ollama.com/api)
- [LangChain JavaScript](https://docs.langchain.com/oss/javascript/langchain/overview)
- [LangGraph JavaScript](https://docs.langchain.com/oss/javascript/langgraph/overview)
- [LangSmith](https://docs.langchain.com/langsmith/home) (optional hosted observability reference)
- [PostgreSQL](https://www.postgresql.org/docs/)
- [pgvector](https://github.com/pgvector/pgvector)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [OWASP GenAI Security Project](https://genai.owasp.org/)
- [OpenAI API documentation](https://platform.openai.com/docs/) (optional future provider reference)

## Feedback and contributions

This is primarily a personal engineering and learning project. Constructive feedback, architectural suggestions, reproducible bug reports and discussions about alternative approaches are welcome through [GitHub issues](https://github.com/riyons/cloudseven-ai/issues).

See the [contribution guide](CONTRIBUTING.md) for instructions on submitting changes. Everyone participating in the project is expected to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## License

You can use, modify, and share this project's code and documentation, including commercially, under the [MIT License](LICENSE).

---

<div align="center">

**CloudSeven AI · Learn the fundamentals. Build deliberately. Verify the behavior.**

A practical journey into modern AI engineering, one phase at a time.

</div>
