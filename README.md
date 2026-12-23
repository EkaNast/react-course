# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules.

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

### Корневой компонент

```text
DeliveryPage — корневой компонент
├── form — данные расчёта
├── currentStep — текущий экран
├── selectedMethodId — выбранный способ отправки
├── DeliveryForm — форма расчёта
├── CityPicker — выбор города
├── ParcelSizeSelector — выбор размера
└── ShippingMethodList — способы отправки
```

```text
Mobile
Расчёт
├── Рассчитать доставку
│   ├── Город отправки
│   │   ├── Поле выбора города
│   │   └── Быстрый выбор городов
│   ├── Город назначения
│   │   ├── Поле выбора города
│   │   └── Быстрый выбор городов
│   ├── Размер посылки
│   └── Кнопка «Рассчитать»
├── Отследить посылку
│   ├── Номер заказа
│   └── Кнопка «Найти»
├── Баннер «Бесплатная доставка»
└── Нижняя навигация

Шаг 1 — Способ отправки
├── Заголовок «Способ отправки»
├── Кнопка «Назад» — ChevronLeft
├── Шаг 1 из 7
├── Список способов доставки
│   ├── Экспресс-доставка до двери
│   │   ├── Иконка Plane
│   │   ├── Название
│   │   ├── Стоимость — 780 ₽
│   │   ├── Срок — 1 рабочий день
│   │   └── Стрелка ChevronRight
│   └── Обычная доставка
│       ├── Иконка BusFront
│       ├── Название
│       ├── Стоимость — 325 ₽
│       ├── Срок — 5 рабочих дней
│       └── Стрелка ChevronRight
└── Баннер «1+1=3»

Куда
├── Кнопка закрытия
├── Заголовок «Куда»
└── Список городов
    ├── Москва
    ├── Санкт-Петербург
    ├── Новосибирск
    ├── Томск
    ├── Новокузнецк
    ├── Красноярск
    ├── Екатеринбург
    └── Хабаровск

Размер посылки
├── Заголовок «Размер посылки»
├── Переключатель режима
│   ├── Примерные
│   └── Точные
├── Режим «Примерные»
│   └── Список размеров
│       ├── Конверт
│       │   ├── Изображение
│       │   ├── Название
│       │   └── Размер
│       ├── Короб XS
│       ├── Короб S
│       ├── Короб M
│       ├── Короб L
│       └── Короб XL
└── Режим «Точные»
    ├── Длина
    │   ├── Поле ввода
    │   └── Единица измерения — см
    ├── Ширина
    │   ├── Поле ввода
    │   └── Единица измерения — см
    ├── Высота
    │   ├── Поле ввода
    │   └── Единица измерения — см
    └── Вес
        ├── Поле ввода
        └── Единица измерения — кг
```

```text
Desktop
Главная
├── Шапка
│   ├── Логотип DELIVERY
│   ├── История
│   ├── Профиль
│   └── Выйти
├── Левая колонка
│   ├── Рассчитать доставку
│   │   ├── Город отправки
│   │   │   ├── Поле выбора города
│   │   │   └── Быстрый выбор городов
│   │   ├── Город назначения
│   │   │   ├── Поле выбора города
│   │   │   └── Быстрый выбор городов
│   │   ├── Размер посылки
│   │   └── Кнопка «Рассчитать»
│   └── Баннер «Бесплатная доставка»
└── Правая колонка
    ├── Иллюстрация доставки
    └── Отследить посылку
        ├── Номер заказа
        └── Кнопка «Найти»

Размер посылки
├── Переключатель режима
│   ├── Примерные
│   └── Точные
├── Режим «Примерные»
│   └── Список размеров
│       ├── Конверт
│       │   ├── Изображение
│       │   ├── Название
│       │   └── Размер
│       ├── Короб XS
│       ├── Короб S
│       ├── Короб M
│       ├── Короб L
│       └── Короб XL
└── Режим «Точные»
    ├── Длина
    │   ├── Поле ввода
    │   └── Единица измерения — см
    ├── Ширина
    │   ├── Поле ввода
    │   └── Единица измерения — см
    ├── Высота
    │   ├── Поле ввода
    │   └── Единица измерения — см
    └── Вес
        ├── Поле ввода
        └── Единица измерения — кг

Способ отправки
├── Шапка
├── Хлебные крошки
│   ├── Иконка House
│   └── Тип доставки
├── Заголовок «Способ отправки»
├── Индикатор «Шаг 1 из 7»
├── Список способов доставки
│   ├── Экспресс-доставка до двери
│   │   ├── Иконка Plane
│   │   ├── Название
│   │   ├── Стоимость — 780 ₽
│   │   ├── Срок — 1 рабочий день
│   │   └── Стрелка ChevronRight
│   └── Обычная доставка
│       ├── Иконка BusFront
│       ├── Название
│       ├── Стоимость — 325 ₽
│       ├── Срок — 5 рабочих дней
│       └── Стрелка ChevronRight
└── Баннер «1+1=3»
```

