# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

## Макет проекта

[Junior · Light Mode](https://www.figma.com/design/8LwC5T3jijvT7ZnE1gLZw8/Juniors-Bootcamp-UI-kit-Copy?node-id=40001233-9098)

- [Расчёт](https://www.figma.com/design/8LwC5T3jijvT7ZnE1gLZw8/Juniors-Bootcamp-UI-kit-Copy?node-id=40001233-9251)
- [Размер посылки — Примерные](https://www.figma.com/design/8LwC5T3jijvT7ZnE1gLZw8/Juniors-Bootcamp-UI-kit-Copy?node-id=40001333-1022)
- [Размер посылки — Точные](https://www.figma.com/design/8LwC5T3jijvT7ZnE1gLZw8/Juniors-Bootcamp-UI-kit-Copy?node-id=40001333-1150)
- [Шаг 1](https://www.figma.com/design/8LwC5T3jijvT7ZnE1gLZw8/Juniors-Bootcamp-UI-kit-Copy?node-id=40001233-9227)

## Запуск проекта

1. Установить зависимости — `npm install`.
2. Запустить проект — `npm run dev`.
3. Открыть адрес Local в браузере.

## Дерево

Mobile
Расчёт
├── Рассчитать доставку
│ ├── Город отправки
│ │ ├── Поле выбора города
│ │ └── Быстрый выбор городов
│ ├── Город назначения
│ │ ├── Поле выбора города
│ │ └── Быстрый выбор городов
│ ├── Размер посылки
│ └── Кнопка «Рассчитать»
├── Отследить посылку
│ ├── Номер заказа
│ └── Кнопка «Найти»
├── Баннер «Бесплатная доставка»
└── Нижняя навигация

Шаг 1 — Способ отправки
├── Заголовок «Способ отправки»
├── Шаг 1 из 7
├── Список способов доставки
│ ├── Экспресс-доставка до двери
│ │ ├── Иконка
│ │ ├── Стоимость — 780 ₽
│ │ └── Срок — 1 рабочий день
│ └── Обычная доставка
│ ├── Иконка
│ ├── Стоимость — 325 ₽
│ └── Срок — 5 рабочих дней
└── Баннер «1+1=3»

Куда
├── Кнопка закрытия
└── Список городов
├── Москва
├── Санкт-Петербург
├── Новосибирск
├── Томск
└── …

Размер посылки
├── Заголовок «Размер посылки»
├── Переключатель режима
│ ├── Примерные
│ └── Точные
├── Режим «Примерные»
│ └── Список размеров
│ ├── Конверт
│ │ ├── Изображение
│ │ ├── Название
│ │ └── Размер
│ ├── Короб XS
│ └── Короб S
└── Режим «Точные»
├── Длина
│ ├── Поле ввода
│ └── Единица измерения — см
├── Ширина
│ ├── Поле ввода
│ └── Единица измерения — см
├── Высота
│ ├── Поле ввода
│ └── Единица измерения — см
└── Вес
├── Поле ввода
└── Единица измерения — кг

Desktop
Главная
├── Шапка
│ ├── Логотип DELIVERY
│ ├── История
│ ├── Профиль
│ └── Выйти
├── Левая колонка
│ ├── Рассчитать доставку
│ │ ├── Город отправки
│ │ │ ├── Поле выбора города
│ │ │ └── Быстрый выбор городов
│ │ ├── Город назначения
│ │ │ ├── Поле выбора города
│ │ │ └── Быстрый выбор городов
│ │ ├── Размер посылки
│ │ └── Кнопка «Рассчитать»
│ └── Баннер «Бесплатная доставка»
└── Правая колонка
├── Иллюстрация доставки
└── Отследить посылку
├── Номер заказа
└── Кнопка «Найти»

Размер посылки
├── Переключатель режима
│ ├── Примерные
│ └── Точные
├── Режим «Примерные»
│ └── Список размеров
│ ├── Конверт
│ │ ├── Изображение
│ │ ├── Название
│ │ └── Размер
│ ├── Короб XS
│ ├── Короб S
│ ├── Короб M
│ ├── Короб L
│ └── Короб XL
└── Режим «Точные»
├── Длина
│ ├── Поле ввода
│ └── Единица измерения — см
├── Ширина
│ ├── Поле ввода
│ └── Единица измерения — см
├── Высота
│ ├── Поле ввода
│ └── Единица измерения — см
└── Вес
├── Поле ввода
└── Единица измерения — кг

Способ отправки
├── Шапка
├── Хлебные крошки «Тип доставки»
├── Заголовок «Способ отправки»
├── Индикатор «Шаг 1 из 7»
├── Список способов доставки
│ ├── Экспресс-доставка до двери
│ │ ├── Иконка
│ │ ├── Стоимость — 780 ₽
│ │ └── Срок — 1 рабочий день
│ └── Обычная доставка
│ ├── Иконка
│ ├── Стоимость — 325 ₽
│ └── Срок — 5 рабочих дней
└── Баннер «1+1=3»

## Общие компоненты Mobile и Desktop

DeliveryForm — форма расчёта доставки
├── Выбор города отправки
├── Выбор города назначения
├── Выбор размера посылки
└── Кнопка «Рассчитать»

CitySelector — выбор города
├── Поле выбора города
└── Быстрый выбор городов

ParcelSizeSelector — выбор размера посылки
├── Переключатель режима
│ ├── Примерные
│ └── Точные
├── Список готовых размеров
└── Поля точных размеров
├── Длина
├── Ширина
├── Высота
└── Вес

ShippingMethodList — список способов доставки
├── ShippingMethodCard — Экспресс-доставка
│ ├── Иконка
│ ├── Название
│ ├── Стоимость
│ └── Срок
└── ShippingMethodCard — Обычная доставка
├── Иконка
├── Название
├── Стоимость
└── Срок

PromoBanner — рекламный баннер
├── Заголовок
├── Подзаголовок
└── Иллюстрация

## Переходы между экранами

Расчёт → Выбор города → Расчёт

Расчёт → Выбор размера посылки → Расчёт

Расчёт → Способ отправки (Шаг 1 из 7)

## Сохранение данных при возврате

- Город отправки сохраняется.
- Город назначения сохраняется.
- Выбранный размер посылки сохраняется.
- При возврате со способа отправки к расчёту введённые данные сохраняются.

## Хранение состояния

- Форма расчёта хранит город отправки и город назначения.
- Экран выбора города получает текущий город и передаёт выбранный город обратно форме.
- При закрытии списка выбранный город сохраняется в форме.

- Форма расчёта хранит выбранный размер посылки.
- Компонент выбора размера передаёт выбранный размер форме.
- При закрытии выбора размера данные остаются в форме.

- Родительский компонент оформления хранит данные расчёта и выбранный способ отправки.
- Экран «Способ отправки» передаёт выбранный вариант родительскому компоненту.
- При возврате к расчёту выбранный способ сохраняется.

## Компоненты и состояние по экранам

- Расчёт — хранит города отправки и назначения, размер посылки.
- Выбор города — получает выбранный город и возвращает новый выбор.
- Выбор размера — получает текущий размер и возвращает новый выбор.
- Способ отправки — получает данные расчёта и передаёт выбранный способ родителю.
