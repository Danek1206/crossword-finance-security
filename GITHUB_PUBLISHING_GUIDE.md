# Инструкция по публикации на GitHub

## Предварительные требования

1. **Установите Git** (если ещё не установлен):
   - Windows: скачайте с [git-scm.com](https://git-scm.com/download/win)
   - Mac: `git` уже установлен, или скачайте с [git-scm.com](https://git-scm.com/download/mac)
   - Linux: `sudo apt install git` (Ubuntu/Debian)

2. **Создайте аккаунт на GitHub**: [github.com](https://github.com/signup)

## Шаг 1: Создание репозитория на GitHub

1. Войдите в свой аккаунт GitHub
2. Нажмите кнопку **+** в правом верхнем углу → **New repository**
3. Заполните поля:
   - **Repository name**: `crossword-finance-security` (или любое другое имя)
   - **Description**: `Кроссворд: Финансы и Кибербезопасность - HTML5 игра с интеграцией Яндекс Игр`
   - **Public**: ✅ (публичный) или Private (приватный)
   - **Initialize this repository with**: ❌ (не отмечайте)
4. Нажмите **Create repository**

## Шаг 2: Инициализация локального Git репозитория

Откройте терминал/командную строку в папке проекта и выполните:

### Windows (PowerShell или CMD):
```powershell
# Инициализация репозитория
git init

# Добавление всех файлов
git add .

# Первый коммит
git commit -m "Initial commit: Crossword game with Yandex Games integration"
```

### Mac/Linux:
```bash
# Инициализация репозитория
git init

# Добавление всех файлов
git add .

# Первый коммит
git commit -m "Initial commit: Crossword game with Yandex Games integration"
```

## Шаг 3: Связывание с GitHub

После создания репозитория на GitHub, скопируйте URL репозитория (например: `https://github.com/username/crossword-finance-security.git`)

### Если создаёте НОВЫЙ репозиторий:
```powershell
# Добавление удалённого репозитория (замените URL на свой)
git remote add origin https://github.com/ВАШ_USERNAME/crossword-finance-security.git

# Переименование ветки в main
git branch -M main

# Отправка на GitHub
git push -u origin main
```

### Если репозиторий уже существует на GitHub:
```powershell
# Добавление удалённого репозитория
git remote add origin https://github.com/ВАШ_USERNAME/crossword-finance-security.git

# Отправка на GitHub
git push -u origin main
```

## Шаг 4: Настройка профиля Git (первый раз)

Если Git ещё не настроен:

```powershell
# Установка имени
git config --global user.name "Ваше Имя"

# Установка email (используйте email от GitHub)
git config --global user.email "your-email@example.com"
```

## Шаг 5: Добавление описания репозитория

1. Откройте ваш репозиторий на GitHub
2. Нажмите на иконку ⚙️ (Settings) → Repository name → Edit
3. Добавьте описание
4. Добавьте топики (Topics): `crossword`, `game`, `html5`, `javascript`, `yandex-games`, `education`, `puzzle`

## Шаг 6: Создание GitHub Pages (опционально)

Для демонстрации игры онлайн:

1. Откройте Settings → Pages
2. В разделе "Build and deployment" → Source выберите **Deploy from a branch**
3. В разделе Branch выберите **main** и папку **/(root)**
4. Нажмите **Save**
5. Через несколько минут игра будет доступна по адресу: `https://ВАШ_USERNAME.github.io/crossword-finance-security/`

## Полезные команды Git

```powershell
# Проверка статуса
git status

# Просмотр изменений
git diff

# Добавление конкретного файла
git add filename.js

# Коммит с сообщением
git commit -m "Описание изменений"

# Отправка изменений на GitHub
git push

# Получение изменений с GitHub
git pull

# Создание новой ветки
git branch feature-name

# Переключение на ветку
git checkout feature-name

# Объединение веток
git merge feature-name
```

## Альтернативные платформы

### GitLab
1. Создайте аккаунт на [gitlab.com](https://gitlab.com)
2. Создайте новый проект
3. Следуйте тем же шагам, что и для GitHub

### Bitbucket
1. Создайте аккаунт на [bitbucket.org](https://bitbucket.org)
2. Создайте новый репозиторий
3. Следуйте тем же шагам

## Публикация игры на Яндекс Игры

После публикации на GitHub:

1. Перейдите в [Консоль разработчика Яндекс Игр](https://yandex.ru/dev/games/)
2. Создайте новое приложение
3. Выберите способ загрузки: "Загрузить файлы" или "Указать ссылку на Git-репозиторий"
4. Следуйте инструкциям из файла `PUBLISHING_GUIDE.md`

## Быстрая проверка

После публикации проверьте:
- ✅ Все файлы загружены
- ✅ README.md отображается корректно
- ✅ Игра работает через GitHub Pages (если включён)
- ✅ Ссылки в README рабочие

## Troubleshooting

### Ошибка: "fatal: remote origin already exists"
```powershell
# Удалите существующий remote
git remote remove origin

# Добавьте снова
git remote add origin https://github.com/ВАШ_USERNAME/crossword-finance-security.git
```

### Ошибка: "error: failed to push some refs"
```powershell
# Получите изменения с GitHub
git pull origin main --allow-unrelated-histories

# Отправьте снова
git push origin main
```

### Ошибка аутентификации
- Используйте Personal Access Token вместо пароля
- Или настройте SSH ключи

---

Удачи с публикацией! 🚀
