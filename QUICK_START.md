# 🚀 Быстрая публикация на GitHub

## Один раз (настройка):

1. **Установите Git**: [git-scm.com](https://git-scm.com/download/win)
2. **Создайте аккаунт**: [github.com](https://github.com/signup)
3. **Настройте Git** (в терминале):
   ```powershell
   git config --global user.name "Ваше Имя"
   git config --global user.email "your-email@example.com"
   ```

## Каждый раз (публикация проекта):

### Шаг 1: Создайте репозиторий на GitHub
1. Нажмите **+** → **New repository**
2. Имя: `crossword-finance-security`
3. Нажмите **Create repository**

### Шаг 2: Инициализируйте Git в папке проекта
```powershell
cd путь/к/папке/проекта
git init
git add .
git commit -m "Initial commit"
git branch -M main
```

### Шаг 3: Свяжите с GitHub и отправьте
```powershell
git remote add origin https://github.com/ВАШ_USERNAME/crossword-finance-security.git
git push -u origin main
```

### Готово! 🎉

Ваш репозиторий: `https://github.com/ВАШ_USERNAME/crossword-finance-security`

---

## 🌐 Включение GitHub Pages (опционально)

1. Откройте репозиторий → **Settings** → **Pages**
2. Source: **Deploy from a branch**
3. Branch: **main** → **/(root)**
4. **Save**

Игра будет доступна: `https://ВАШ_USERNAME.github.io/crossword-finance-security/`

---

## 📦 Следующие шаги

1. ✅ Репозиторий на GitHub
2. ✅ GitHub Pages (демо игры)
3. 📝 Публикация на Яндекс Игры (см. `PUBLISHING_GUIDE.md`)

---

Подробная инструкция: `GITHUB_PUBLISHING_GUIDE.md`