## Общие компоненты Mobile и Desktop

Владелец состояния — `DeliveryPage`. Он хранит города отправки
и назначения, размер посылки, номер заказа и выбранный способ
отправки. Дочерние компоненты получают данные через пропсы
и сообщают об изменениях через колбэки.

| Компонент            | Props                                                                                         | События                                               | Владелец состояния | Слой в Figma                               | Mobile/Desktop                          |
| -------------------- | --------------------------------------------------------------------------------------------- | ----------------------------------------------------- | ------------------ | ------------------------------------------ | --------------------------------------- |
| `DeliveryForm`       | `value: DeliveryFormValue`, `onChange`, `onSubmit`                                            | Изменение формы, нажатие «Рассчитать»                 | `DeliveryPage`     | Рассчитать доставку                        | Оба                                     |
| `CitySelector`       | `label`, `value: City \| null`, `quickCities: City[]`, `onSelect`                             | Выбор города                                          | `DeliveryPage`     | Город отправки / Город назначения          | Оба                                     |
| `CityPicker`         | `cities`, `currentCity`, `onSelect`, `onClose`                                                | Выбор города, закрытие                                | `DeliveryPage`     | Куда                                       | Mobile; Desktop — предполагаемый список |
| `ParcelSizeSelector` | `mode`, `selectedSizeId`, `exact`, `onModeChange`, `onSelectSize`, `onExactChange`, `onClose` | Смена режима, выбор размера, ввод габаритов, закрытие | `DeliveryPage`     | Размер посылки → Примерные / Точные        | Оба                                     |
| `TrackingForm`       | `value: string`, `onChange`, `onSubmit`                                                       | Ввод номера заказа, нажатие «Найти»                   | `DeliveryPage`     | Отследить посылку → Номер заказа / Найти   | Оба                                     |
| `ShippingMethodList` | `methods`, `selectedId`, `onSelect`                                                           | Выбор способа отправки                                | `DeliveryPage`     | Способ отправки → Список способов доставки | Оба                                     |
| `ShippingMethodCard` | `method`, `selected`, `onSelect`                                                              | Нажатие на карточку                                   | `DeliveryPage`     | Экспресс-доставка / Обычная доставка       | Оба                                     |
| `PromoBanner`        | `title`, `subtitle`, `image`                                                                  | Нет                                                   | Не требуется       | Бесплатная доставка / 1+1=3                | Оба                                     |

### ShippingMethodList и ShippingMethodCard

`ShippingMethodCard` — общий компонент карточки доставки.
Экспресс-доставка и обычная доставка используют
один компонент с разными данными.

Данные хранятся в массиве `SHIPPING_METHODS`.

```ts
import type { LucideIcon } from "lucide-react";

type ShippingMethod = {
  id: "express" | "regular";
  icon: LucideIcon;
  title: string;
  price: number;
  term: string;
};

type ShippingMethodListProps = {
  methods: ShippingMethod[];
  selectedId: ShippingMethod["id"] | null;
  onSelect: (id: ShippingMethod["id"]) => void;
};

type ShippingMethodCardProps = {
  method: ShippingMethod;
  selected: boolean;
  onSelect: (id: ShippingMethod["id"]) => void;
};
```

`DeliveryPage` хранит ID выбранного способа доставки.

