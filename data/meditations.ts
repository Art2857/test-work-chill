export interface Meditation {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  category: string;
  locked: boolean;
  colors: [string, string];
  icon: string;
}

export const meditations: Meditation[] = [
  {
    id: '1',
    title: 'Утренний покой',
    subtitle: 'Начните день с ясного ума',
    duration: '5 мин',
    category: 'Начинающим',
    locked: false,
    colors: ['#667eea', '#764ba2'],
    icon: '🌅',
  },
  {
    id: '2',
    title: 'Глубокое дыхание',
    subtitle: 'Техника 4-7-8 для расслабления',
    duration: '10 мин',
    category: 'Дыхание',
    locked: false,
    colors: ['#f093fb', '#f5576c'],
    icon: '🌬️',
  },
  {
    id: '3',
    title: 'Сканирование тела',
    subtitle: 'Осознанность каждой клеточки',
    duration: '15 мин',
    category: 'Тело',
    locked: true,
    colors: ['#4facfe', '#00f2fe'],
    icon: '🧘',
  },
  {
    id: '4',
    title: 'Сон без тревог',
    subtitle: 'Засыпайте легко за минуты',
    duration: '20 мин',
    category: 'Сон',
    locked: true,
    colors: ['#43e97b', '#38f9d7'],
    icon: '🌙',
  },
  {
    id: '5',
    title: 'Режим фокуса',
    subtitle: 'Концентрация и продуктивность',
    duration: '10 мин',
    category: 'Фокус',
    locked: true,
    colors: ['#fa709a', '#fee140'],
    icon: '🎯',
  },
  {
    id: '6',
    title: 'Снятие тревоги',
    subtitle: 'Отпустите внутреннее напряжение',
    duration: '12 мин',
    category: 'Стресс',
    locked: true,
    colors: ['#a18cd1', '#fbc2eb'],
    icon: '🍃',
  },
  {
    id: '7',
    title: 'Благодарность',
    subtitle: 'Практика осознанной благодарности',
    duration: '8 мин',
    category: 'Осознанность',
    locked: true,
    colors: ['#ffecd2', '#fcb69f'],
    icon: '🙏',
  },
  {
    id: '8',
    title: 'Визуализация',
    subtitle: 'Путешествие к внутреннему свету',
    duration: '18 мин',
    category: 'Продвинутым',
    locked: true,
    colors: ['#a1c4fd', '#c2e9fb'],
    icon: '✨',
  },
];
