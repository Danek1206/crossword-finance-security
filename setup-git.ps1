# Скрипт для автоматической инициализации Git репозитория
# Требуется установленный Git: https://git-scm.com/download/win

Write-Host "======================================" -ForegroundColor Cyan
Write-Host "Настройка Git репозитория" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

# Проверка наличия Git
try {
    $gitVersion = git --version 2>&1
    Write-Host "✓ Git найден: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Git не установлен!" -ForegroundColor Red
    Write-Host "Скачайте и установите Git: https://git-scm.com/download/win" -ForegroundColor Yellow
    Read-Host "Нажмите Enter для выхода"
    exit 1
}

Write-Host ""

# Запрос имени пользователя
$username = Read-Host "Введите ваше имя (для Git)"
if ([string]::IsNullOrWhiteSpace($username)) {
    $username = "Developer"
}

# Запрос email
$email = Read-Host "Введите ваш email (для Git)"
if ([string]::IsNullOrWhiteSpace($email)) {
    $email = "developer@example.com"
}

# Настройка Git
Write-Host "Настройка Git..." -ForegroundColor Yellow
git config --global user.name $username
git config --global user.email $email
Write-Host "✓ Git настроен" -ForegroundColor Green
Write-Host ""

# Инициализация репозитория
Write-Host "Инициализация репозитория..." -ForegroundColor Yellow
try {
    git init 2>&1 | Out-Null
    Write-Host "✓ Репозиторий инициализирован" -ForegroundColor Green
} catch {
    Write-Host "✗ Ошибка инициализации" -ForegroundColor Red
    Read-Host "Нажмите Enter для выхода"
    exit 1
}

# Добавление файлов
Write-Host "Добавление файлов..." -ForegroundColor Yellow
try {
    git add .
    Write-Host "✓ Файлы добавлены" -ForegroundColor Green
} catch {
    Write-Host "✗ Ошибка добавления файлов" -ForegroundColor Red
    Read-Host "Нажмите Enter для выхода"
    exit 1
}

# Первый коммит
Write-Host "Создание первого коммита..." -ForegroundColor Yellow
try {
    git commit -m "Initial commit: Crossword game with Yandex Games integration" 2>&1 | Out-Null
    Write-Host "✓ Коммит создан" -ForegroundColor Green
} catch {
    Write-Host "✗ Ошибка создания коммита" -ForegroundColor Red
    Read-Host "Нажмите Enter для выхода"
    exit 1
}

# Переименование ветки
Write-Host "Переименование ветки в main..." -ForegroundColor Yellow
try {
    git branch -M main
    Write-Host "✓ Ветка переименована" -ForegroundColor Green
} catch {
    Write-Host "⚠ Предупреждение при переименовании ветки" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "======================================" -ForegroundColor Cyan
Write-Host "✓ Git репозиторий готов!" -ForegroundColor Green
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Следующие шаги:" -ForegroundColor Yellow
Write-Host "1. Создайте репозиторий на GitHub: https://github.com/new" -ForegroundColor White
Write-Host "2. Скопируйте URL вашего репозитория" -ForegroundColor White
Write-Host "3. Выполните команды:" -ForegroundColor White
Write-Host ""
Write-Host "   git remote add origin https://github.com/ВАШ_USERNAME/crossword-finance-security.git" -ForegroundColor Cyan
Write-Host "   git push -u origin main" -ForegroundColor Cyan
Write-Host ""
Write-Host "Подробнее: GITHUB_PUBLISHING_GUIDE.md" -ForegroundColor Yellow
Write-Host ""

Read-Host "Нажмите Enter для выхода"
