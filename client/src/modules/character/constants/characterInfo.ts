import type { CharacterInfo, CharacterModelId } from '@/modules/character/types/character';

/**
 * Local hero profiles shown immediately on model switch.
 * The API can refine them later; if the server is down, these still replace correctly.
 */
export const CHARACTER_INFO_BY_ID: Record<CharacterModelId, CharacterInfo> = {
  brunette: {
    name: 'Anna',
    profession: 'Писательница',
    city: 'Sydney',
    biography:
      'Анна пишет романы у океана и собирает истории случайных встреч. Переехала в Сидней за тишиной и длинными прогулками у воды.',
    speechText:
      "Hi! I'm Anna, a writer living in Sydney. I write novels by the ocean and collect stories from chance encounters.",
    habits: [
      'Утренний кофе до рассвета',
      'Заметки в бумажном блокноте',
      'Вечерняя прогулка по набережной',
    ],
    hobbies: ['Литература', 'Фотография', 'Плавание'],
    interests: ['Современная проза', 'Психология персонажей', 'Путешествия вдоль побережья'],
    emotions: [
      { id: 'neutral', label: 'Спокойствие' },
      { id: 'happy', label: 'Радость' },
      { id: 'sad', label: 'Грусть' },
      { id: 'angry', label: 'Злость' },
      { id: 'fear', label: 'Страх' },
      { id: 'love', label: 'Нежность' },
    ],
    gestures: [
      { id: 'handup', label: 'Помахать' },
      { id: 'shrug', label: 'Пожать плечами' },
      { id: 'namaste', label: 'Намасте' },
      { id: 'ok', label: 'Ок' },
    ],
  },
  avatarSdk: {
    name: 'Marcus',
    profession: 'Инженер',
    city: 'Melbourne',
    biography:
      'Маркус проектирует устойчивые городские системы и любит разбирать сложные задачи до простых деталей. Живёт в Мельбурне между офисом и мастерской.',
    speechText:
      "Hello! I'm Marcus, an engineer from Melbourne. I design sustainable city systems and love breaking hard problems into simple pieces.",
    habits: ['План дня с вечера', 'Ремонт мелочей своими руками', 'Велосипед вместо машины'],
    hobbies: ['Велоспорт', 'Электроника', 'Настольные стратегии'],
    interests: ['Умные города', 'Возобновляемая энергия', '3D-моделирование'],
    emotions: [
      { id: 'neutral', label: 'Спокойствие' },
      { id: 'happy', label: 'Радость' },
      { id: 'angry', label: 'Злость' },
      { id: 'sad', label: 'Грусть' },
      { id: 'disgust', label: 'Отвращение' },
      { id: 'fear', label: 'Страх' },
    ],
    gestures: [
      { id: 'thumbup', label: 'Класс' },
      { id: 'thumbdown', label: 'Некласс' },
      { id: 'index', label: 'Указать' },
      { id: 'ok', label: 'Ок' },
      { id: 'side', label: 'В сторону' },
    ],
  },
  vroid: {
    name: 'Yuki',
    profession: 'Иллюстратор',
    city: 'Tokyo',
    biography:
      'Юки рисует персонажей для игр и манги, вдохновляясь ночным Токио и старыми районами. Часто работает под музыку до поздней ночи.',
    speechText:
      "Hi there! I'm Yuki, an illustrator in Tokyo. I draw characters for games and manga, inspired by the night city and old neighborhoods.",
    habits: ['Скетч в метро', 'Коллекция цветных маркеров', 'Ночные сессии за планшетом'],
    hobbies: ['Аниме', 'Уличный скетчинг', 'Косплей'],
    interests: ['Дизайн персонажей', 'Цветовые палитры', 'Независимые игры'],
    emotions: [
      { id: 'neutral', label: 'Спокойствие' },
      { id: 'happy', label: 'Радость' },
      { id: 'love', label: 'Нежность' },
      { id: 'sad', label: 'Грусть' },
      { id: 'fear', label: 'Страх' },
      { id: 'sleep', label: 'Сон' },
    ],
    gestures: [
      { id: 'handup', label: 'Помахать' },
      { id: 'namaste', label: 'Намасте' },
      { id: 'ok', label: 'Ок' },
      { id: 'thumbup', label: 'Класс' },
      { id: 'side', label: 'В сторону' },
    ],
  },
  mpfb: {
    name: 'Elena',
    profession: 'Преподаватель',
    city: 'Berlin',
    biography:
      'Елена преподаёт гуманитарные дисциплины и помогает студентам находить свой голос. В Берлине ценит музеи, дворы и спокойные утренние рынки.',
    speechText:
      "Hello! I'm Elena, a teacher in Berlin. I teach the humanities and help students find their own voice.",
    habits: ['Чтение перед сном', 'Завтрак без телефона', 'Воскресные прогулки по районам'],
    hobbies: ['Музеи', 'Садоводство на балконе', 'Хор'],
    interests: ['Образование', 'История искусства', 'Городская культура'],
    emotions: [
      { id: 'neutral', label: 'Спокойствие' },
      { id: 'happy', label: 'Радость' },
      { id: 'sad', label: 'Грусть' },
      { id: 'love', label: 'Нежность' },
      { id: 'angry', label: 'Злость' },
      { id: 'fear', label: 'Страх' },
    ],
    gestures: [
      { id: 'namaste', label: 'Намасте' },
      { id: 'handup', label: 'Помахать' },
      { id: 'shrug', label: 'Пожать плечами' },
      { id: 'index', label: 'Указать' },
    ],
  },
};

export function getCharacterInfoById(modelId: CharacterModelId): CharacterInfo {
  return CHARACTER_INFO_BY_ID[modelId];
}
