'use client';

import { Card, Carousel } from '@/components/projects/apple-cards-carousel';
import { data } from '@/components/projects/Data';
import { useState } from 'react';
import { useLanguage } from '../language-provider';

type FilterId = 'all' | 'ai' | 'data' | 'tools' | 'systems';

const FILTER_OPTIONS: Array<{
  id: FilterId;
  labelEn: string;
  labelEs: string;
}> = [
  { id: 'all', labelEn: 'All', labelEs: 'Todos' },
  { id: 'ai', labelEn: 'AI', labelEs: 'IA' },
  { id: 'data', labelEn: 'Data', labelEs: 'Datos' },
  { id: 'tools', labelEn: 'Tools', labelEs: 'Herramientas' },
  { id: 'systems', labelEn: 'Systems', labelEs: 'Sistemas' },
];

export default function AllProjects() {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');
  const { language } = useLanguage();
  const isEs = language === 'es';

  const filteredData =
    activeFilter === 'all'
      ? data
      : data.filter((project) => project.tags?.includes(activeFilter));

  const cards = filteredData.map((card, index) => (
    <Card key={card.title} card={card} index={index} layout={true} />
  ));

  return (
    <div className="h-full w-full pt-8">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
        <h2 className="font-sans text-xl font-bold text-neutral-800 md:text-3xl dark:text-neutral-200">
          {isEs ? 'Mis Proyectos' : 'My Projects'}
        </h2>

        <div className="flex flex-wrap gap-1.5">
          {FILTER_OPTIONS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition ${
                  isActive
                    ? 'bg-black text-white dark:bg-white dark:text-black'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700'
                }`}
              >
                {isEs ? filter.labelEs : filter.labelEn}
              </button>
            );
          })}
        </div>
      </div>

      <Carousel key={activeFilter} items={cards} />
    </div>
  );
}
