# Застосунок фінансової грамотності

## � Скріншоти

<div align="center">
  <img src="screenshots/photo_3_2026-01-04_20-15-19.jpg" width="250" alt="Перемикач теми">
  <img src="screenshots/photo_1_2026-01-04_20-15-19.jpg" width="250" alt="Темна тема">
  <img src="screenshots/photo_2_2026-01-04_20-15-19.jpg" width="250" alt="Темна тема в начанні і прогрес бар">
</div>

## �📋 Опис проекту

Цей проект демонструє реалізацію **Context API** та **Redux** для управління станом у React Native застосунку. Застосунок включає систему навчання з уроками та тестами, трекінг прогресу користувача, систему досягнень та гнучкі налаштування інтерфейсу.

## 🎯 Реалізовані завдання

### Завдання 2: Context API
**Використання:** Управління користувацькими налаштуваннями
- ✅ **Валюта** - вибір валюти відображення (UAH, USD, EUR, GBP, PLN)
- ✅ **Тема** - перемикання між світлою, темною та автоматичною темою
- ✅ **Повідомлення** - увімкнення/вимкнення сповіщень

**Реалізація:**
```typescript
// src/contexts/UserContext.tsx
- UserProvider - провайдер контексту
- useUserSettings() - хук для доступу до налаштувань
- Збереження в AsyncStorage
```

### Завдання 3: Redux
**Використання:** Управління складним станом навчання та геміфікації

#### Learning Slice (Навчання)
- ✅ Відстеження завершених уроків
- ✅ Збереження результатів тестів
- ✅ Прогрес навчання
- ✅ Нарахування XP за виконання

#### Gamification Slice (Геміфікація)
- ✅ Система рівнів (1-10)
- ✅ Досвід (XP) та прогрес
- ✅ Щоденні серії (streak tracking)
- ✅ Досягнення (achievements)
- ✅ Автоматичне розблокування досягнень

**Реалізація:**
```typescript
// src/store/
- slices/ - Redux слайси
  - learningSlice.ts - управління навчанням
  - gamificationSlice.ts - геміфікація
- selectors/ - мемоізовані селектори
  - learning.ts - селектори навчання
  - gamification.ts - селектори геміфікації
- hooks.ts - типізовані хуки (useAppDispatch, useAppSelector)
- index.ts - конфігурація store
```

## 🎨 Функціональність

### 1. Динамічні теми
- **Світла тема** - для денного використання
- **Темна тема** - для вечірнього використання

Всі компоненти адаптуються до обраної теми:
- Фон, текст, картки
- Навігаційне меню
- Кнопки та елементи керування

### 2. Мультивалютність
Підтримка 5 валют з автоматичною конвертацією:
- 🇺🇦 UAH (Гривня)
- 🇺🇸 USD (Долар)
- 🇪🇺 EUR (Євро)
- 🇬🇧 GBP (Фунт)
- 🇵🇱 PLN (Злотий)

**Особливості:**
- Реальні курси валют (API exchangerate.host)
- Автоматична конвертація балансу та транзакцій
- Кешування курсів
- Відображення оригінальних сум

### 3. Система навчання
- **Уроки** - структурований контент з навігацією
- **Тести** - перевірка знань з оцінюванням
- **Прогрес** - відстеження завершених уроків
- **XP система** - нагороди за навчання

**Нарахування XP:**
- Завершення уроку: +50 XP
- Ідеальний тест (100%): +100 XP
- Добрий результат (75-99%): +75 XP
- Задовільно (60-74%): +50 XP
- Спроба (< 60%): +10 XP

### 4. Геміфікація
**Рівні:** 1-10 з прогресивними порогами
- Рівень 1: 0 XP
- Рівень 5: 1000 XP
- Рівень 10: 11000 XP

**Досягнення:**
- 🎓 Перший урок
- 📚 П'ять уроків
- 🏆 Всі уроки
- 🔥 Серії: 3, 7, 30 днів
- ⭐ Рівні: 5, 10
- 💯 Ідеальний тест

**Streak система:**
- Автоматичне відстеження щоденної активності
- Поточна та найдовша серія
- Мотивація до регулярного навчання

### 5. Динамічний прогрес-бар
Колір змінюється залежно від прогресу до наступного рівня:
- 🔴 0-25% - Червоний
- 🟠 25-50% - Помаранчевий
- 🟡 50-75% - Жовтий
- 🟢 75-100% - Зелений

## 🏗️ Архітектура

### Структура проекту
```
src/
├── components/
│   ├── features/       # Функціональні компоненти
│   │   ├── CategoryIcon.tsx
│   │   ├── CurrencySelector.tsx
│   │   ├── ProgressBar.tsx
│   │   └── TransactionItem.tsx
│   └── ui/            # UI компоненти
│       ├── AppButton.tsx
│       ├── AppCard.tsx
│       ├── AppInput.tsx
│       └── AppText.tsx
├── constants/         # Константи та конфігурація
│   ├── categories.ts
│   ├── currencies.ts
│   ├── lessons.ts
│   └── theme.ts
├── contexts/          # Context API
│   ├── UserContext.tsx
│   └── index.ts
├── hooks/             # Custom хуки
│   ├── useCurrencyConverter.ts
│   └── useExchangeRates.ts
├── navigation/        # Навігація
│   ├── BottomTabNavigator.tsx
│   └── RootNavigator.tsx
├── screens/           # Екрани
│   ├── HomeScreen.tsx
│   ├── LearnScreen.tsx
│   ├── LessonScreen.tsx
│   ├── ProfileScreen.tsx
│   └── QuizScreen.tsx
├── store/             # Redux
│   ├── slices/
│   │   ├── learningSlice.ts
│   │   └── gamificationSlice.ts
│   ├── selectors/
│   │   ├── learning.ts
│   │   └── gamification.ts
│   ├── hooks.ts
│   └── index.ts
└── types/             # TypeScript типи
    ├── api.ts
    ├── index.ts
    └── theme.ts
```

