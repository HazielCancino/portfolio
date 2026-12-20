'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@radix-ui/react-tooltip';
import { motion } from 'framer-motion';
import {
  BriefcaseBusiness,
  BriefcaseIcon,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  CircleEllipsis,
  CodeIcon,
  GraduationCapIcon,
  Laugh,
  Layers,
  MailIcon,
  PartyPopper,
  Sparkles,
  UserRoundSearch,
  UserSearch,
} from 'lucide-react';
import { useState } from 'react';
import { Drawer } from 'vaul';
import { useLanguage } from '../language-provider';

interface HelperBoostProps {
  submitQuery?: (query: string) => void;
  setInput?: (value: string) => void;
}

const questionsByLang = {
  en: {
    Me: 'Who are you? I want to know more about you.',
    Projects: 'What are your projects? What are you working on right now?',
    Skills: 'What are your skills? Give me a list of your soft and hard skills.',
    Fun: "What's the craziest thing you've ever done? What are your hobbies?",
    Contact:
      'How can I reach you? What kind of project would make you say "yes" immediately?',
  },
  es: {
    Me: '¿Quién eres? Quiero saber más sobre ti.',
    Projects: '¿Cuáles son tus proyectos? ¿En qué estás trabajando ahora?',
    Skills: '¿Cuáles son tus habilidades? Dame tu stack técnico y habilidades blandas.',
    Fun: '¿Qué es lo más loco que has hecho? ¿Cuáles son tus pasatiempos?',
    Contact: '¿Cómo puedo contactarte? ¿Qué proyectos te emocionan más?',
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

const specialQuestionsSet = new Set([
  'What are your hobbies besides coding?',
  'Who are you?',
  'Can I see your resume?',
  'What is your work experience?',
  'How well do you fit a Full-Stack AI Engineer role?',
  'What projects are you most proud of?',
  'What are your skills?',
  'How can I reach you?',
  "What's the craziest thing you've ever done?",
  '¿Cuáles son tus pasatiempos además de programar?',
  '¿Quién eres?',
  '¿Puedo ver tu CV?',
  '¿Cuál es tu experiencia laboral?',
  '¿Cómo encajas en un puesto de Full-Stack AI Engineer?',
  '¿De qué proyectos te sientes más orgulloso?',
  '¿Cuáles son tus habilidades?',
  '¿Cómo puedo contactarte?',
  '¿Qué es lo más loco que has hecho?',
]);

const AnimatedChevron = () => {
  return (
    <motion.div
      animate={{ y: [0, -4, 0] }}
      transition={{
        duration: 1.5,
        ease: 'easeInOut',
        repeat: Infinity,
        repeatType: 'loop',
      }}
      className="text-primary mb-1.5"
    >
      <ChevronUp size={16} />
    </motion.div>
  );
};

export default function HelperBoost({ submitQuery }: HelperBoostProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [open, setOpen] = useState(false);
  const { language } = useLanguage();
  const isEs = language === 'es';

  const questionsByCategory = isEs
    ? [
        {
          id: 'me',
          name: 'Sobre mí',
          icon: UserSearch,
          questions: [
            '¿Quién eres?',
            '¿Cuáles son tus pasiones?',
            '¿Cómo empezaste en tecnología?',
            '¿Dónde te ves en 5 años?',
          ],
        },
        {
          id: 'professional',
          name: 'Experiencia y Rol',
          icon: BriefcaseIcon,
          questions: [
            '¿Puedo ver tu CV?',
            '¿Cuál es tu experiencia laboral?',
            '¿Cómo encajas en un puesto de Full-Stack AI Engineer?',
            '¿Qué haces actualmente en Tenaris TAMSA?',
            '¿Por qué debería contratarte?',
          ],
        },
        {
          id: 'projects',
          name: 'Proyectos',
          icon: CodeIcon,
          questions: ['¿De qué proyectos te sientes más orgulloso?'],
        },
        {
          id: 'skills',
          name: 'Habilidades',
          icon: GraduationCapIcon,
          questions: [
            '¿Cuáles son tus habilidades?',
            '¿Cómo fue tu experiencia en la Universidad de Oriente?',
          ],
        },
        {
          id: 'fun',
          name: 'Diversión',
          icon: PartyPopper,
          questions: [
            '¿Cuáles son tus pasatiempos además de programar?',
            '¿Qué es lo más loco que has hecho?',
            '¿Linux o Windows?',
          ],
        },
        {
          id: 'contact',
          name: 'Contacto',
          icon: MailIcon,
          questions: [
            '¿Cómo puedo contactarte?',
            '¿Dónde estás ubicado?',
          ],
        },
      ]
    : [
        {
          id: 'me',
          name: 'Me',
          icon: UserSearch,
          questions: [
            'Who are you?',
            'What are your passions?',
            'How did you get started in tech?',
            'Where do you see yourself in 5 years?',
          ],
        },
        {
          id: 'professional',
          name: 'Experience & Fit',
          icon: BriefcaseIcon,
          questions: [
            'Can I see your resume?',
            'What is your work experience?',
            'How well do you fit a Full-Stack AI Engineer role?',
            'What are you working on at Tenaris TAMSA?',
            'Why should I hire you?',
          ],
        },
        {
          id: 'projects',
          name: 'Projects',
          icon: CodeIcon,
          questions: ['What projects are you most proud of?'],
        },
        {
          id: 'skills',
          name: 'Skills',
          icon: GraduationCapIcon,
          questions: [
            'What are your skills?',
            'How was your experience at Universidad de Oriente?',
          ],
        },
        {
          id: 'fun',
          name: 'Fun',
          icon: PartyPopper,
          questions: [
            'What are your hobbies besides coding?',
            "What's the craziest thing you've ever done?",
            'Linux or Windows?',
            'What are you certain about that 90% get wrong?',
          ],
        },
        {
          id: 'contact',
          name: 'Contact & Future',
          icon: MailIcon,
          questions: [
            'How can I reach you?',
            "What kind of project would make you say 'yes' immediately?",
            'Where are you located?',
          ],
        },
      ];

  const handleQuestionClick = (questionKey: keyof (typeof questionsByLang)['en']) => {
    if (submitQuery) {
      submitQuery(questionsByLang[language][questionKey]);
    }
  };

  const handleDrawerQuestionClick = (question: string) => {
    if (submitQuery) {
      submitQuery(question);
    }
    setOpen(false);
  };

  return (
    <Drawer.Root open={open} onOpenChange={setOpen}>
      <div className="w-full">
        <div className={isVisible ? 'mb-2 flex justify-center' : 'mb-0 flex justify-center'}>
          <button
            onClick={() => setIsVisible(!isVisible)}
            className="flex cursor-pointer items-center gap-1 px-3 py-1 text-xs text-gray-500 transition-colors hover:text-gray-700 dark:text-neutral-400 dark:hover:text-neutral-200"
          >
            {isVisible ? (
              <>
                <ChevronDown size={14} />
                {isEs ? 'Ocultar preguntas rápidas' : 'Hide quick questions'}
              </>
            ) : (
              <>
                <ChevronUp size={14} />
                {isEs ? 'Mostrar preguntas rápidas' : 'Show quick questions'}
              </>
            )}
          </button>
        </div>

        {isVisible && (
          <div className="w-full">
            <div
              className="flex w-full flex-wrap gap-1 md:gap-3"
              style={{ justifyContent: 'safe center' }}
            >
              {questionConfig.map(({ key, labelEn, labelEs, color, icon: Icon }) => (
                <Button
                  key={key}
                  onClick={() => handleQuestionClick(key)}
                  variant="outline"
                  className="border-border hover:bg-border/30 h-auto min-w-[100px] flex-shrink-0 cursor-pointer rounded-xl border bg-white/80 px-4 py-3 shadow-none backdrop-blur-sm transition-none active:scale-95 dark:border-neutral-800 dark:bg-neutral-900/80 dark:hover:bg-neutral-800"
                >
                  <div className="flex items-center gap-3 text-gray-700 dark:text-neutral-200">
                    <Icon size={18} strokeWidth={2} color={color} />
                    <span className="text-sm font-medium">
                      {isEs ? labelEs : labelEn}
                    </span>
                  </div>
                </Button>
              ))}

              <TooltipProvider>
                <Tooltip delayDuration={0}>
                  <TooltipTrigger asChild>
                    <Drawer.Trigger className="group relative flex flex-shrink-0 items-center justify-center">
                      <motion.div
                        className="hover:bg-border/30 flex h-auto cursor-pointer items-center space-x-1 rounded-xl border border-neutral-200 bg-white/80 px-4 py-3 text-sm backdrop-blur-sm transition-all duration-200 dark:border-neutral-800 dark:bg-neutral-900"
                        whileHover={{ scale: 1 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="flex items-center gap-3 text-gray-700 dark:text-neutral-200">
                          <CircleEllipsis className="h-[20px] w-[18px]" strokeWidth={2} />
                        </div>
                      </motion.div>
                    </Drawer.Trigger>
                  </TooltipTrigger>
                  <TooltipContent>
                    <AnimatedChevron />
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>
        )}
      </div>

      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-100 bg-black/60 backdrop-blur-xs" />
        <Drawer.Content className="fixed right-0 bottom-0 left-0 z-100 mt-24 flex h-[80%] flex-col rounded-t-[10px] bg-gray-100 outline-none lg:h-[60%] dark:bg-neutral-950">
          <div className="flex-1 overflow-y-auto rounded-t-[10px] bg-white p-4 dark:bg-neutral-900">
            <div className="mx-auto max-w-md space-y-4">
              <div
                aria-hidden
                className="mx-auto mb-8 h-1.5 w-12 flex-shrink-0 rounded-full bg-gray-300 dark:bg-neutral-700"
              />
              <div className="mx-auto w-full max-w-md">
                <div className="space-y-8 pb-16">
                  {questionsByCategory.map((category) => (
                    <CategorySection
                      key={category.id}
                      name={category.name}
                      Icon={category.icon}
                      questions={category.questions}
                      onQuestionClick={handleDrawerQuestionClick}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

interface CategorySectionProps {
  name: string;
  Icon: React.ElementType;
  questions: string[];
  onQuestionClick: (question: string) => void;
}

function CategorySection({
  name,
  Icon,
  questions,
  onQuestionClick,
}: CategorySectionProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2.5 px-1">
        <Icon className="h-5 w-5" />
        <Drawer.Title className="text-[22px] font-medium text-gray-900 dark:text-neutral-100">
          {name}
        </Drawer.Title>
      </div>

      <Separator className="my-4" />

      <div className="space-y-3">
        {questions.map((question, index) => (
          <QuestionItem
            key={index}
            question={question}
            onClick={() => onQuestionClick(question)}
            isSpecial={specialQuestionsSet.has(question)}
          />
        ))}
      </div>
    </div>
  );
}

interface QuestionItemProps {
  question: string;
  onClick: () => void;
  isSpecial: boolean;
}

function QuestionItem({ question, onClick, isSpecial }: QuestionItemProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      className={cn(
        'flex w-full cursor-pointer items-center justify-between rounded-[10px]',
        'text-md px-6 py-4 text-left font-normal',
        'transition-all',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
        isSpecial
          ? 'bg-black text-white hover:bg-neutral-900 dark:border dark:border-neutral-700 dark:bg-neutral-800 dark:hover:bg-neutral-700'
          : 'bg-[#F7F8F9] text-neutral-900 hover:bg-[#F0F0F2] dark:bg-neutral-800/60 dark:text-neutral-100 dark:hover:bg-neutral-800'
      )}
      onClick={onClick}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-center">
        {isSpecial && <Sparkles className="mr-2 h-4 w-4 text-white" />}
        <span className={isSpecial ? 'font-medium text-white' : ''}>
          {question}
        </span>
      </div>
      <motion.div
        animate={{ x: isHovered ? 4 : 0 }}
        transition={{
          type: 'spring',
          stiffness: 400,
          damping: 25,
        }}
      >
        <ChevronRight
          className={cn(
            'h-5 w-5 shrink-0',
            isSpecial ? 'text-white' : 'text-primary'
          )}
        />
      </motion.div>
    </motion.button>
  );
}
