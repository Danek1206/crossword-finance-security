// Глобальные переменные
const crosswordData = {
  width: 10,
  height: 10,
  clues: {
    across: [
      { number: 1, clue: "Способность управлять своими деньгами", answer: "бюджетирование", row: 0, col: 0 },
      { number: 4, clue: "Защита информации от несанкционированного доступа", answer: "кибербезопасность", row: 2, col: 0 },
      { number: 6, clue: "Деньги, отложенные на будущее", answer: "сбережения", row: 4, col: 0 },
      { number: 7, clue: "Сообщение, имитирующее официальное, с целью получения конфиденциальной информации", answer: "фишинг", row: 6, col: 0 }
    ],
    down: [
      { number: 1, clue: "Организация, выдающая кредиты", answer: "банк", row: 0, col: 0 },
      { number: 2, clue: "Программа, защищающая компьютер от вирусов", answer: "антивирус", row: 0, col: 3 },
      { number: 3, clue: "Место хранения денег в банке", answer: "счёт", row: 0, col: 6 },
      { number: 5, clue: "Личная информация, которую нужно защищать", answer: "пароль", row: 2, col: 8 }
    ]
  }
};

let currentPuzzle = null;
let currentCell = null;
let score = 0;
let hintsUsed = 0;
let mistakes = 0;
let leaderboard = null;

// Создаём карту активных ячеек кроссворда
function createActiveCellsMap() {
  const activeCells = new Set();
  
  crosswordData.clues.across.forEach(clue => {
    for (let i = 0; i < clue.answer.length; i++) {
      activeCells.add(`${clue.row},${clue.col + i}`);
    }
  });
  
  crosswordData.clues.down.forEach(clue => {
    for (let i = 0; i < clue.answer.length; i++) {
      activeCells.add(`${clue.row + i},${clue.col}`);
    }
  });
  
  return activeCells;
}

// Проверяем, является ли ячейка активной
function isCellActive(row, col) {
  const activeCells = createActiveCellsMap();
  return activeCells.has(`${row},${col}`);
}

// Создание пазла
function createPuzzle() {
  const puzzle = document.getElementById('puzzle');
  puzzle.style.gridTemplateColumns = `repeat(${crosswordData.width}, 40px)`;
  
  currentPuzzle = [];
  const activeCells = createActiveCellsMap();
  
  for (let row = 0; row < crosswordData.height; row++) {
    currentPuzzle[row] = [];
    for (let col = 0; col < crosswordData.width; col++) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.dataset.row = row;
      cell.dataset.col = col;
      
      // Проверяем, активна ли ячейка (часть кроссворда)
      const isActive = activeCells.has(`${row},${col}`);
      
      if (!isActive) {
        // Чёрная ячейка
        cell.classList.add('blocked');
        puzzle.appendChild(cell);
        currentPuzzle[row][col] = null;
        continue;
      }
      
      // Проверяем, нужно ли пометить ячейку как начало слова
      const acrossClue = crosswordData.clues.across.find(clue => clue.row === row && clue.col === col);
      const downClue = crosswordData.clues.down.find(clue => clue.row === row && clue.col === col);
      
      if (acrossClue || downClue) {
        const number = document.createElement('span');
        number.className = 'number';
        number.textContent = (acrossClue ? acrossClue.number : downClue.number);
        cell.appendChild(number);
      }
      
      const input = document.createElement('input');
      input.type = 'text';
      input.maxLength = 1;
      input.dataset.row = row;
      input.dataset.col = col;
      cell.appendChild(input);
      
      puzzle.appendChild(cell);
      currentPuzzle[row][col] = { element: cell, input: input, letter: '' };
    }
  }
}

// Настройка обработчиков событий
function setupEventListeners() {
  document.querySelectorAll('.cell input').forEach(input => {
    input.addEventListener('input', handleInput);
    input.addEventListener('keydown', handleKeyDown);
    input.addEventListener('focus', handleFocus);
  });

  document.getElementById('check').addEventListener('click', checkAnswers);
  document.getElementById('hint').addEventListener('click', showHint);
  document.getElementById('reset').addEventListener('click', resetGame);
  document.getElementById('share').addEventListener('click', shareResult);
}

