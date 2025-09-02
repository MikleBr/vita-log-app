# Vita Log Mobile App 📱

Мобильное приложение для ведения медицинских записей, созданное с использованием [Expo](https://expo.dev) и React Native.

## Возможности

- 📄 Управление медицинскими документами
- 📸 Загрузка документов через камеру, галерею или файловую систему
- 🎭 Нативные анимации и жесты
- 📱 Кроссплатформенная поддержка (iOS/Android)

## Установка и запуск

1. Установите зависимости:

   ```bash
   npm install
   ```

2. Запустите приложение:

   ```bash
   npx expo start
   ```

3. Выберите способ запуска:
   - [development build](https://docs.expo.dev/develop/development-builds/introduction/)
   - [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
   - [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
   - [Expo Go](https://expo.dev/go)

## Архитектура проекта

```
mobile-app/
├── app/                    # Файловая маршрутизация
│   ├── documents/         # Экраны документов
│   │   ├── index.tsx     # Список документов
│   │   └── upload.tsx    # Модальное окно загрузки
│   └── _layout.tsx       # Корневой layout
├── components/            # Переиспользуемые компоненты
├── types/                # TypeScript типы
└── assets/               # Статические ресурсы
```

## Переиспользуемые модальные компоненты

### BaseModal - Универсальный модальный компонент

Базовый компонент для создания модальных окон с нативными жестами и анимациями.

**Особенности:**
- **Нативные жесты**: Свайп вниз для закрытия модального окна
- **Плавные анимации**: Независимая анимация overlay и контента
- **Настраиваемость**: Высота, фон, включение/отключение жестов
- **Drag handle**: Визуальный индикатор для свайпа

```tsx
import BaseModal from '../components/BaseModal';

<BaseModal 
  isVisible={isVisible} 
  onClose={onClose}
  modalHeight={450}
  backgroundColor="#1C1C1E"
  enablePanGesture={true}
  showDragHandle={true}
>
  {/* Ваш контент */}
</BaseModal>
```

### UploadDocumentsModal - Загрузка документов

Модальное окно для загрузки документов с тремя способами выбора.

**Особенности:**
- **Три способа загрузки**:
  - 📸 Камера - съемка документа
  - 🖼️ Галерея - выбор из фотогалереи
  - 📁 Файлы - выбор любого файла
- **Обработка разрешений**: Автоматический запрос разрешений
- **Индикатор загрузки**: Показывает процесс загрузки

```tsx
import UploadDocumentsModal from './app/documents/upload';

function MyComponent() {
  const handleDocumentSelected = (document: UploadedDocument) => {
    console.log('Выбран документ:', document);
    // Обработка загруженного документа
  };

  return (
    <UploadDocumentsModal
      isVisible={isVisible}
      onClose={() => setIsVisible(false)}
      onDocumentSelected={handleDocumentSelected}
    />
  );
}
```

### ShareQRModal - QR-код для шаринга

Модальное окно с QR-кодом для быстрого доступа к контенту.

**Особенности:**
- **QR-код генерация**: Автоматическое создание QR-кода из URL
- **Копирование в буфер**: Кнопка для копирования ссылки
- **Системный шаринг**: Интеграция с нативным API Share
- **Настраиваемость**: Заголовок, описание, URL

```tsx
import ShareQRModal from '../components/ShareQRModal';

<ShareQRModal
  isVisible={isVisible}
  onClose={() => setIsVisible(false)}
  title="Поделиться документом"
  description="Отсканируйте QR-код для быстрого доступа"
  url="https://example.com/document/123"
/>
```

### Типы данных

```tsx
interface UploadedDocument {
  uri: string;        // Путь к файлу
  name: string;       // Имя файла
  type: string;       // MIME тип
  size?: number;      // Размер в байтах
}

interface BaseModalProps {
  isVisible: boolean;
  onClose: () => void;
  children: ReactNode;
  modalHeight?: number;
  enablePanGesture?: boolean;
  showDragHandle?: boolean;
  backgroundColor?: string;
}
```

## Зависимости

### Основные
- **expo**: ~53.0.22 - Фреймворк для React Native
- **react-native**: 0.79.6 - Основа мобильного приложения
- **expo-router**: ~5.1.5 - Файловая маршрутизация

### Медиа и файлы
- **expo-image-picker**: Работа с камерой и галереей
- **expo-document-picker**: Выбор файлов
- **expo-media-library**: Доступ к медиабиблиотеке
- **expo-clipboard**: Работа с буфером обмена

### Анимации и жесты
- **react-native-reanimated**: ~3.17.4 - Производительные анимации
- **react-native-gesture-handler**: ~2.24.0 - Обработка жестов

### UI и QR
- **lucide-react-native**: ^0.542.0 - Иконки
- **@expo/vector-icons**: ^14.1.0 - Дополнительные иконки
- **react-native-qrcode-svg**: Генерация QR-кодов
- **react-native-svg**: SVG поддержка для QR-кодов

## Разработка

Проект использует TypeScript для типизации и Expo Router для навигации. Стили написаны с использованием StyleSheet API React Native.

### Основные команды

```bash
# Разработка
npm start              # Запуск dev сервера
npm run android        # Запуск на Android
npm run ios           # Запуск на iOS
npm run web           # Запуск в браузере

# Качество кода
npm run lint          # Проверка кода
```

## Лицензия

Частный проект
