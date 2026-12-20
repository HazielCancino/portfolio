'use client';

import Image from 'next/image';
import { ChevronRight, Link, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Separator } from '@/components/ui/separator';

// Enhanced project content array with all projects
const PROJECT_CONTENT = [
  {
    title: 'Nuclear Outages Pipeline',
    description:
      'Built in 4 calendar days (Mar 17–20, 2026, ahead of a 7-day plan) for the Arkham Technologies technical assessment. Extracts 7,018 historical U.S. nuclear outage records from the EIA Open Data API into Parquet, queries them via DuckDB predicate pushdown (OUTAGE_DAILY + OUTAGE_SUMMARY_VIEW), and serves a React + Vite + Tailwind dashboard through a 4-endpoint FastAPI service with 63 automated backend tests and green CI (ruff, mypy).',
    highlights: [
      'Adapted the DuckDB schema (OUTAGE_DAILY + OUTAGE_SUMMARY_VIEW) after discovering the live EIA API returned national aggregates (outage, percentOutage) rather than per-plant docs.',
      'Fail-fast EIAAuthError on 401/403 with SecretStr config masking keys in logs and Tenacity retries scoped strictly to 5xx and timeouts; POST /refresh returns 202 Accepted for background extraction.',
      '63 pytest tests combining respx HTTP mocks with real DuckDB queries over temporary Parquet fixtures (hand-verifiable 6-row dataset + pytest.approx) and a fixed FastAPI() lifespan/route-registration bug.',
      'React + TypeScript + Vite dashboard with Axios undefined parameter handling (avoiding Pydantic 422 on empty date_from), KPI cards, daily trend chart, and Vite dev proxy.',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'DuckDB',
      'Parquet',
      'React',
      'TypeScript',
      'Vite',
      'TailwindCSS',
      'Pydantic',
      'Tenacity',
      'pytest',
      'respx',
      'mypy',
      'ruff',
      'GitHub Actions',
    ],
    date: 'Mar 2026',
    links: [
      {
        name: 'GitHub',
        url: 'https://github.com/HazielCancino/nuclear-outages-pipeline',
      },
    ],
    images: [
      {
        src: '/nuclearpreview.gif',
        alt: 'Nuclear Outages Dashboard animated walkthrough',
      },
      {
        src: '/nuclear-chart.png',
        alt: 'Nuclear Outages daily trend chart',
      },
      {
        src: '/nuclear-swagger.png',
        alt: 'Nuclear Outages FastAPI OpenAPI docs',
      },
      {
        src: '/nuclear-er-diagram.png',
        alt: 'Nuclear Outages DuckDB schema diagram',
      },
    ],
  },
  {
    title: 'Narrative Forge',
    description:
      'An open-source, LLM-assisted creative writing and world-building web application structured as a monorepo. Combines a React, TypeScript, and TipTap rich-text frontend with a FastAPI, LiteLLM, and Supabase orchestration backend.',
    techStack: [
      'React',
      'TypeScript',
      'FastAPI',
      'LiteLLM',
      'Supabase',
      'TipTap',
      'Python',
    ],
    date: '2026',
    links: [
      {
        name: 'GitHub',
        url: 'https://github.com/HazielCancino/narrative-forge',
      },
    ],
    images: [],
  },
  {
    title: 'Canvas Journal',
    description:
      'Canvas Journal is a personal infinite canvas app for journaling, mood boards, and inspiration. Drag, drop, embed, and connect your thoughts however you like — text notes with Markdown, image and video nodes, group boxes, file attachments, and rich embeds from YouTube, Spotify, Twitter/X, TikTok, and more. Paste a URL on the canvas and it instantly becomes an embed node. Built with React + Flask + MySQL, it auto-saves every 1.5 seconds and supports 6 app themes, board pinning, color tags, priority levels, and even mobile access via Tailscale.',
    techStack: ['React', 'Flask', 'MySQL', 'React Flow', 'Zustand', 'Python', 'Vite'],
    date: '2025',
    links: [
      {
        name: 'GitHub',
        url: 'https://github.com/HazielCancino/canvas-journal',
      },
    ],
    images: [
      {
        src: '/canvaspreview.gif',
        alt: 'Canvas Journal interactive canvas walkthrough',
      },
      {
        src: '/canvas1.png',
        alt: 'Canvas Journal light canvas mood board',
      },
      {
        src: '/canvas2.jpg',
        alt: 'Canvas Journal dark theme board',
      },
    ],
  },
  {
    title: 'Model Librarian',
    description:
      'ComfyUI Model Librarian is a standalone local web app to browse, organize, and annotate your entire ComfyUI model library — LoRAs, Checkpoints, VAEs, Upscalers, and Diffusion models — in a visual grid. Tag, rate, and annotate models with trigger words, descriptions, and source URLs. Supports image carousels per model (including GIFs), a Prompt Gallery that extracts generation metadata from ComfyUI output images, and auto-rescan on launch. Runs fully locally with no accounts and no external calls.',
    techStack: ['React', 'Flask', 'MySQL', 'Python', 'Vite'],
    date: '2025',
    links: [
      {
        name: 'GitHub',
        url: 'https://github.com/HazielCancino/comfyui-model-librarian',
      },
    ],
    images: [
      {
        src: '/librarianpreview.jpg',
        alt: 'ComfyUI Model Librarian grid and detail view',
      },
    ],
  },
  {
    title: 'Defai',
    description:
      "DEFAI stands for Decentralized Finance Artificial Intelligence. It's an AI-powered chat interface that simplifies on-chain operations on the Avalanche blockchain by allowing users to interact using natural language. This makes complex DeFi operations accessible even for those with limited technical expertise.",
    techStack: [
      'Next.js',
      'TailwindCSS',
      'shadcn-ui',
      'Vercel AI SDK',
      'TypeScript',
    ],
    date: '2025',
    links: [
      {
        name: 'GitHub',
        url: 'https://github.com/HazielCancino/DEFAI-main',
      },
    ],
    images: [
      {
        src: '/defai1.png',
        alt: 'Landing Page of Defai',
      },
      {
        src: '/defai2.png',
        alt: 'Confirmation popup of Defai',
      },
      {
        src: '/defai3.png',
        alt: 'Chatbot of Defai',
      },
    ],
  },
  {
    title: 'Datai',
    description:
      "DATAI is an AI agent that lets anyone query a database using plain English — no SQL needed. Ask things like \"Who are my top customers?\" or \"Show me monthly revenue as a chart\" and DATAI selects the relevant tables, generates an optimized SQL query, and returns results as plain language summaries or interactive charts. Supports Anthropic Claude, OpenAI, and Google Gemini as the AI provider. Built with Next.js, TailwindCSS, shadcn-ui, and the Vercel AI SDK.",
    techStack: [
      'Next.js',
      'TailwindCSS',
      'shadcn-ui',
      'Claude API',
      'Vercel AI SDK',
      'TypeScript',
      'Recharts',
    ],
    date: '2024',
    links: [
      {
        name: 'GitHub',
        url: 'https://github.com/HazielCancino/datai-main',
      },
    ],
    images: [
      {
        src: '/datai1.png',
        alt: 'Datai landing page',
      },
      {
        src: '/datai3.png',
        alt: 'Datai chatbot',
      },
      {
        src: '/datai4.png',
        alt: 'Datai chart results',
      },
    ],
  },
  {
    title: 'Rrate',
    description:
      "Rrate is a fun website to allow user to compare his salary with the richest people in the world. Try it now it's online!",
    techStack: ['Html', 'Css', 'Javascript'],
    date: '2024',
    links: [
      {
        name: 'website',
        url: 'https://rrate.app',
      },
      {
        name: 'github',
        url: 'https://github.com/HazielCancino/Rrate-main',
      },
    ],
    images: [
      {
        src: '/rrate1.png',
        alt: 'Rrate landing page',
      },
      {
        src: '/rrate2.png',
        alt: 'Rrate comparison page',
      },
      {
        src: '/rrate3.png',
        alt: 'Rrate comparison page',
      },
    ],
  },
  {
    title: '3d Pong Game',
    description:
      "Transcendance It's a 3D pong game with multiplayer capabilities, user authentication, and real-time gameplay. We had to do everything from scratch, so it was pretty challenging and I learned a lot.",
    techStack: ['Django', 'Python', 'JavaScript', 'Websockets', 'PostgreSQL', 'Docker', 'Nginx', 'Web3', 'Solidity'],
    date: '2023',
    links: [
      {
        name: 'GitHub',
        url: 'https://github.com/HazielCancino/Transcendance-main',
      },
    ],
    images: [
      {
        src: '/trans1.png',
        alt: 'Transcendance landing page',
      },
      {
        src: '/trans2.png',
        alt: 'Transcendance game',
      },
      {
        src: '/trans3.png',
        alt: 'Transcendance game',
      },
      {
        src: '/trans4.png',
        alt: 'Transcendance game',
      },
      {
        src: '/trans5.png',
        alt: 'Transcendance game',
      },
    ],
  },
  {
    title: 'Minishell',
    description:
      "Minishell is a project that aims to create a simple shell. It's a great introduction to process creation and management in C, offering fundamental Unix command-line functionality. This was a very challenging project, but I learned a lot from it.",
    techStack: ['C', 'Unix', 'Bash'],
    date: '2023',
    links: [
      {
        name: 'GitHub',
        url: 'https://github.com/HazielCancino/Michelle-42-main',
      },
    ],
    images: [],
  },
  {
    title: 'YouBot',
    description:
      'YouBot is a Python Bot that Scrapes Videos from Pexels, adds a random song from a Songs Folder, then auto-uploads the videos to your YouTube Channel for continuous content generation.',
    techStack: ['Python', 'YouTube API', 'Pexels API'],
    date: '2022',
    links: [
      {
        name: 'GitHub',
        url: 'https://github.com/HazielCancino/YouBot-main',
      },
    ],
    images: [
      {
        src: '/youbot1.jpg',
        alt: 'Youbot landing page',
      },
    ],
  },
];