// Обработка ввода буквы
function handleInput(e) {
  const input = e.target;
  const row = parseInt(input.dataset.row);
  const col = parseInt(input.dataset.col);
  
  let value = input.value.toLowerCase();
  if (value && /^[а-яё]$/.test(value)) {
    currentPuzzle[row][col].letter = value;
    
    // Переход к следующей ячейке
    moveToNextCell(row, col);
  } else {
    input.value = '';
  }
}

// Обработка нажатия клавиш
function handleKeyDown(e) {
  const row = parseInt(e.target.dataset.row);
  const col = parseInt(e.target.dataset.col);
  
  switch(e.key) {
    case 'ArrowRight':
      e.preventDefault();
      moveToNextCell(row, col);
      break;
    case 'ArrowLeft':
      e.preventDefault();
      moveToPrevCell(row, col);
      break;
    case 'ArrowDown':
      e.preventDefault();
      moveDown(row, col);
      break;
    case 'ArrowUp':
      e.preventDefault();
      moveUp(row, col);
      break;
    case 'Backspace':
      e.preventDefault();
      // Очищаем текущую ячейку
      if (currentPuzzle[row][col]) {
        currentPuzzle[row][col].letter = '';
      }
      if (currentCell) {
        currentCell.value = '';
      }
      // Переходим к предыдущей ячейке
      moveToPrevCell(row, col);
      break;
  }
}

// Перемещение к следующей ячейке
function moveToNextCell(row, col) {
  for (let c = col + 1; c < crosswordData.width; c++) {
    const cell = currentPuzzle[row][c];
    if (cell && cell.input) {
      cell.input.focus();
      return;
    }
  }
  
  // Если нет ячеек справа, переходим к следующей строке
  for (let r = row + 1; r < crosswordData.height; r++) {
    for (let c = 0; c < crosswordData.width; c++) {
      const cell = currentPuzzle[r][c];
      if (cell && cell.input) {
        cell.input.focus();
        return;
      }
    }
  }
}

// Перемещение к предыдущей ячейке
function moveToPrevCell(row, col) {
  for (let c = col - 1; c >= 0; c--) {
    const cell = currentPuzzle[row][c];
    if (cell && cell.input) {
      cell.input.focus();
      return;
    }
  }
  
  // Если нет ячеек слева, переходим к предыдущей строке
  for (let r = row - 1; r >= 0; r--) {
    for (let c = crosswordData.width - 1; c >= 0; c--) {
      const cell = currentPuzzle[r][c];
      if (cell && cell.input) {
        cell.input.focus();
        return;
      }
    }
  }
}

// Перемещение вниз
function moveDown(row, col) {
  for (let r = row + 1; r < crosswordData.height; r++) {
    const cell = currentPuzzle[r][col];
    if (cell && cell.input) {
      cell.input.focus();
      return;
    }
  }
}

// Перемещение вверх
function moveUp(row, col) {
  for (let r = row - 1; r >= 0; r--) {
    const cell = currentPuzzle[r][col];
    if (cell && cell.input) {
      cell.input.focus();
      return;
    }
  }
}

// Обработка фокуса
function handleFocus(e) {
  currentCell = e.target;
}

// Отображение подсказок
function displayClues() {
  const acrossClues = document.querySelector('.clue[data-direction="across"]');
  const downClues = document.querySelector('.clue[data-direction="down"]');
  
  acrossClues.innerHTML = 'По горизонтали:';
  downClues.innerHTML = 'По вертикали:';
  
  crosswordData.clues.across.forEach(clue => {
    const p = document.createElement('p');
    p.textContent = `${clue.number}. ${clue.clue}`;
    acrossClues.appendChild(p);
  });
  
  crosswordData.clues.down.forEach(clue => {
    const p = document.createElement('p');
    p.textContent = `${clue.number}. ${clue.clue}`;
    downClues.appendChild(p);
  });
}

