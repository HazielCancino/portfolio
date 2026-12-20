'use client';

import FluidCursor from '@/components/FluidCursor';
import { useLanguage } from '@/components/language-provider';
import LanguageToggle from '@/components/language-toggle';
import ThemeToggle from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import { GithubButton } from '@/components/ui/github-button';
import WelcomeModal from '@/components/welcome-modal';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BriefcaseBusiness,
  Laugh,
  Layers,
  PartyPopper,
  UserRoundSearch,
} from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const questionsByLang = {
  en: {
    Me: 'Who are you? I want to know more about you.',
    Projects: 'What are your projects? What are you working on right now?',
    Skills: 'What are your skills? Give me a list of your soft and hard skills.',
    Fun: 'What’s the craziest thing you’ve ever done? What are your hobbies?',
    Contact: 'How can I contact you?',
  },
  es: {
    Me: '¿Quién eres? Quiero saber más sobre ti.',
    Projects: '¿Cuáles son tus proyectos? ¿En qué estás trabajando ahora?',
    Skills: '¿Cuáles son tus habilidades? Dame tu stack técnico y habilidades blandas.',
    Fun: '¿Qué es lo más loco que has hecho? ¿Cuáles son tus pasatiempos?',
    Contact: '¿Cómo puedo contactarte?',
  },
} as const;

const questionConfig = [
  { key: 'Me', labelEn: 'Me', labelEs: 'Sobre mí', color: '#329696', icon: Laugh },
  {
    key: 'Projects',
    labelEn: 'Projects',
    labelEs: 'Proyectos',
    color: '#3E9858',
    icon: BriefcaseBusiness,
  },
  {
    key: 'Skills',
    labelEn: 'Skills',
    labelEs: 'Habilidades',
    color: '#856ED9',
    icon: Layers,
  },
  { key: 'Fun', labelEn: 'Fun', labelEs: 'Diversión', color: '#B95F9D', icon: PartyPopper },
  {
    key: 'Contact',
    labelEn: 'Contact',
    labelEs: 'Contacto',
    color: '#C19433',
    icon: UserRoundSearch,
  },
] as const;

export default function Home() {
  const [input, setInput] = useState('');
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const { language } = useLanguage();
  const isEs = language === 'es';

  const goToChat = (query: string) =>
    router.push(`/chat?query=${encodeURIComponent(query)}`);

  const topElementVariants = {
    hidden: { opacity: 0, y: -60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'ease', duration: 0.8 },
    },
  };
  const bottomElementVariants = {
    hidden: { opacity: 0, y: 80 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'ease', duration: 0.8, delay: 0.2 },
    },
  };

  useEffect(() => {
    const landingImg = new window.Image();
    landingImg.src = '/landing-memojis.png';

    const chatAvatarImg = new window.Image();
    chatAvatarImg.src = '/final_memojis.png';
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pb-10 md:pb-20">
      {/* big blurred footer word */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center overflow-hidden">
        <div
          className="hidden bg-gradient-to-b from-neutral-500/10 to-neutral-500/0 bg-clip-text text-[10rem] leading-none font-black text-transparent select-none sm:block lg:text-[16rem]"
          style={{ marginBottom: '-2.5rem' }}
        >
          Haziel
        </div>
      </div>

      {/* Top-right controls */}
      <div className="absolute top-6 right-8 z-20 flex items-center gap-2">
        <LanguageToggle />
        <ThemeToggle />
        <GithubButton
          animationDuration={1.5}
          label="Star"
          size={'sm'}
          repoUrl="https://github.com/HazielCancino/portfolio"
        />
      </div>

      <div className="absolute top-6 left-6 z-20">
        <button
          onClick={() =>
            goToChat(
              isEs
                ? 'Cuéntame sobre tu experiencia actual y disponibilidad.'
                : 'Tell me about your current experience and availability.'
            )
          }
          className="relative flex cursor-pointer items-center gap-2 rounded-full border bg-white/30 px-4 py-1.5 text-sm font-medium text-black shadow-md backdrop-blur-lg transition hover:bg-white/60 dark:border-white dark:text-white dark:hover:bg-neutral-800"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
          </span>
          {isEs ? '¿Buscas talento?' : 'Looking for a talent?'}
        </button>
      </div>

      {/* header */}
      <motion.div
        className="z-1 mt-24 mb-8 flex flex-col items-center text-center md:mt-4 md:mb-12"
        variants={topElementVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="z-100">
          <WelcomeModal />
        </div>

        <h2 className="text-secondary-foreground mt-1 text-xl font-semibold md:text-2xl">
          {isEs ? 'Hola, soy Haziel 👋' : "Hey, I'm Haziel 👋"}
        </h2>
        <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl lg:text-7xl">
          {isEs ? 'Portafolio IA' : 'AI Portfolio'}
        </h1>
      </motion.div>

      {/* centre memoji */}
      <div className="relative z-10 h-52 w-48 overflow-hidden sm:h-72 sm:w-72">
        <Image
          src="/landing-memojis.png"
          alt="Hero memoji"
          width={2000}
          height={2000}
          priority
          className="translate-y-14 scale-[2] object-cover"
        />
      </div>

      {/* input + quick buttons */}
      <motion.div
        variants={bottomElementVariants}
        initial="hidden"
        animate="visible"
        className="z-10 mt-4 flex w-full flex-col items-center justify-center md:px-0"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (input.trim()) goToChat(input.trim());
          }}
          className="relative w-full max-w-lg"
        >
          <div className="mx-auto flex items-center rounded-full border border-neutral-200 bg-white/30 py-2.5 pr-2 pl-6 backdrop-blur-lg transition-all hover:border-neutral-300 dark:border-neutral-700 dark:bg-neutral-800 dark:hover:border-neutral-600">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isEs ? 'Pregúntame lo que sea…' : 'Ask me anything…'}
              className="w-full border-none bg-transparent text-base text-neutral-800 placeholder:text-neutral-500 focus:outline-none dark:text-neutral-200 dark:placeholder:text-neutral-500"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label={isEs ? 'Enviar pregunta' : 'Submit question'}
              className="flex items-center justify-center rounded-full bg-[#0171E3] p-2.5 text-white transition-colors hover:bg-blue-600 disabled:opacity-70 dark:bg-blue-600 dark:hover:bg-blue-700"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </form>

        {/* quick-question grid */}
        <div className="mt-4 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {questionConfig.map(({ key, labelEn, labelEs, color, icon: Icon }) => (
            <Button
              key={key}
              onClick={() => goToChat(questionsByLang[language][key])}
              variant="outline"
              className="border-border hover:bg-border/30 aspect-square w-full cursor-pointer rounded-2xl border bg-white/30 py-8 shadow-none backdrop-blur-lg active:scale-95 md:p-10 dark:border-neutral-800 dark:bg-neutral-900/50 dark:hover:bg-neutral-800/70"
            >
              <div className="flex h-full flex-col items-center justify-center gap-1 text-gray-700 dark:text-neutral-200">
                <Icon size={22} strokeWidth={2} color={color} />
                <span className="text-xs font-medium sm:text-sm">
                  {isEs ? labelEs : labelEn}
                </span>
              </div>
            </Button>
          ))}
        </div>
      </motion.div>
      <FluidCursor />
    </div>
  );
}
