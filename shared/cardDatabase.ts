import { GameCard, UnitCard, BonusCard } from './cardGame';

export const UNIT_CARDS: UnitCard[] = [
  {
    id: 'tapio',
    name: 'Тапио',
    type: 'unit',
    rarity: 'common',
    supplyCost: 3,
    attack: 4,
    defense: 2,
    health: 6,
    buildingDamage: 3,
    description: 'Тапио — древний дух леса из финской мифологии, хранитель чащ и повелитель диких зверей. Его сила — в единении с природой, что делает его надёжным воином, способным как атаковать врага, так и защищать союзников. Сбалансированные характеристики делают Тапио универсальным бойцом на поле боя.',
    imageColor: '#5A8C6B'
  },
  {
    id: 'leshy',
    name: 'Леший',
    type: 'unit',
    rarity: 'epic',
    supplyCost: 4,
    attack: 2,
    defense: 5,
    health: 7,
    buildingDamage: 1,
    description: 'Леший — мрачный страж тёмного леса, чья сила заключается в несокрушимой защите. Покрытый мхом и корой, он встаёт стеной между врагом и вашей башней. Способность "Провокация" заставляет противника атаковать только его, делая Лешего идеальным защитником для критических моментов боя.',
    imageColor: '#3D5A3D',
    ability: {
      name: 'Провокация',
      description: 'Пока эта карта не будет уничтожена, враг может атаковать только ее',
      effect: 'taunt'
    }
  },
  {
    id: 'nueit',
    name: 'Нуэйт',
    type: 'unit',
    rarity: 'common',
    supplyCost: 2,
    attack: 2,
    defense: 2,
    health: 3,
    buildingDamage: 2,
    description: 'Нуэйт — призрачный лучник из скандинавских сказаний, мастер дальнего боя. Его стрелы летят бесшумно сквозь туман, не давая врагу шанса на ответный удар. Способность "Дистанция" делает Нуэйта безопасным атакующим, который может постепенно ослаблять вражеские силы без риска для себя.',
    imageColor: '#7A9EA9',
    ability: {
      name: 'Дистанция',
      description: 'Карта не получает ответного урона при атаке',
      effect: 'ranged'
    }
  },
  {
    id: 'volkhv',
    name: 'Волхв',
    type: 'unit',
    rarity: 'rare',
    supplyCost: 4,
    attack: 3,
    defense: 2,
    health: 4,
    buildingDamage: 5,
    description: 'Волхв — славянский жрец и воин, владеющий древней магией и боевым искусством. Его магия позволяет ему немедленно вступать в бой. Способность "Рывок" даёт возможность атаковать в тот же ход, что делает Волхва опасным для вражеских башен, особенно благодаря его высокому урону по постройкам.',
    imageColor: '#8B7355',
    ability: {
      name: 'Рывок',
      description: 'Может атаковать в тот же ход, что появился на поле',
      effect: 'rush'
    }
  },
  {
    id: 'dana',
    name: 'Дана',
    type: 'unit',
    rarity: 'covert',
    supplyCost: 6,
    attack: 5,
    defense: 3,
    health: 5,
    buildingDamage: 3,
    description: 'Дана — легендарная богиня-воительница кельтской мифологии, повелительница магии и войны. Её божественная сила позволяет ей мгновенно появляться на поле боя и наносить удары без ответной реакции. Комбинация способностей "Рывок" и "Дистанция" делает Дану одной из самых опасных карт в игре.',
    imageColor: '#8B4789',
    ability: {
      name: 'Рывок+Дистанция',
      description: 'Может атаковать в тот же ход и не получает ответного урона',
      effect: 'rush_ranged'
    }
  },
  {
    id: 'blacksmith',
    name: 'Кузнец',
    type: 'unit',
    rarity: 'common',
    supplyCost: 5,
    attack: 2,
    defense: 6,
    health: 8,
    buildingDamage: 1,
    description: 'Кузнец — могучий мастер, выковавший себе непробиваемую броню в священных горнах. Его массивный щит и стальная воля делают его непреодолимым барьером. Способность "Провокация" вынуждает врагов атаковать его первым, а высокая защита позволяет долго держать оборону, защищая более слабых союзников.',
    imageColor: '#6C5F5F',
    ability: {
      name: 'Провокация',
      description: 'Пока эта карта не будет уничтожена, враг может атаковать только ее',
      effect: 'taunt'
    }
  },
  {
    id: 'elf_archer',
    name: 'Альв-лучник',
    type: 'unit',
    rarity: 'common',
    supplyCost: 3,
    attack: 3,
    defense: 1,
    health: 4,
    buildingDamage: 3,
    description: 'Альв-лучник — проворный эльф из скандинавских легенд, непревзойдённый мастер стрельбы из лука. Его стрелы находят цель с безупречной точностью, а способность "Дистанция" позволяет избегать ответного урона. Хотя Альв хрупок, его способность безопасно атаковать делает его ценным бойцом.',
    imageColor: '#C4A7E7',
    ability: {
      name: 'Дистанция',
      description: 'Карта не получает ответного урона при атаке',
      effect: 'ranged'
    }
  },
  {
    id: 'elf_healer',
    name: 'Альв-лекарь',
    type: 'unit',
    rarity: 'rare',
    supplyCost: 4,
    attack: 2,
    defense: 3,
    health: 5,
    buildingDamage: 1,
    description: 'Альв-лекарь — мудрый целитель, владеющий древней магией света и исцеления. Он может использовать свой ход как для атаки, так и для восстановления здоровья союзной карты. Способность "Лекарь" делает его незаменимым для поддержания сил вашей армии в долгих сражениях.',
    imageColor: '#98D8C8',
    ability: {
      name: 'Лекарь',
      description: 'Может использовать свой ход для восстановления здоровья своей карте',
      effect: 'healer'
    }
  }
];