// Проверка ответов
function checkAnswers() {
  // Инициализация счётчиков
  let correct = 0;
  let mistakes = 0;
  const checkedCells = new Set();
  
  // Сброс предыдущих стилей
  document.querySelectorAll('.cell input').forEach(input => {
    input.style.backgroundColor = '';
  });

  // Проверяем все ответы по горизонтали
  crosswordData.clues.across.forEach(clue => {
    const { row, col, answer } = clue;
    for (let i = 0; i < answer.length; i++) {
      const cellKey = `${row},${col + i}`;
      const cell = currentPuzzle[row][col + i];
      
      if (!checkedCells.has(cellKey) && cell) {
        checkedCells.add(cellKey);
        
        if (cell.letter === answer[i]) {
          correct++;
          cell.input.style.backgroundColor = '#c6f6d5';
        } else {
          cell.input.style.backgroundColor = '#fed7d7';
          mistakes++;
        }
      }
    }
  });
  
  // Проверяем все ответы по вертикали (только ячейки, которые ещё не проверены)
  crosswordData.clues.down.forEach(clue => {
    const { row, col, answer } = clue;
    for (let i = 0; i < answer.length; i++) {
      const cellKey = `${row + i},${col}`;
      const cell = currentPuzzle[row + i][col];
      
      if (!checkedCells.has(cellKey) && cell) {
        checkedCells.add(cellKey);
        
        if (cell.letter === answer[i]) {
          correct++;
          cell.input.style.backgroundColor = '#c6f6d5';
        } else {
          cell.input.style.backgroundColor = '#fed7d7';
          mistakes++;
        }
      }
    }
  });
  
  const total = checkedCells.size;
  
  // Обновляем счёт
  score = Math.max(0, 100 - mistakes * 5 - hintsUsed * 10);
  
  const message = document.getElementById('message');
  message.textContent = `Правильно: ${correct} из ${total}, Ошибки: ${mistakes}, Подсказки: ${hintsUsed}, Счет: ${score}`;
  message.className = 'message';
  message.classList.add(correct === total ? 'success' : 'error');
  
  // Если есть ошибки, показываем рекламу один раз
  if (mistakes > 0 && correct !== total) {
    showAdWithReward(false);
  }
  
  // Если все правильно, отправляем результат
  if (correct === total) {
    reportScore();
  }
}

// Показ рекламы с вознаграждением
async function showAdWithReward(forHint = false) {
  if (!window.YandexGames) {
    if (forHint) hintsUsed++;
    return;
  }
  
  try {
    await YandexGames.showAd({ rewarded: true });
    
    if (forHint) {
      // Если реклама была по подсказке, получаем подсказку
      const row = parseInt(currentCell.dataset.row);
      const col = parseInt(currentCell.dataset.col);
      
      const acrossClue = crosswordData.clues.across.find(clue => 
        clue.row === row && col >= clue.col && col < clue.col + clue.answer.length
      );
      
      const downClue = crosswordData.clues.down.find(clue => 
        clue.col === col && row >= clue.row && row < clue.row + clue.answer.length
      );

      if (acrossClue) {
        const pos = col - acrossClue.col;
        if (!currentPuzzle[row][col].letter) {
          currentPuzzle[row][col].letter = acrossClue.answer[pos];
          currentCell.value = acrossClue.answer[pos];
          currentCell.style.backgroundColor = '#e2e8f0';
          // Добавляем подсказку о затраченных подсказках
          const message = document.getElementById('message');
          message.textContent = 'Использована подсказка!';
          message.className = 'message';
          message.classList.add('success');
          setTimeout(() => {
            message.textContent = '';
          }, 2000);
        }
      } else if (downClue) {
        const pos = row - downClue.row;
        if (!currentPuzzle[row][col].letter) {
          currentPuzzle[row][col].letter = downClue.answer[pos];
          currentCell.value = downClue.answer[pos];
          currentCell.style.backgroundColor = '#e2e8f0';
          // Добавляем подсказку о затраченных подсказках
          const message = document.getElementById('message');
          message.textContent = 'Использована подсказка!';
          message.className = 'message';
          message.classList.add('success');
          setTimeout(() => {
            message.textContent = '';
          }, 2000);
        }
      }
    } else {
      // Сообщаем о том, что штраф уменьшен
      const message = document.getElementById('message');
      message.textContent = `Вы посмотрели рекламу! Штраф уменьшен.`;
      message.className = 'message';
      message.classList.add('success');
      setTimeout(() => {
        message.textContent = '';
      }, 2000);
    }
  } catch (error) {
    console.error('Ошибка показа рекламы:', error);
    if (forHint) hintsUsed++;
  }
}