### Потік даних

**Context API (Налаштування):**
```
UserProvider
    ↓
useUserSettings()
    ↓
Компоненти (HomeScreen, ProfileScreen, BottomTabNavigator)
    ↓
AsyncStorage (персистентність)
```

**Redux (Навчання & Геміфікація):**
```
Компоненти
    ↓
dispatch(action)
    ↓
Async Thunks (fetchLearning, addXP, updateStreak)
    ↓
Reducers (оновлення стану)
    ↓
Selectors (мемоізація)
    ↓
useAppSelector() в компонентах
    ↓
AsyncStorage (персистентність)
```

## 🛠️ Технології

### Core
- **React Native** (~0.76.6) - фреймворк
- **TypeScript** (^5.3.3) - типізація
- **Expo** (~52.0.23) - інструменти розробки

### State Management
- **@reduxjs/toolkit** (^2.5.0) - Redux з TypeScript
- **react-redux** (^9.2.0) - React bindings
- **React Context API** - легкий стан

### UI & Navigation
- **react-native-paper** (^5.14.5) - Material Design 3
- **@react-navigation/native** (^7.0.14) - навігація
- **@react-navigation/bottom-tabs** (^7.2.2) - таби
- **@react-navigation/stack** (^7.2.1) - стек

### Storage & API
- **@react-native-async-storage/async-storage** (^2.1.0) - локальне збереження
- **axios** (^1.7.9) - HTTP клієнт

### Development
- **eslint** (^8.57.0) - лінтинг
- **prettier** (^3.4.2) - форматування

## 📱 Екрани

### HomeScreen
- Відображення балансу
- Останні транзакції
- Конвертація валют
- Підтримка кастомної валюти

### LearnScreen
- Список уроків
- Прогрес навчання
- Статус завершення
- Навігація до уроків

### LessonScreen
- Контент уроку з пагінацією
- Кнопка "Наступна сторінка"
- Автоматична навігація до тесту
- Нарахування XP за завершення

### QuizScreen
- Тестові питання
- Вибір відповідей
- Підрахунок балів
- Результати та XP

### ProfileScreen
- Інформація про рівень та XP
- Динамічний прогрес-бар
- Статистика серій
- Список досягнень
- Перемикач валюти
- Перемикач теми

## 🎓 Ключові концепції

### Context API
**Коли використовувати:**
- Прості користувацькі налаштування
- Дані, що рідко змінюються
- Легкий стан без складних трансформацій

**Переваги:**
- Простота реалізації
- Не потребує додаткових бібліотек
- Ідеально для налаштувань теми/мови

### Redux
**Коли використовувати:**
- Складний стан з багатьма зв'язками
- Необхідність відстеження історії змін
- Асинхронні операції з API/Storage
- Потреба в middleware (логування, персистентність)

**Переваги:**
- DevTools для дебагу
- Предсказувані зміни стану
- Мемоізовані селектори
- Легке тестування

### Комбінований підхід
У цьому проекті Context API та Redux працюють разом:
- **Context** - для UI налаштувань (тема, валюта)
- **Redux** - для бізнес-логіки (навчання, геміфікація)

Це забезпечує оптимальний баланс між простотою та потужністю.

## 🔄 Персистентність

Обидва стани зберігаються у AsyncStorage:
- **Context:** `@user_settings`
- **Redux Learning:** `@learning_progress`
- **Redux Gamification:** `@gamification_data`

Автоматичне завантаження при старті застосунку через `AppInitializer` компонент.

## 🎨 Теми

### Світла тема
```typescript
background: '#F5F5F5'
surface: '#FFFFFF'
primary: '#6200EE'
```

### Темна тема
```typescript
background: '#121212'
surface: '#1E1E1E'
primary: '#BB86FC'
```

Всі кольори динамічно застосовуються через `useTheme()` hook з react-native-paper.

## 📊 Селектори

**Learning:**
- `selectCompletedLessons` - список завершених уроків
- `selectLearningProgressPercentage` - відсоток прогресу
- `selectTotalLearningXP` - загальний XP з навчання
- `selectAverageQuizScore` - середній бал тестів

**Gamification:**
- `selectGamificationSummary` - повна інформація (рівень, XP, серії)
- `selectLevelProgress` - прогрес до наступного рівня (0-100%)
- `selectXPToNextLevel` - скільки XP потрібно
- `selectIsAchievementUnlocked` - чи розблоковано досягнення

## 🔐 Типізація

Повна типізація TypeScript:
- Redux state типи (`RootState`, `AppDispatch`)
- Navigation типи для параметрів екранів
- API типи для даних
- Типізовані хуки (`useAppSelector`, `useAppDispatch`)
- Theme типи для Material Design 3