export const BONUS_CARDS: BonusCard[] = [
  {
    id: 'worldly_potion',
    name: 'Мирское зелье',
    type: 'bonus',
    rarity: 'common',
    supplyCost: 2,
    bonusType: 'health',
    bonusAmount: 4,
    targetType: 'single',
    description: 'Зелье, сваренное из трав священных рощ, обладает целебной силой природы. Его живительная магия мгновенно восстанавливает раны, возвращая воину силы для продолжения битвы. Используйте его, чтобы спасти ценного союзника от гибели или продлить жизнь важной карте на поле.',
    imageColor: '#6B8E6B'
  },
  {
    id: 'potion_mist',
    name: 'Туман Мирского Зелья',
    type: 'bonus',
    rarity: 'rare',
    supplyCost: 5,
    bonusType: 'health',
    bonusAmount: 2,
    targetType: 'all',
    description: 'Когда зелье разливается в воздухе, оно превращается в целебный туман, окутывающий всё поле боя. Каждый ваш воин чувствует прилив сил, раны затягиваются, усталость уходит. Массовое исцеление может переломить ход сражения, восстановив всю вашу армию одновременно.',
    imageColor: '#98D8C8'
  },
  {
    id: 'living_vines',
    name: 'Живые лозы',
    type: 'bonus',
    rarity: 'common',
    supplyCost: 4,
    bonusType: 'tower_health',
    bonusAmount: 3,
    targetType: 'single',
    description: 'Древние лозы, наделённые магией друидов, оплетают башню, залечивая трещины в камне и укрепляя стены. Это природное заклинание особенно ценно для защиты ключевых укреплений, позволяя вашим башням выдержать ещё несколько ударов врага.',
    imageColor: '#5A8C6B'
  },
  {
    id: 'light_essence',
    name: 'Эссенция Света',
    type: 'bonus',
    rarity: 'epic',
    supplyCost: 3,
    bonusType: 'attack',
    bonusAmount: 3,
    targetType: 'single',
    description: 'Чистая концентрация божественной силы, заключённая в сияющем кристалле. Когда Эссенция Света касается оружия воина, его клинок начинает пылать священным пламенем, значительно усиливая разрушительную мощь. Превратите обычного бойца в грозную силу на поле боя.',
    imageColor: '#FFD93D'
  }
];

export const ALL_CARDS: GameCard[] = [...UNIT_CARDS, ...BONUS_CARDS];

export function getDefaultDeck(): GameCard[] {
  const deck: GameCard[] = [];
  
  const cardCounts: { [key: string]: number } = {
    'elf_archer': 2,
    'worldly_potion': 2,
    'blacksmith': 2,
    'living_vines': 2,
    'volkhv': 2,
    'nueit': 2,
    'elf_healer': 2,
    'potion_mist': 2
  };
  
  for (const [cardId, count] of Object.entries(cardCounts)) {
    const card = ALL_CARDS.find(c => c.id === cardId);
    if (card) {
      for (let i = 0; i < count; i++) {
        deck.push(card);
      }
    }
  }
  
  return deck;
}