// Показ подсказки
function showHint() {
  if (!currentCell) return;
  
  // Сначала предлагаем посмотреть рекламу за подсказку
  showAdWithReward(true);
}

// Сброс игры
function resetGame() {
  if (!confirm('Вы уверены, что хотите начать заново?')) return;
  
  // Сбрасываем все ячейки
  document.querySelectorAll('.cell input').forEach(input => {
    input.value = '';
    input.style.backgroundColor = '';
  });
  
  // Сбрасываем данные пазла
  for (let row = 0; row < crosswordData.height; row++) {
    for (let col = 0; col < crosswordData.width; col++) {
      if (currentPuzzle[row][col]) {
        currentPuzzle[row][col].letter = '';
      }
    }
  }
  
  // Сбрасываем счётчики
  score = 0;
  hintsUsed = 0;
  mistakes = 0;
  
  // Очищаем сообщение
  const message = document.getElementById('message');
  message.textContent = '';
  message.className = 'message';
  
  // Удаляем таблицу лидеров, если есть
  const existingLeaderboard = document.querySelector('.leaderboard');
  if (existingLeaderboard) {
    existingLeaderboard.remove();
  }
}

// Поделиться результатом
async function shareResult() {
  if (score === 0) {
    const message = document.getElementById('message');
    message.textContent = 'Сначала пройдите кроссворд!';
    message.className = 'message error';
    return;
  }
  
  const shareText = `Я прошёл кроссворд "Финансы и Кибербезопасность"! 🧩\nМой счёт: ${score} баллов\nОшибки: ${mistakes}\nПодсказки: ${hintsUsed}\nПопробуй и ты!`;
  
  try {
    await YandexGames.shareResult(shareText);
    
    const message = document.getElementById('message');
    message.textContent = 'Результат отправлен!';
    message.className = 'message success';
    
    setTimeout(() => {
      message.textContent = '';
    }, 3000);
  } catch (error) {
    console.error('Ошибка шаринга:', error);
    const message = document.getElementById('message');
    message.textContent = 'Ошибка при отправке результата';
    message.className = 'message error';
  }
}

// Инициализация игры
async function initGame() {
  // Сброс счётчиков
  score = 0;
  hintsUsed = 0;
  mistakes = 0;
  
  createPuzzle();
  setupEventListeners();
  displayClues();
  // Инициализация сообщения
  document.getElementById('message').textContent = '';
  
  // Инициализация SDK Яндекс Игр
  if (window.YandexGames) {
    try {
      await YandexGames.init();
      leaderboard = await YandexGames.getLeaderboard('crossword_leaderboard');
      updateLeaderboard();
    } catch (error) {
      console.error('Ошибка инициализации Яндекс SDK:', error);
    }
  }
}

// Обновление таблицы лидеров
async function updateLeaderboard() {
  if (!leaderboard) return;
  
  try {
    const userRank = await leaderboard.getUserRank();
    const entries = await leaderboard.getEntries({ quantityAround: 3, quantityTop: 3 });
    
    let leaderboardHTML = `<div class="leaderboard"><h3>Таблица лидеров</h3><ol>`;
    
    entries.forEach(entry => {
      const name = entry.player.getName();
      const score = entry.score;
      const rank = entry.rank;
      const isCurrentUser = rank === userRank.rank;
      
      leaderboardHTML += `<li class="${isCurrentUser ? 'current-user' : ''}">${rank}. ${name} - ${score} баллов</li>`;
    });
    
    leaderboardHTML += `</ol><p>Ваше место: ${userRank.rank}</p></div>`;
    
    document.querySelector('.container').insertAdjacentHTML('beforeend', leaderboardHTML);
    
  } catch (error) {
    console.error('Ошибка получения данных таблицы лидеров:', error);
  }
}

// Отчет о результате
async function reportScore() {
  if (!leaderboard) return;
  
  try {
    await YandexGames.reportScore(score);
    console.log(`Результат отправлен: ${score} баллов`);
  } catch (error) {
    console.error('Ошибка отправки результата:', error);
  }
}

// Запуск игры при загрузке страницы
window.onload = initGame;