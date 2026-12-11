# Chapter 1.1 — Understanding LLMs and AI Application Architecture

**Phase:** 01 — LLM Fundamentals & Basic Chatbot  
**Target release:** v0.1.0  
**Status:** In progress

## Learning objectives

- Understand LLMs, tokens, parameters and context windows.
- Understand training versus inference.
- Understand the model request-response lifecycle.
- Understand the responsibilities of an AI application.
- Understand the architectural roles of tools, RAG, agents and memory.

## Key concepts learned

An LLM is a component of an AI application, not the complete application itself.

Application code is responsible for context management, business logic, data access, authorization, validation and error handling.

External information can be supplied during inference without retraining the underlying model.

## Practical implementation

File: `experiments/phase-01/chapter-01.mjs`

A simulated language model demonstrates the difference between generating a response with and without application-provided flight information.

The experiment uses synthetic airline data and deterministic JavaScript logic, not an actual LLM.

## Engineering decisions

- Begin with plain JavaScript.
- Introduce raw model integration before adopting LangChain.
- Keep business logic independent of model providers.
- Avoid unnecessary architectural complexity in the foundational chapters.

## Verification

- [ ] Execute the experiment without flight context.
- [ ] Execute the experiment with flight context.
- [ ] Change the flight status and verify the response.
- [ ] Inspect the context received by the simulated model.
- [ ] Complete practical exercises.
- [ ] Complete the chapter assessment.

## Challenges and lessons learned

Record any implementation difficulties, mistakes and personal observations here.

## Assessment result

Score: Pending

## Next chapter

Chapter 1.2 — Setting Up the CloudSeven Node.js Project.