// Define interface for project prop
interface ProjectProps {
  title: string;
  description?: string;
  techStack?: string[];
  date?: string;
  links?: { name: string; url: string }[];
  images?: { src: string; alt: string }[];
}

const ProjectGalleryImage = ({ src, alt }: { src: string; alt: string }) => {
  const [failed, setFailed] = useState(false);
  const isGif = src.toLowerCase().endsWith('.gif');

  if (failed) {
    return (
      <div className="flex aspect-video items-center justify-center rounded-2xl bg-neutral-100 text-sm text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400">
        {alt} (preview coming soon)
      </div>
    );
  }

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl">
      <Image
        src={src}
        alt={alt}
        fill
        unoptimized={isGif}
        className="object-cover transition-transform"
        onError={() => setFailed(true)}
      />
    </div>
  );
};

interface GitHubMeta {
  stars: number;
  updatedAt: string | null;
  language: string | null;
}

const extractGitHubRepoSlug = (links?: { name: string; url: string }[]) => {
  const gh = links?.find((l) => l.url.includes('github.com/'));
  if (!gh) return null;
  const match = gh.url.match(/github\.com\/([^/]+\/[^/?#]+)/i);
  return match ? match[1].replace(/\.git$/, '') : null;
};

const ProjectContent = ({ project }: { project: ProjectProps }) => {
  // Find the matching project data
  const projectData = PROJECT_CONTENT.find((p) => p.title === project.title);
  const [repoMeta, setRepoMeta] = useState<GitHubMeta | null>(null);
  const repoSlug = extractGitHubRepoSlug(projectData?.links);

  useEffect(() => {
    if (!repoSlug) return;
    let cancelled = false;
    fetch(`/api/github-stars?repo=${encodeURIComponent(repoSlug)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!cancelled && json) {
          setRepoMeta(json);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [repoSlug]);

  if (!projectData) {
    return <div>Project details not available</div>;
  }

  return (
    <div className="space-y-10">
      {/* Header section with description */}
      <div className="rounded-3xl bg-[#F5F5F7] p-8 dark:bg-[#1D1D1F]">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-500 dark:text-neutral-400">
            <span>{projectData.date}</span>
            {repoMeta?.language && (
              <>
                <span>•</span>
                <span>{repoMeta.language}</span>
              </>
            )}
            {repoMeta && repoMeta.stars > 0 && (
              <>
                <span>•</span>
                <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  {repoMeta.stars}
                </span>
              </>
            )}
            {repoMeta?.updatedAt && (
              <>
                <span>•</span>
                <span>
                  Updated{' '}
                  {new Date(repoMeta.updatedAt).toLocaleDateString('en-US', {
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
              </>
            )}
          </div>

          <p className="text-secondary-foreground font-sans text-base leading-relaxed md:text-lg">
            {projectData.description}
          </p>

          {'highlights' in projectData &&
            Array.isArray(projectData.highlights) &&
            projectData.highlights.length > 0 && (
              <div className="pt-2">
                <h3 className="mb-2 text-sm tracking-wide text-neutral-500 uppercase dark:text-neutral-400">
                  Engineering Highlights
                </h3>
                <ul className="text-secondary-foreground list-disc space-y-2 pl-5 text-sm leading-relaxed md:text-base">
                  {projectData.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

          {/* Tech stack */}
          <div className="pt-4">
            <h3 className="mb-3 text-sm tracking-wide text-neutral-500 uppercase dark:text-neutral-400">
              Technologies
            </h3>
            <div className="flex flex-wrap gap-2">
              {projectData.techStack.map((tech, index) => (
                <span
                  key={index}
                  className="rounded-full bg-neutral-200 px-3 py-1 text-sm text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Links section */}
      {projectData.links && projectData.links.length > 0 && (
        <div className="mb-24">
          <div className="px-6 mb-4 flex items-center gap-2">
            <h3 className="text-sm tracking-wide text-neutral-500 dark:text-neutral-400">
              Links
            </h3>
            <Link className="text-muted-foreground w-4" />
          </div>
          <Separator className="my-4" />
          <div className="space-y-3">
            {projectData.links.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#F5F5F7] flex items-center justify-between rounded-xl p-4 transition-colors hover:bg-[#E5E5E7] dark:bg-neutral-800 dark:hover:bg-neutral-700"
              >
                <span className="font-light capitalize">{link.name}</span>
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Images gallery */}
      {projectData.images && projectData.images.length > 0 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            {projectData.images.map((image, index) => (
              <ProjectGalleryImage
                key={index}
                src={image.src}
                alt={image.alt}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Main data export — Nuclear Outages 1st, Datai & Defai 2nd/3rd, Canvas Journal 4th, Model Librarian 5th
export const data = [
  {
    category: 'Data Engineering',
    tags: ['data', 'systems'],
    title: 'Nuclear Outages Pipeline',
    src: '/nuclear-icon.png',
    isIcon: true,
    iconBgClassName: 'bg-white',
    content: <ProjectContent project={{ title: 'Nuclear Outages Pipeline' }} />,
  },
  {
    category: 'Business Intelligence',
    tags: ['ai', 'data'],
    title: 'Datai',
    src: '/dataipreview.png',
    content: <ProjectContent project={{ title: 'Datai' }} />,
  },
  {
    category: 'AI Project',
    tags: ['ai'],
    title: 'Defai',
    src: '/defaipreview.png',
    content: <ProjectContent project={{ title: 'Defai' }} />,
  },
  {
    category: 'Creative Tool',
    tags: ['tools'],
    title: 'Canvas Journal',
    src: '/canvas-icon.jpg',
    isIcon: true,
    iconBgClassName: 'bg-black',
    content: <ProjectContent project={{ title: 'Canvas Journal' }} />,
  },
  {
    category: 'AI Tool',
    tags: ['ai', 'tools'],
    title: 'Model Librarian',
    src: '/librarian-icon.png',
    isIcon: true,
    iconBgClassName: 'bg-[#0B0E11]',
    content: <ProjectContent project={{ title: 'Model Librarian' }} />,
  },
  {
    category: 'Fun Tool',
    tags: ['tools'],
    title: 'Rrate',
    src: '/ratepreview.png',
    content: <ProjectContent project={{ title: 'Rrate' }} />,
  },
  {
    category: 'Game Project',
    tags: ['systems'],
    title: '3d Pong Game',
    src: '/transcendancepreview.png',
    content: <ProjectContent project={{ title: '3d Pong Game' }} />,
  },
  {
    category: 'Shell Project',
    tags: ['systems'],
    title: 'Minishell',
    src: '/minishellpreview.png',
    content: <ProjectContent project={{ title: 'Minishell' }} />,
  },
  {
    category: 'Automation',
    tags: ['tools', 'systems'],
    title: 'YouBot',
    src: '/youbotpreview.png',
    content: <ProjectContent project={{ title: 'YouBot' }} />,
  },
  {
    category: 'AI Project',
    tags: ['ai', 'tools'],
    title: 'Narrative Forge',
    src: '',
    content: <ProjectContent project={{ title: 'Narrative Forge' }} />,
  },
];