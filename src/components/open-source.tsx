import { GitHubLogoIcon } from '@radix-ui/react-icons'

interface Repo {
  name: string
  repo: string
  demo?: string
  description: string
  tags: string[]
}

const repos: Repo[] = [
  {
    name: 'LLM toolkit playground',
    repo: 'llm-toolkit-playground',
    demo: 'https://llm-toolkit-playground.vercel.app',
    description:
      'Interactive, in-browser demos of the libraries below: injection guard, JSON repair, context trimming, smooth streaming, retries and evals.',
    tags: ['React', 'Playground', 'OpenRouter'],
  },
  {
    name: 'Pocket Agent',
    repo: 'pocket-agent',
    demo: 'https://pocket-agent-demo.vercel.app',
    description:
      'Expo / React Native chat app with a tool-calling agent (Claude or free models via OpenRouter): streaming, device tools via signed pause/resume, cost per reply. Runs on the web too.',
    tags: ['React Native', 'Expo', 'Claude API', 'Hono'],
  },
  {
    name: 'Grounded',
    repo: 'grounded',
    demo: 'https://grounded-citations.vercel.app',
    description:
      'Hybrid RAG (BM25 + embeddings + RRF) with validated citations and retrieval evals in CI. The web demo runs retrieval in your browser.',
    tags: ['RAG', 'Evals', 'TypeScript'],
  },
  {
    name: 'agent-tools',
    repo: 'agent-tools',
    demo: 'https://llm-toolkit-playground.vercel.app/#tools',
    description:
      'Define agent tools once with zod: JSON Schema for the API plus a parallel executor with timeouts and readable errors.',
    tags: ['Tool use', 'zod'],
  },
  {
    name: 'rn-offline-queue',
    repo: 'rn-offline-queue',
    demo: 'https://llm-toolkit-playground.vercel.app/#queue',
    description:
      'Persistent offline queue for React Native: survives restarts, backoff on reconnect, idempotency keys.',
    tags: ['React Native', 'Offline-first'],
  },
  {
    name: 'mcp-notes',
    repo: 'mcp-notes',
    description:
      'MCP server that gives AI assistants a persistent, searchable notebook. Tested end to end through the MCP client.',
    tags: ['MCP', 'AI agents'],
  },
  {
    name: 'prompt-guard',
    repo: 'prompt-guard',
    demo: 'https://llm-toolkit-playground.vercel.app/#guard',
    description:
      'Prompt-injection defenses for agents: explainable detection rules plus spotlighting of untrusted content.',
    tags: ['Security', 'LLM'],
  },
  {
    name: 'llm-eval-kit',
    repo: 'llm-eval-kit',
    demo: 'https://llm-toolkit-playground.vercel.app/#evals',
    description:
      'Eval harness for LLM apps: graders, LLM-as-judge, p50/p95 latency and case-level regression reports.',
    tags: ['Evals', 'LLM'],
  },
  {
    name: 'llm-resilience',
    repo: 'llm-resilience',
    demo: 'https://llm-toolkit-playground.vercel.app/#resilience',
    description:
      'Retries with jittered backoff and Retry-After, circuit breakers and model fallback chains.',
    tags: ['Reliability', 'LLM'],
  },
  {
    name: 'llm-json',
    repo: 'llm-json',
    demo: 'https://llm-toolkit-playground.vercel.app/#json',
    description:
      'Extract, repair and validate JSON from model output, with zod-guided self-correcting retries.',
    tags: ['Structured output', 'zod'],
  },
  {
    name: 'convo-trim',
    repo: 'convo-trim',
    demo: 'https://llm-toolkit-playground.vercel.app/#trim',
    description:
      'Fit chat histories into a token budget without breaking tool_use / tool_result pairs.',
    tags: ['Context window', 'AI agents'],
  },
  {
    name: 'stream-lines',
    repo: 'stream-lines',
    demo: 'https://llm-toolkit-playground.vercel.app/#stream',
    description:
      'NDJSON and Server-Sent Events parsing for fetch streams in Node, browsers and React Native.',
    tags: ['Streaming', 'React Native'],
  },
  {
    name: 'use-streaming-text',
    repo: 'use-streaming-text',
    demo: 'https://llm-toolkit-playground.vercel.app/#stream',
    description:
      'React / React Native hook that turns bursty token streams into a smooth, adaptive reveal.',
    tags: ['React Native', 'Hooks'],
  },
]

export function OpenSource() {
  return (
    <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
      {repos.map((r) => (
        <div
          key={r.repo}
          className='group flex flex-col rounded-xl border border-zinc-200 bg-white/60 p-5 transition hover:-translate-y-0.5 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900/60'
        >
          <a
            href={`https://github.com/forjoa/${r.repo}`}
            target='_blank'
            rel='noreferrer'
            className='flex items-center gap-2'
          >
            <GitHubLogoIcon className='h-4 w-4 text-zinc-500' />
            <h3 className='font-semibold text-zinc-900 group-hover:underline dark:text-zinc-100'>{r.name}</h3>
          </a>
          <p className='mt-2 flex-1 text-sm text-zinc-600 dark:text-zinc-400'>{r.description}</p>
          <div className='mt-4 flex flex-wrap gap-1.5'>
            {r.tags.map((t) => (
              <span
                key={t}
                className='rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300'
              >
                {t}
              </span>
            ))}
          </div>
          <div className='mt-4 flex gap-4 text-sm font-medium'>
            <a
              href={`https://github.com/forjoa/${r.repo}`}
              target='_blank'
              rel='noreferrer'
              className='text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
            >
              Code
            </a>
            {r.demo && (
              <a
                href={r.demo}
                target='_blank'
                rel='noreferrer'
                className='text-emerald-700 hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300'
              >
                Live demo ↗
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
