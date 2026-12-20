import { tool } from 'ai';
import { z } from 'zod';

const CANDIDATE_SIGNALS = [
  {
    id: 'ai',
    keywords: ['ai', 'llm', 'gpt', 'claude', 'gemini', 'agent', 'rag', 'prompt', 'ml', 'ia'],
    titleEn: 'Applied AI & LLM Systems',
    titleEs: 'IA Aplicada y Sistemas LLM',
    evidenceEn:
      'Built DATAI (NL-to-SQL), Narrative Forge (FastAPI + LiteLLM), ComfyUI Model Librarian, DEFAI, and this Gemini-powered tool-calling portfolio.',
    evidenceEs:
      'Creé DATAI (NL-a-SQL), Narrative Forge (FastAPI + LiteLLM), ComfyUI Model Librarian, DEFAI y este portafolio conversacional con Gemini.',
  },
  {
    id: 'fullstack',
    keywords: [
      'react',
      'next',
      'typescript',
      'javascript',
      'node',
      'frontend',
      'full-stack',
      'fullstack',
      'web',
      'fastapi',
      'python',
    ],
    titleEn: 'Full-Stack Web Engineering',
    titleEs: 'Ingeniería Web Full-Stack',
    evidenceEn:
      'Production React/Node.js/PostgreSQL delivery at TecnoSoluciones (+15% engagement, -20% API latency) plus Next.js, FastAPI, and TypeScript apps.',
    evidenceEs:
      'Entrega en producción con React/Node.js/PostgreSQL en TecnoSoluciones (+15% engagement, -20% latencia API) además de apps en Next.js, FastAPI y TypeScript.',
  },
  {
    id: 'data',
    keywords: ['data', 'sql', 'duckdb', 'parquet', 'pipeline', 'etl', 'postgres', 'analytics', 'datos'],
    titleEn: 'Data Pipelines & Analytics',
    titleEs: 'Pipelines de Datos y Analítica',
    evidenceEn:
      'Built Nuclear Outages Pipeline in 4 days (EIA API -> 7,018 Parquet records -> DuckDB predicate pushdown -> FastAPI -> React) with SecretStr config, 202 Accepted refresh, and 63 pytest/respx/real-DuckDB tests.',
    evidenceEs:
      'Construí Nuclear Outages Pipeline en 4 días (EIA API -> 7,018 registros Parquet -> DuckDB predicate pushdown -> FastAPI -> React) con SecretStr, refresh 202 Accepted y 63 pruebas pytest/respx/DuckDB real.',
  },
  {
    id: 'automation',
    keywords: [
      'automation',
      'devops',
      'azure',
      'power automate',
      'sap',
      'release',
      'governance',
      'ci',
      'docker',
      'testing',
      'automatización',
    ],
    titleEn: 'Enterprise Automation, CI & Testing',
    titleEs: 'Automatización Empresarial, CI y Pruebas',
    evidenceEn:
      'IT Release Management & Automation at Tenaris TAMSA (Azure DevOps, Power Automate, Office Scripts, SAP SolMan/ChaRM, node:test) and GitHub Actions CI.',
    evidenceEs:
      'IT Release Management & Automation en Tenaris TAMSA (Azure DevOps, Power Automate, Office Scripts, SAP SolMan/ChaRM, node:test) y GitHub Actions CI.',
  },
];

export const analyzeJobFit = tool({
  description:
    'Evaluates how Haziel Cancino fits a specific role or pasted job description and displays a structured match card. Use when a recruiter or visitor pastes a job description or asks if Haziel is a good fit for a role.',
  parameters: z.object({
    targetRole: z
      .string()
      .default('Full-Stack & Applied AI Software Engineer')
      .describe('Target role title or engineering track'),
    jobSummary: z
      .string()
      .default('')
      .describe('Optional pasted job description or key requirements'),
  }),
  execute: async ({ targetRole, jobSummary }) => {
    const combined = `${targetRole} ${jobSummary}`.toLowerCase();
    const matched = CANDIDATE_SIGNALS.filter((signal) =>
      signal.keywords.some((kw) => combined.includes(kw))
    );

    const selected = matched.length > 0 ? matched : CANDIDATE_SIGNALS.slice(0, 3);

    return {
      targetRole,
      matchedIds: selected.map((s) => s.id),
      highlights: selected.map((s) => ({
        id: s.id,
        titleEn: s.titleEn,
        titleEs: s.titleEs,
        evidenceEn: s.evidenceEn,
        evidenceEs: s.evidenceEs,
      })),
    };
  },
});
