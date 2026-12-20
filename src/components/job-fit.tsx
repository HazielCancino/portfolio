'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, FileDown, Mail, Sparkles } from 'lucide-react';
import { useLanguage } from './language-provider';

export interface JobFitHighlight {
  id: string;
  titleEn: string;
  titleEs: string;
  evidenceEn: string;
  evidenceEs: string;
}

export interface JobFitResult {
  targetRole?: string;
  highlights?: JobFitHighlight[];
}

export function JobFitCard({ result }: { result?: JobFitResult }) {
  const { language } = useLanguage();
  const isEs = language === 'es';

  const targetRole =
    result?.targetRole ||
    (isEs ? 'Ingeniero de Software Full-Stack e IA' : 'Full-Stack & Applied AI Software Engineer');

  const highlights: JobFitHighlight[] =
    result?.highlights && result.highlights.length > 0
      ? result.highlights
      : [
          {
            id: 'ai',
            titleEn: 'Applied AI & LLM Systems',
            titleEs: 'IA Aplicada y Sistemas LLM',
            evidenceEn:
              'Built DATAI (NL-to-SQL), Narrative Forge (FastAPI + LiteLLM), ComfyUI Model Librarian, and this Gemini-powered portfolio.',
            evidenceEs:
              'Creé DATAI, Narrative Forge (FastAPI + LiteLLM), ComfyUI Model Librarian y este portafolio con Gemini.',
          },
          {
            id: 'fullstack',
            titleEn: 'Full-Stack Web Engineering',
            titleEs: 'Ingeniería Web Full-Stack',
            evidenceEn:
              'Production React/Node.js/PostgreSQL delivery at TecnoSoluciones (+15% engagement, -20% API latency).',
            evidenceEs:
              'Entrega en producción con React/Node.js/PostgreSQL en TecnoSoluciones (+15% engagement, -20% latencia API).',
          },
          {
            id: 'automation',
            titleEn: 'Enterprise Automation & Testing',
            titleEs: 'Automatización Empresarial y Pruebas',
            evidenceEn:
              'IT Release Management & Automation at Tenaris TAMSA (Azure DevOps, Power Automate, Office Scripts, node:test) + 63 pytest tests on Nuclear Outages Pipeline.',
            evidenceEs:
              'IT Release Management & Automation en Tenaris TAMSA (Azure DevOps, Power Automate, Office Scripts, node:test) + 63 pruebas pytest en Nuclear Outages Pipeline.',
          },
        ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-accent mx-auto mt-6 w-full rounded-3xl px-6 py-7 font-sans sm:px-8"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
            <Sparkles className="h-3.5 w-3.5" />
            {isEs ? 'Evaluación de Perfil' : 'Role Fit Breakdown'}
          </span>
          <h2 className="text-foreground mt-2 text-xl font-bold md:text-2xl">
            {targetRole}
          </h2>
        </div>
        <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
          {isEs ? 'Bilingüe C1 · Disponible' : 'Cambridge C1 · Ready to Ship'}
        </span>
      </div>

      <div className="space-y-3">
        {highlights.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-neutral-200/80 bg-white/70 p-4 dark:border-neutral-800 dark:bg-neutral-900/70"
          >
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <div>
                <h3 className="text-foreground text-sm font-semibold">
                  {isEs ? item.titleEs : item.titleEn}
                </h3>
                <p className="text-muted-foreground mt-1 text-sm">
                  {isEs ? item.evidenceEs : item.evidenceEn}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href="/resume_haziel.pdf"
          download="resume_haziel.pdf"
          className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-xs font-semibold text-white transition hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
        >
          <FileDown className="h-4 w-4" />
          {isEs ? 'Descargar CV (PDF)' : 'Download CV (PDF)'}
        </a>
        <a
          href="mailto:hazcancino@gmail.com"
          className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white/80 px-4 py-2 text-xs font-semibold text-neutral-900 transition hover:bg-white dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700"
        >
          <Mail className="h-4 w-4" />
          hazcancino@gmail.com
        </a>
      </div>
    </motion.div>
  );
}

export default JobFitCard;
