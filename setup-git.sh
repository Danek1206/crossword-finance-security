#!/bin/bash

# Скрипт для автоматической инициализации Git репозитория
# Требуется установленный Git

echo "======================================"
echo "Настройка Git репозитория"
echo "======================================"
echo ""

# Проверка наличия Git
if ! command -v git &> /dev/null; then
    echo "✗ Git не установлен!"
    echo "Установите Git:"
    echo "  Ubuntu/Debian: sudo apt install git"
    echo "  Mac (с Homebrew): brew install git"
    exit 1
fi

echo "✓ Git найден: $(git --version)"
echo ""

# Запрос имени пользователя
read -p "Введите ваше имя (для Git): " username
username=${username:-"Developer"}

# Запрос email
read -p "Введите ваш email (для Git): " email
email=${email:-"developer@example.com"}

# Настройка Git
echo "Настройка Git..."
git config --global user.name "$username"
git config --global user.email "$email"
echo "✓ Git настроен"
echo ""

# Инициализация репозитория
echo "Инициализация репозитория..."
git init
echo "✓ Репозиторий инициализирован"

# Добавление файлов
echo "Добавление файлов..."
git add .
echo "✓ Файлы добавлены"

# Первый коммит
echo "Создание первого коммита..."
git commit -m "Initial commit: Crossword game with Yandex Games integration"
echo "✓ Коммит создан"

# Переименование ветки
echo "Переименование ветки в main..."
git branch -M main
echo "✓ Ветка переименована"

echo ""
echo "======================================"
echo "✓ Git репозиторий готов!"
echo "======================================"
echo ""
echo "Следующие шаги:"
echo "1. Создайте репозиторий на GitHub: https://github.com/new"
echo "2. Скопируйте URL вашего репозитория"
echo "3. Выполните команды:"
echo ""
echo "   git remote add origin https://github.com/ВАШ_USERNAME/crossword-finance-security.git"
echo "   git push -u origin main"
echo ""
echo "Подробнее: GITHUB_PUBLISHING_GUIDE.md"
echo ""
