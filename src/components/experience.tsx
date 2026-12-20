'use client';

import { motion } from 'framer-motion';
import { Award, Briefcase, Building2, GraduationCap } from 'lucide-react';
import { useLanguage } from './language-provider';

interface TimelineEntry {
  role: string;
  roleEs: string;
  org: string;
  period: string;
  periodEs: string;
  location: string;
  type: 'work' | 'leadership';
  bulletsEn: string[];
  bulletsEs: string[];
  tags: string[];
}

const TIMELINE: TimelineEntry[] = [
  {
    role: 'IT Release Management & Automation Trainee',
    roleEs: 'Trainee de Gestión de Releases TI y Automatización',
    org: 'Tenaris TAMSA',
    period: 'Oct 2026 – Present',
    periodEs: 'Oct 2026 – Actualidad',
    location: 'Veracruz, MX (International Team)',
    type: 'work',
    bulletsEn: [
      'Coordinate production releases and change-control governance across Azure DevOps pipelines and SAP SolMan / ChaRM.',
      'Built an automated deployment-monitoring workflow with Excel Online Office Scripts (TypeScript) and Power Automate (100k+ row chunked parsing, regex extraction, JSON schema validation).',
      'Created a local node:test harness (10 unit, integration, and scale tests) and collaborated with Mexico & Argentina teams on Citizen Developer governance docs.',
    ],
    bulletsEs: [
      'Coordinación de ciclos de release en producción y control de cambios en Azure DevOps y SAP SolMan / ChaRM.',
      'Arquitectura de un flujo automatizado de monitoreo con Office Scripts (TypeScript) y Power Automate (procesamiento por bloques de +100k filas, regex y validación JSON).',
      'Creación de una suite de pruebas sintéticas con node:test (10 pruebas unitarias, integración y escala) junto con equipos de México y Argentina.',
    ],
    tags: ['TypeScript', 'Azure DevOps', 'Power Automate', 'Office Scripts', 'SAP ChaRM'],
  },
  {
    role: 'Software Engineering Intern',
    roleEs: 'Practicante de Ingeniería de Software',
    org: 'TecnoSoluciones Veracruz',
    period: '2025',
    periodEs: '2025',
    location: 'Remote / Hybrid',
    type: 'work',
    bulletsEn: [
      'Built client-facing web features using React, Node.js, and PostgreSQL (+15% user engagement).',
      'Refactored legacy backend endpoints (-20% API response time) and raised automated test coverage from 60% to 85%.',
    ],
    bulletsEs: [
      'Desarrollo de funcionalidades web con React, Node.js y PostgreSQL (+15% de engagement).',
      'Refactorización de backend legado (-20% en tiempos de respuesta) y aumento de cobertura de pruebas de 60% a 85%.',
    ],
    tags: ['React', 'Node.js', 'PostgreSQL', 'Testing'],
  },
  {
    role: 'AI & Systems Engineering Intern',
    roleEs: 'Practicante de IA e Ingeniería de Sistemas',
    org: 'CUEJ',
    period: 'June 2024 – Jan 2025',
    periodEs: 'Jun 2024 – Ene 2025',
    location: 'Veracruz, MX',
    type: 'work',
    bulletsEn: [
      'Worked on secure, on-premise GPT solutions, custom MCP integrations, Google Drive RAG syncs, and automated SQL performance reporting.',
      'Built Python automation scripts for software testing and inter-departmental data processing.',
    ],
    bulletsEs: [
      'Desarrollo de soluciones GPT seguras on-premise, integraciones MCP, sincronización RAG con Google Drive y reportes SQL automatizados.',
      'Scripts en Python para automatización de pruebas y procesamiento de datos.',
    ],
    tags: ['Python', 'RAG', 'MCP', 'SQL'],
  },
  {
    role: 'Founder & Lead — University Systems Club',
    roleEs: 'Fundador y Líder — Club Universitario de Sistemas',
    org: 'Universidad de Oriente',
    period: '2023 – 2025',
    periodEs: '2023 – 2025',
    location: 'B.S. Computer Science (Carta de pasante)',
    type: 'leadership',
    bulletsEn: [
      'Grew club membership from 10 to 50+ active students, led weekly Data Structures & LeetCode sessions, and mentored 20+ peers.',
      '2nd Place at Universidad de Oriente Hackathon (2023).',
    ],
    bulletsEs: [
      'Crecimiento del club de 10 a más de 50 estudiantes activos; sesiones semanales de Estructuras de Datos y LeetCode, mentoría a más de 20 compañeros.',
      '2.º lugar en el Hackathon de la Universidad de Oriente (2023).',
    ],
    tags: ['Leadership', 'Data Structures', 'Mentorship'],
  },
];

export function ExperienceCard() {
  const { language } = useLanguage();
  const isEs = language === 'es';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-accent mx-auto mt-6 w-full rounded-3xl px-6 py-8 font-sans sm:px-8"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-foreground text-2xl font-bold md:text-3xl">
            {isEs ? 'Experiencia y Liderazgo' : 'Experience & Leadership'}
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            {isEs
              ? 'Trayectoria en ingeniería de software, IA aplicada y automatización empresarial'
              : 'Software engineering, applied AI, and enterprise automation timeline'}
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
          <Award className="h-3.5 w-3.5" />
          {isEs ? 'AWS · Cisco · Cambridge C1' : 'AWS · Cisco · Cambridge C1'}
        </span>
      </div>

      <div className="relative space-y-6 border-l border-neutral-300 pl-6 dark:border-neutral-700">
        {TIMELINE.map((item, idx) => (
          <div key={idx} className="relative">
            <span className="bg-background absolute -left-[33px] top-1 flex h-4 w-4 items-center justify-center rounded-full border border-neutral-400 dark:border-neutral-600">
              {item.type === 'work' ? (
                <Briefcase className="h-2.5 w-2.5 text-blue-500" />
              ) : (
                <GraduationCap className="h-2.5 w-2.5 text-purple-500" />
              )}
            </span>

            <div className="rounded-2xl border border-neutral-200/70 bg-white/70 p-4 dark:border-neutral-800 dark:bg-neutral-900/70">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-foreground text-base font-semibold">
                  {isEs ? item.roleEs : item.role}
                </h3>
                <span className="text-muted-foreground text-xs font-medium">
                  {isEs ? item.periodEs : item.period}
                </span>
              </div>

              <div className="text-muted-foreground mt-0.5 flex flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1 font-medium text-blue-600 dark:text-blue-400">
                  <Building2 className="h-3.5 w-3.5" />
                  {item.org}
                </span>
                <span>•</span>
                <span>{item.location}</span>
              </div>

              <ul className="text-foreground/90 mt-3 list-disc space-y-1.5 pl-4 text-sm">
                {(isEs ? item.bulletsEs : item.bulletsEn).map((b, bIdx) => (
                  <li key={bIdx}>{b}</li>
                ))}
              </ul>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-neutral-200/80 px-2.5 py-0.5 text-xs text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default ExperienceCard;