`ShippingMethodList` отображает карточки из массива
с помощью `map`:

```tsx
function ShippingMethodList({
  methods,
  selectedId,
  onSelect,
}: ShippingMethodListProps) {
  return (
    <>
      {methods.map((method) => (
        <ShippingMethodCard
          key={method.id}
          method={method}
          selected={method.id === selectedId}
          onSelect={onSelect}
        />
      ))}
    </>
  );
}
```

В качестве `key` используется стабильный ID способа доставки.

### Быстрый выбор города

`CitySelector` получает `quickCities` от родителя.

- Отправка — Санкт-Петербург, Новосибирск, Томск.
- Назначение — Новосибирск, Томск, Москва.

При выборе города `DeliveryPage` обновляет нужное поле.
При закрытии без выбора старое значение сохраняется.

### Состояние ParcelSizeSelector

Владелец состояния — `DeliveryPage`.

Родитель хранит:

- `mode` — режим: Примерные или Точные.
- `selectedSizeId` — ID готового размера.
- `exact` — объект с длиной, шириной, высотой и весом.

`ParcelSizeSelector` получает через props:

- `mode`, `selectedSizeId`, `exact` — текущие значения.
- `onModeChange` — сообщает о смене режима.
- `onSelectSize` — передаёт ID готового размера.
- `onExactChange` — передаёт изменённые точные габариты.
- `onClose` — закрывает окно выбора.

В режиме «Примерные» выбранный размер определяется по ID.
В режиме «Точные» размер задаётся длиной, шириной,
высотой и весом.

На Mobile содержимое открывается в `BottomSheet`.
На Desktop — в `DropdownMenu` возле поля размера.

Оболочка передаётся снаружи через `children` или
используется родительским компонентом. Сам
`ParcelSizeSelector` остаётся общим.

При закрытии окна введённые значения сохраняются
в `DeliveryPage`. При повторном открытии они доступны
через props.

Источники Figma

- Mobile · Примерные — 40001333:1022
- Mobile · Точные — 40001333:1150
- Desktop — 40001333:594 и 40001333:1448

### Баннеры

`PromoBanner` используется для обоих баннеров.
Заголовок, подзаголовок и изображение передаются через пропсы.

## Ассеты и слои Figma

| Файл                   | Экран                             | Слой макета                  |
| ---------------------- | --------------------------------- | ---------------------------- |
| `delivery-courier.jpg` | Desktop · Главная                 | Иллюстрация доставки         |
| `envelope.png`         | Mobile / Desktop · Размер посылки | Карточка «Конверт»           |
| `box-xs.svg`           | Mobile / Desktop · Размер посылки | Карточка «Короб XS»          |
| `box-s.svg`            | Mobile / Desktop · Размер посылки | Карточка «Короб S»           |
| `box-m.svg`            | Mobile / Desktop · Размер посылки | Карточка «Короб M»           |
| `box-l.svg`            | Mobile / Desktop · Размер посылки | Карточка «Короб L»           |
| `box-xl.svg`           | Mobile / Desktop · Размер посылки | Карточка «Короб XL»          |
| `promo-referral.png`   | Mobile / Desktop · Расчёт         | Баннер «Бесплатная доставка» |

## Иконки Lucide

- `History` — история доставок.
- `User` — профиль.
- `LogOut` — выход из аккаунта.
- `ArrowRight` — стрелка кнопки «Рассчитать».
- `ChevronDown` — раскрытие полей выбора.
- `ChevronLeft` — возврат на Mobile.
- `ChevronRight` — стрелка карточки способа доставки.
- `House` — переход на главную в хлебных крошках Desktop.
- `Plane` — экспресс-доставка.
- `BusFront` — обычная доставка.

Источник — `lucide-react`.

## Переходы между экранами

### Mobile

```mermaid
flowchart LR
    A["Расчёт"]
    B["Куда"]
    C["Размер посылки — BottomSheet"]
    D["Примерные"]
    E["Точные"]
    F["Способ отправки — Шаг 1"]

    A -->|"Город отправки / назначения"| B
    B -->|"Выбрать город"| A
    B -->|"Закрыть крестиком"| A

    A -->|"Размер посылки"| C
    C --> D
    C --> E
    D -->|"Выбрать размер"| A
    E -->|"Ввести габариты и вес"| A
    C -->|"Закрыть без выбора"| A

    A -->|"Рассчитать"| F
    F -->|"Назад"| A
```

