'use client';

import { motion } from 'framer-motion';
import { Briefcase, Code, Award, Mail, MessageSquare, Sparkles } from 'lucide-react';
import React from 'react';
import { useLanguage } from '../language-provider';

interface ChatLandingProps {
  submitQuery: (query: string) => void;
}

const ChatLanding: React.FC<ChatLandingProps> = ({ submitQuery }) => {
  const { language } = useLanguage();
  const isEs = language === 'es';

  const suggestedQuestions = isEs
    ? [
        {
          icon: <MessageSquare className="h-4 w-4" />,
          text: '¿Quién eres?',
        },
        {
          icon: <Code className="h-4 w-4" />,
          text: '¿En qué proyectos has trabajado?',
        },
        {
          icon: <Briefcase className="h-4 w-4" />,
          text: '¿Cuál es tu experiencia laboral?',
        },
        {
          icon: <Award className="h-4 w-4" />,
          text: '¿Cuáles son tus habilidades?',
        },
        {
          icon: <Sparkles className="h-4 w-4" />,
          text: '¿Cómo encajas en un puesto de Full-Stack AI Engineer?',
        },
        {
          icon: <Mail className="h-4 w-4" />,
          text: '¿Cómo puedo contactarte?',
        },
      ]
    : [
        {
          icon: <MessageSquare className="h-4 w-4" />,
          text: 'Who are you?',
        },
        {
          icon: <Code className="h-4 w-4" />,
          text: 'What projects have you worked on?',
        },
        {
          icon: <Briefcase className="h-4 w-4" />,
          text: 'What is your work experience?',
        },
        {
          icon: <Award className="h-4 w-4" />,
          text: 'What are your skills?',
        },
        {
          icon: <Sparkles className="h-4 w-4" />,
          text: 'How well do you fit a Full-Stack AI Engineer role?',
        },
        {
          icon: <Mail className="h-4 w-4" />,
          text: 'How can I contact you?',
        },
      ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  };

  return (
    <motion.div
      className="flex w-full flex-col items-center px-4 py-6"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <motion.div className="mb-8 text-center" variants={itemVariants}>
        <h2 className="mb-3 text-2xl font-semibold">
          {isEs ? 'Soy el gemelo digital de Haziel' : "I'm Haziel's digital twin"}
        </h2>
        <p className="text-muted-foreground mx-auto max-w-md">
          {isEs
            ? 'El primer portafolio que se adapta a lo que buscas.'
            : 'The first portfolio that adapts to what you need.'}
        </p>
      </motion.div>

      <motion.div
        className="w-full max-w-md space-y-3"
        variants={containerVariants}
      >
        {suggestedQuestions.map((question, index) => (
          <motion.button
            key={index}
            className="bg-accent hover:bg-accent/80 flex w-full cursor-pointer items-center rounded-lg px-4 py-3 transition-colors"
            onClick={() => submitQuery(question.text)}
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="bg-background mr-3 rounded-full p-2">
              {question.icon}
            </span>
            <span className="text-left text-sm sm:text-base">{question.text}</span>
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default ChatLanding;
