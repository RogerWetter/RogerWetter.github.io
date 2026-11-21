(() => {
  const MIN_SIZE = 5;
  const MAX_SIZE = 200;
  const TARGET_CELL_SIZE = 16;
  const RANDOM_MIX_DENSITY = 0.15;
  const HISTORY_LIMIT = 100;
  const boardElement = document.getElementById('game-board');
  const boardViewport = document.querySelector('.game-of-life__board-scroll');
  const widthInput = document.getElementById('grid-width');
  const heightInput = document.getElementById('grid-height');
  const statusElement = document.getElementById('game-status');
  const playPauseButton = document.getElementById('play-pause');
  const stepButton = document.getElementById('step');
  const previousButton = document.getElementById('previous');
  const patternList = document.getElementById('pattern-list');
  const translate = (key, values) => window.RW_I18N?.t(key, values) || key;
  const patterns = {
    glider: {
      width: 3,
      height: 3,
      nameKey: 'gameOfLife.patternGlider',
      cells: [[0, 1], [1, 2], [2, 0], [2, 1], [2, 2]]
    },
    blinker: {
      width: 3,
      height: 1,
      nameKey: 'gameOfLife.patternBlinker',
      cells: [[0, 0], [0, 1], [0, 2]]
    },
    beacon: {
      width: 4,
      height: 4,
      nameKey: 'gameOfLife.patternBeacon',
      cells: [[0, 0], [0, 1], [1, 0], [1, 1], [2, 2], [2, 3], [3, 2], [3, 3]]
    },
    pulsar: {
      width: 13,
      height: 13,
      nameKey: 'gameOfLife.patternPulsar',
      cells: [
        ...[0, 5, 7, 12].flatMap((row) =>
          [2, 3, 4, 8, 9, 10].map((column) => [row, column])
        ),
        ...[2, 3, 4, 8, 9, 10].flatMap((row) =>
          [0, 5, 7, 12].map((column) => [row, column])
        )
      ]
    },
    gosperGun: {
      width: 36,
      height: 9,
      nameKey: 'gameOfLife.patternGosperGun',
      cells: [
        [0, 24],
        [1, 22], [1, 24],
        [2, 12], [2, 13], [2, 20], [2, 21], [2, 34], [2, 35],
        [3, 11], [3, 15], [3, 20], [3, 21], [3, 34], [3, 35],
        [4, 0], [4, 1], [4, 10], [4, 16], [4, 20], [4, 21],
        [5, 0], [5, 1], [5, 10], [5, 14], [5, 16], [5, 17], [5, 22], [5, 24],
        [6, 10], [6, 16], [6, 24],
        [7, 11], [7, 15],
        [8, 12], [8, 13]
      ]
    }
  };

  const getInitialGridSize = () => ({
    width: Math.min(MAX_SIZE, Math.max(MIN_SIZE, Math.round(boardViewport.clientWidth / TARGET_CELL_SIZE))),
    height: Math.min(MAX_SIZE, Math.max(MIN_SIZE, Math.round(boardViewport.clientHeight / TARGET_CELL_SIZE)))
  });
  const initialGridSize = getInitialGridSize();
  let width = initialGridSize.width;
  let height = initialGridSize.height;
  widthInput.value = String(width);
  heightInput.value = String(height);
  let cells = Array(width * height).fill(false);
  let generation = 0;
  let timer = null;
  let focusedIndex = 0;
  let history = [];

  const fitBoard = () => {
    const availableWidth = Math.max(0, boardViewport.clientWidth - 2);
    const availableHeight = Math.max(0, boardViewport.clientHeight - 2);
    const cellSize = Math.max(0.1, Math.min(
      TARGET_CELL_SIZE,
      availableWidth / width,
      availableHeight / height
    ));
    boardElement.style.setProperty('--cell-size', `${cellSize}px`);
  };

  const boardResizeObserver = new ResizeObserver(fitBoard);
  boardResizeObserver.observe(boardViewport);
  window.addEventListener('resize', fitBoard);

  const countAlive = () => cells.reduce((count, cell) => count + Number(cell), 0);

  const updateStatus = () => {
    statusElement.textContent = translate('gameOfLife.generation', {
      generation,
      alive: countAlive()
    });
  };

  const updateControls = () => {
    const playing = timer !== null;
    const isEmpty = countAlive() === 0;
    const playLabel = translate(playing ? 'gameOfLife.pause' : 'gameOfLife.play');

    playPauseButton.classList.toggle('is-playing', playing);
    playPauseButton.setAttribute('aria-pressed', String(playing));
    playPauseButton.setAttribute('aria-label', playLabel);
    playPauseButton.title = playLabel;
    playPauseButton.disabled = isEmpty && !playing;
    stepButton.disabled = isEmpty;
    previousButton.disabled = history.length === 0;
  };

  const getFittingPatterns = () => Object.values(patterns).filter((pattern) =>
    width >= pattern.width && height >= pattern.height
  );

  const updatePatternAvailability = () => {
    const fittingPatterns = getFittingPatterns();
    patternList.querySelectorAll('[data-pattern]').forEach((button) => {
      if (button.dataset.pattern === 'randomMix') {
        const name = translate('gameOfLife.patternRandomMix');
        const detail = translate('gameOfLife.patternRandomMixDetail');
        button.disabled = fittingPatterns.length < 2;
        button.setAttribute('aria-label', `${name}: ${detail}`);
        button.title = detail;
        return;
      }

      const pattern = patterns[button.dataset.pattern];
      const name = translate(pattern.nameKey);
      const fits = width >= pattern.width && height >= pattern.height;
      button.disabled = !fits;
      button.setAttribute('aria-label', `${name} (${pattern.width} × ${pattern.height})`);
      button.title = fits
        ? name
        : translate('gameOfLife.patternRequires', {
          width: pattern.width,
          height: pattern.height
        });
    });
  };

  const applyRandomMix = () => {
    const fittingPatterns = getFittingPatterns();
    if (fittingPatterns.length < 2) return;

    stop();
    cells = Array(width * height).fill(false);
    const targetAliveCount = Math.ceil(cells.length * RANDOM_MIX_DENSITY);
    let aliveCount = 0;
    const placeRandomPattern = (pattern) => {
      const top = Math.floor(Math.random() * (height - pattern.height + 1));
      const left = Math.floor(Math.random() * (width - pattern.width + 1));
      pattern.cells.forEach(([row, column]) => {
        const index = (top + row) * width + left + column;
        if (!cells[index]) {
          cells[index] = true;
          aliveCount += 1;
        }
      });
    };
    const randomPattern = () => fittingPatterns[
      Math.floor(Math.random() * fittingPatterns.length)
    ];

    placeRandomPattern(randomPattern());
    placeRandomPattern(randomPattern());
    while (aliveCount < targetAliveCount) {
      placeRandomPattern(randomPattern());
    }

    generation = 0;
    focusedIndex = Math.max(0, cells.findIndex(Boolean));
    history = [];
    renderBoard();
    document.getElementById('patterns-dialog').close();
  };

  const renderBoard = (restoreFocus = false) => {
    const shouldRestoreFocus = restoreFocus && boardElement.contains(document.activeElement);
    const fragment = document.createDocumentFragment();

    boardElement.style.setProperty('--grid-width', width);
    boardElement.style.setProperty('--grid-height', height);
    boardElement.setAttribute('aria-rowcount', String(height));
    boardElement.setAttribute('aria-colcount', String(width));

    cells.forEach((alive, index) => {
      const row = Math.floor(index / width) + 1;
      const column = (index % width) + 1;
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'game-of-life__cell';
      cell.dataset.index = String(index);
      cell.setAttribute('role', 'gridcell');
      cell.setAttribute('aria-pressed', String(alive));
      cell.setAttribute('aria-label', translate('gameOfLife.cell', {
        row,
        column,
        state: translate(alive ? 'gameOfLife.alive' : 'gameOfLife.dead')
      }));
      cell.tabIndex = index === focusedIndex ? 0 : -1;
      fragment.appendChild(cell);
    });

    boardElement.replaceChildren(fragment);
    fitBoard();
    updateStatus();
    updateControls();
    updatePatternAvailability();
    if (shouldRestoreFocus) {
      boardElement.querySelector(`[data-index="${focusedIndex}"]`)?.focus();
    }
  };

  const stop = () => {
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
    updateControls();
  };

  const step = () => {
    if (countAlive() === 0) {
      stop();
      return;
    }

    history.push({ cells: [...cells], generation });
    if (history.length > HISTORY_LIMIT) history.shift();

    const next = Array(cells.length).fill(false);
    for (let row = 0; row < height; row += 1) {
      for (let column = 0; column < width; column += 1) {
        let neighbors = 0;
        for (let rowOffset = -1; rowOffset <= 1; rowOffset += 1) {
          for (let columnOffset = -1; columnOffset <= 1; columnOffset += 1) {
            if (rowOffset === 0 && columnOffset === 0) continue;
            const neighborRow = row + rowOffset;
            const neighborColumn = column + columnOffset;
            if (
              neighborRow >= 0 && neighborRow < height &&
              neighborColumn >= 0 && neighborColumn < width &&
              cells[neighborRow * width + neighborColumn]
            ) {
              neighbors += 1;
            }
          }
        }

        const index = row * width + column;
        next[index] = neighbors === 3 || (cells[index] && neighbors === 2);
      }
    }

    cells = next;
    generation += 1;
    if (countAlive() === 0) stop();
    renderBoard(true);
  };

  const applyPattern = (patternName) => {
    if (patternName === 'randomMix') {
      applyRandomMix();
      return;
    }

    const pattern = patterns[patternName];
    if (width < pattern.width || height < pattern.height) return;

    stop();
    cells = Array(width * height).fill(false);
    const top = Math.floor((height - pattern.height) / 2);
    const left = Math.floor((width - pattern.width) / 2);
    pattern.cells.forEach(([row, column]) => {
      cells[(top + row) * width + left + column] = true;
    });
    generation = 0;
    focusedIndex = cells.findIndex(Boolean);
    history = [];
    renderBoard();
    document.getElementById('patterns-dialog').close();
  };

  document.getElementById('open-patterns').addEventListener('click', () => {
    updatePatternAvailability();
    document.getElementById('patterns-dialog').showModal();
  });

  patternList.addEventListener('click', (event) => {
    const button = event.target.closest('[data-pattern]');
    if (button && !button.disabled) applyPattern(button.dataset.pattern);
  });

  document.getElementById('open-settings').addEventListener('click', () => {
    widthInput.value = String(width);
    heightInput.value = String(height);
    document.getElementById('settings-dialog').showModal();
  });

  document.getElementById('open-info').addEventListener('click', () => {
    document.getElementById('info-dialog').showModal();
  });

  document.querySelectorAll('[data-close-dialog]').forEach((button) => {
    button.addEventListener('click', () => {
      document.getElementById(button.dataset.closeDialog).close();
    });
  });

  document.getElementById('apply-grid-settings').addEventListener('click', () => {
    const newWidth = widthInput.valueAsNumber;
    const newHeight = heightInput.valueAsNumber;
    const validWidth = Number.isInteger(newWidth) && newWidth >= MIN_SIZE && newWidth <= MAX_SIZE;
    const validHeight = Number.isInteger(newHeight) && newHeight >= MIN_SIZE && newHeight <= MAX_SIZE;

    widthInput.setCustomValidity(validWidth ? '' : `${MIN_SIZE}–${MAX_SIZE}`);
    heightInput.setCustomValidity(validHeight ? '' : `${MIN_SIZE}–${MAX_SIZE}`);
    if (!validWidth || !validHeight) {
      (validWidth ? heightInput : widthInput).reportValidity();
      return;
    }

    stop();
    width = newWidth;
    height = newHeight;
    cells = Array(width * height).fill(false);
    generation = 0;
    focusedIndex = 0;
    history = [];
    renderBoard();
    document.getElementById('settings-dialog').close();
  });

  stepButton.addEventListener('click', () => {
    stop();
    step();
  });

  previousButton.addEventListener('click', () => {
    stop();
    const previous = history.pop();
    if (!previous) return;
    cells = previous.cells;
    generation = previous.generation;
    focusedIndex = Math.min(focusedIndex, cells.length - 1);
    renderBoard();
  });

  playPauseButton.addEventListener('click', () => {
    if (timer !== null) {
      stop();
      return;
    }
    if (countAlive() === 0) return;

    timer = window.setInterval(step, 180);
    updateControls();
  });

  document.getElementById('clear').addEventListener('click', () => {
    stop();
    cells = Array(width * height).fill(false);
    generation = 0;
    focusedIndex = 0;
    history = [];
    renderBoard();
  });

  boardElement.addEventListener('click', (event) => {
    const cell = event.target.closest('[data-index]');
    if (!cell) return;

    stop();
    focusedIndex = Number(cell.dataset.index);
    cells[focusedIndex] = !cells[focusedIndex];
    history = [];
    renderBoard(true);
  });

  boardElement.addEventListener('keydown', (event) => {
    const cell = event.target.closest('[data-index]');
    if (!cell) return;

    const index = Number(cell.dataset.index);
    const row = Math.floor(index / width);
    const column = index % width;
    let nextIndex = index;
    if (event.key === 'ArrowUp' && row > 0) nextIndex -= width;
    else if (event.key === 'ArrowDown' && row < height - 1) nextIndex += width;
    else if (event.key === 'ArrowLeft' && column > 0) nextIndex -= 1;
    else if (event.key === 'ArrowRight' && column < width - 1) nextIndex += 1;
    else return;

    event.preventDefault();
    focusedIndex = nextIndex;
    boardElement.querySelector(`[data-index="${focusedIndex}"]`)?.focus();
  });

  window.RW_I18N?.onLanguageChange(() => {
    renderBoard();
  });
  window.addEventListener('pagehide', () => {
    stop();
    boardResizeObserver.disconnect();
    window.removeEventListener('resize', fitBoard);
  });
  renderBoard();
  window.requestAnimationFrame(() => {
    const adjustedSize = getInitialGridSize();
    if (adjustedSize.width === width && adjustedSize.height === height) return;

    width = adjustedSize.width;
    height = adjustedSize.height;
    widthInput.value = String(width);
    heightInput.value = String(height);
    cells = Array(width * height).fill(false);
    generation = 0;
    focusedIndex = 0;
    history = [];
    renderBoard();
  });
})();