### Desktop

```mermaid
flowchart LR
    A["Главная — расчёт"]
    B["DropdownMenu — выбор города"]
    C["DropdownMenu — размер посылки"]
    D["Примерные"]
    E["Точные"]
    F["Способ отправки — Шаг 1"]

    A -->|"Нажать на поле города"| B
    B -->|"Выбрать город"| A
    B -->|"Закрыть без выбора"| A

    A -->|"Нажать на поле размера"| C
    C --> D
    C --> E
    D -->|"Выбрать размер"| A
    E -->|"Ввести габариты и вес"| A
    C -->|"Закрыть без выбора"| A

    A -->|"Рассчитать"| F
    F -->|"House в хлебных крошках"| A
```

### Что сохраняется при возврате

- При выборе города обновляется только город отправки или назначения. Второй город и размер сохраняются.
- При закрытии выбора города без выбора старый город сохраняется.
- При выборе размера сохраняются режим и выбранный ID либо точные габариты и вес.
- При закрытии выбора размера без подтверждения сохраняется ранее выбранный размер, режим и точные габариты.
- При возврате со способа отправки сохраняются города, режим, размер, габариты и выбранный способ отправки.

Все данные хранятся в `DeliveryPage`.

## Хранение состояния

Единый владелец состояния — `DeliveryPage`.

Он хранит:

- `form` — города отправки и назначения, режим выбора размера, ID готового размера и точные габариты с весом.
- `currentStep` — текущий экран.
- `selectedMethodId` — ID выбранного способа отправки.
- `orderNumber` — номер заказа для отслеживания.

`DeliveryForm` получает `form` через `value` и передаёт изменения через `onChange`.

`CityPicker` передаёт выбранный город через `onSelect`.

`ParcelSizeSelector` получает текущие значения через props и передаёт изменения через `onModeChange`, `onSelectSize` и `onExactChange`.

`TrackingForm` передаёт номер заказа через `onChange`.

`ShippingMethodList` передаёт выбранный ID через `onSelect`.

При переходе на «Способ отправки» данные остаются в `DeliveryPage`.
При возврате форма получает сохранённые значения.
При закрытии выбора города или размера без подтверждения прежние значения сохраняются.

### Пример данных формы

```ts
type City = string;
type ParcelSizeId = "envelope" | "xs" | "s" | "m" | "l" | "xl";

type ExactDimensions = {
  length: number | null;
  width: number | null;
  height: number | null;
  weight: number | null;
};

type DeliveryFormValue = {
  fromCity: City | null;
  toCity: City | null;
  sizeMode: "approx" | "exact";
  sizeId: ParcelSizeId | null;
  exact: ExactDimensions;
};
```

`null` означает, что город или размер ещё не выбран либо поле ещё не заполнено.

### Передача данных компонентам

```tsx
<DeliveryForm
  value={form}
  onChange={setForm}
  onSubmit={goToShipping}
/>

<ShippingMethodList
  methods={SHIPPING_METHODS}
  selectedId={selectedMethodId}
  onSelect={setSelectedMethodId}
/>
```

`form` и `selectedMethodId` хранятся в `DeliveryPage`.
При изменениях дочерние компоненты вызывают переданные функции.

### CityPicker — выбор города

- `cities` — список доступных городов.
- `currentCity` — текущий выбранный город.
- `onSelect(city)` — передаёт выбранный город родителю.
- `onClose()` — закрывает выбор без изменения города.

Заголовок мобильного экрана всегда «Куда».

Оба поля формы открывают выбор города. Родительский
компонент `DeliveryPage` определяет, выбирается город
отправки или назначения, и хранит оба значения.

На Mobile выбор города открывается отдельным экраном.

На Desktop отдельного фрейма «Куда» в макете нет.
Предполагаем, что список открывается под полем города.

Источник Mobile — Figma → «Куда», узел 40001233:9100.
