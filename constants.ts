
import { type Event } from './types';

export const MOCK_EVENTS: Event[] = [
  {
    id: 'event-1',
    title: 'Conferência React 2024',
    description: 'Junte-se às mentes mais brilhantes do ecossistema React para uma semana de aprendizado, networking e inovação. Esta conferência reúne desenvolvedores, designers e líderes de tecnologia para discutir o futuro do desenvolvimento web, desde componentes de servidor até padrões avançados de gerenciamento de estado.',
    image: 'https://picsum.photos/seed/reactconf/800/600',
    sessions: [
      { id: 'session-1a', date: new Date('2024-10-22T09:00:00'), capacity: 50 },
      { id: 'session-1b', date: new Date('2024-10-23T09:00:00'), capacity: 50 },
      { id: 'session-1c', date: new Date('2024-10-24T09:00:00'), capacity: 30 },
    ],
  },
  {
    id: 'event-2',
    title: 'Workshop Avançado de TypeScript',
    description: 'Um workshop aprofundado para desenvolvedores experientes que desejam dominar o TypeScript. Abordaremos tópicos avançados como tipos condicionais, tipos mapeados, decoradores e construção de APIs com segurança de tipo. Traga seu laptop para sessões práticas de codificação.',
    image: 'https://picsum.photos/seed/typescript/800/600',
    sessions: [
      { id: 'session-2a', date: new Date('2024-11-15T10:00:00'), capacity: 25 },
    ],
  },
  {
    id: 'event-3',
    title: 'Cúpula de Design UI/UX',
    description: 'Um evento de primeira linha para profissionais de design. Explore as últimas tendências em design de interface e experiência do usuário, com palestras de líderes do setor de grandes empresas de tecnologia. Os tópicos incluem sistemas de design, acessibilidade e design ético.',
    image: 'https://picsum.photos/seed/designsummit/800/600',
    sessions: [
      { id: 'session-3a', date: new Date('2024-12-05T09:30:00'), capacity: 100 },
      { id: 'session-3b', date: new Date('2024-12-06T09:30:00'), capacity: 100 },
    ],
  },
];
