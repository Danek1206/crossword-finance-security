// SDK Яндекс Игр - Интеграция
const YandexGames = {
  initialized: false,

  // Инициализация SDK
  init: async function() {
    if (this.initialized) return Promise.resolve();
    
    try {
      // Проверяем, находимся ли мы на платформе Яндекс Игр
      if (window.YaGames) {
        await YaGames.init({
          screenOrientation: {
            type: 'portrait'
          }
        });
        
        this.sdk = window.YaGames;
        this.initialized = true;
        console.log('Яндекс SDK инициализирован успешно');
        return Promise.resolve();
      } else {
        console.log('Режим разработки: используем заглушку');
        this.initialized = true;
        return Promise.resolve();
      }
    } catch (error) {
      console.error('Ошибка инициализации Яндекс SDK:', error);
      // Продолжаем работу в режиме разработки
      this.initialized = true;
      return Promise.resolve();
    }
  },
  
  // Показ рекламы с вознаграждением
  showAd: async function(options = {}) {
    try {
      if (this.sdk && this.sdk.adv) {
        await this.sdk.adv.showRewardedAd({
          callbacks: {
            onRewarded: () => {
              console.log('Пользователь посмотрел рекламу до конца');
              if (options.onRewarded) options.onRewarded();
            },
            onClose: () => {
              console.log('Реклама закрыта');
              if (options.onClose) options.onClose();
            },
            onError: (error) => {
              console.error('Ошибка показа рекламы:', error);
              if (options.onError) options.onError(error);
            }
          }
        });
      } else {
        // Заглушка для разработки
        console.log('Заглушка: показ рекламы');
        await new Promise(resolve => setTimeout(resolve, 1500));
        if (options.onRewarded) options.onRewarded();
      }
      return Promise.resolve();
    } catch (error) {
      console.error('Ошибка показа рекламы:', error);
      if (options.onError) options.onError(error);
      return Promise.reject(error);
    }
  },
  
  // Получение таблицы лидеров
  getLeaderboard: async function(name) {
    try {
      if (this.sdk && this.sdk.getLeaderboards) {
        const leaderboards = await this.sdk.getLeaderboards();
        const leaderboard = await leaderboards.getLeaderboard(name);
        return leaderboard;
      } else {
        // Заглушка для разработки
        console.log('Заглушка: получение таблицы лидеров');
        return {
          getUserRank: async () => ({ rank: Math.floor(Math.random() * 100) + 1 }),
          getEntries: async () => [
            { rank: 1, player: { getName: () => 'Игрок1' }, score: 100 },
            { rank: 2, player: { getName: () => 'Игрок2' }, score: 95 },
            { rank: 3, player: { getName: () => 'Игрок3' }, score: 90 },
            { rank: 4, player: { getName: () => 'Игрок4' }, score: 85 },
            { rank: 5, player: { getName: () => 'Игрок5' }, score: 80 }
          ]
        };
      }
    } catch (error) {
      console.error('Ошибка получения таблицы лидеров:', error);
      throw error;
    }
  },
  
  // Отправка результата
  reportScore: async function(score) {
    try {
      if (this.sdk && this.sdk.getLeaderboards) {
        const leaderboards = await this.sdk.getLeaderboards();
        const leaderboard = await leaderboards.getLeaderboard('crossword_leaderboard');
        await leaderboard.setScore(score);
        console.log(`Результат отправлен: ${score} баллов`);
      } else {
        console.log('Заглушка: отправка результата', score);
      }
      return Promise.resolve();
    } catch (error) {
      console.error('Ошибка отправки результата:', error);
      return Promise.reject(error);
    }
  },

  // Поделиться результатом
  shareResult: async function(text) {
    try {
      if (this.sdk && this.sdk.share) {
        await this.sdk.share(text);
        console.log('Результат отправлен на шаринг');
      } else {
        console.log('Заглушка: шаринг результата', text);
        // В браузере можно использовать Web Share API
        if (navigator.share) {
          await navigator.share({
            title: 'Кроссворд: Финансы и Кибербезопасность',
            text: text
          });
        } else {
          alert('Скопируйте результат: ' + text);
        }
      }
      return Promise.resolve();
    } catch (error) {
      console.error('Ошибка шаринга:', error);
      return Promise.reject(error);
    }
  },

  // Получение данных игрока
  getPlayer: async function() {
    try {
      if (this.sdk && this.sdk.getPlayer) {
        const player = await this.sdk.getPlayer();
        return player;
      } else {
        console.log('Заглушка: данные игрока');
        return {
          getUniqueID: () => 'dev_player_' + Math.random().toString(36).substr(2, 9),
          getName: () => 'Игрок'
        };
      }
    } catch (error) {
      console.error('Ошибка получения данных игрока:', error);
      return null;
    }
  }
};

// Экспонируем глобально
window.YandexGames = YandexGames;