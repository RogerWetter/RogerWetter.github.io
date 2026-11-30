(() => {
  const MIN_SIZE = 5;
  const MAX_SIZE = 200;
  const TARGET_CELL_SIZE = 16;
  const RANDOM_MIX_DENSITY = 0.15;
  const HISTORY_LIMIT = 100;
  const REPEAT_HISTORY_LIMIT = 128;
  const boardElement = document.getElementById('game-board');
  const boardViewport = document.querySelector('.game-of-life__board-scroll');
  const widthInput = document.getElementById('grid-width');
  const heightInput = document.getElementById('grid-height');
  const wrapEdgesInput = document.getElementById('wrap-edges');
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
  let cells = new Uint8Array(width * height);
  let generation = 0;
  let timer = null;
  let focusedIndex = 0;
  let history = [];
  let wrapEdges = false;
  let stopReason = '';
  let repeatHistory = new Map();
  let repeatHistoryOrder = [];
  let renderedWidth = 0;
  let renderedHeight = 0;
  let renderedAlive = new Uint8Array(cells.length);
  let renderedFocusedIndex = -1;

  try {
    wrapEdges = window.localStorage.getItem('gameOfLife.wrapEdges') === 'true';
  } catch {
    wrapEdges = false;
  }
  wrapEdgesInput.checked = wrapEdges;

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

  const countAlive = () => {
    let count = 0;
    for (let index = 0; index < cells.length; index += 1) {
      count += cells[index];
    }
    return count;
  };

  const updateStatus = () => {
    const status = translate('gameOfLife.generation', {
      generation,
      alive: countAlive()
    });
    statusElement.textContent = stopReason
      ? `${status} · ${translate(stopReason)}`
      : status;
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

  const hashState = (state) => {
    let hash = 2166136261;
    for (let index = 0; index < state.length; index += 1) {
      hash ^= state[index];
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  };

  const statesMatch = (first, second) => {
    if (first.length !== second.length) return false;
    for (let index = 0; index < first.length; index += 1) {
      if (first[index] !== second[index]) return false;
    }
    return true;
  };

  const resetRepeatDetection = (state = cells) => {
    repeatHistory = new Map();
    repeatHistoryOrder = [];
    const hash = hashState(state);
    repeatHistory.set(hash, [state.slice()]);
    repeatHistoryOrder.push(hash);
  };

  const isRepeatedState = (state) => {
    const hash = hashState(state);
    const matchingStates = repeatHistory.get(hash);
    if (matchingStates?.some((savedState) => statesMatch(savedState, state))) {
      return true;
    }
    if (matchingStates) {
      matchingStates.push(state.slice());
    } else {
      repeatHistory.set(hash, [state.slice()]);
    }

    repeatHistoryOrder.push(hash);
    if (repeatHistoryOrder.length > REPEAT_HISTORY_LIMIT) {
      const oldestHash = repeatHistoryOrder.shift();
      const oldestStates = repeatHistory.get(oldestHash);
      if (oldestStates?.length > 1) {
        oldestStates.shift();
      } else {
        repeatHistory.delete(oldestHash);
      }
    }
    return false;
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
    stopReason = '';
    cells = new Uint8Array(width * height);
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
    resetRepeatDetection();
    renderBoard();
    document.getElementById('patterns-dialog').close();
  };

  const renderBoard = (restoreFocus = false) => {
    const shouldRestoreFocus = restoreFocus && boardElement.contains(document.activeElement);

    boardElement.style.setProperty('--grid-width', width);
    boardElement.style.setProperty('--grid-height', height);
    boardElement.setAttribute('aria-rowcount', String(height));
    boardElement.setAttribute('aria-colcount', String(width));

    if (renderedWidth !== width || renderedHeight !== height || boardElement.childElementCount !== cells.length) {
      const fragment = document.createDocumentFragment();
      for (let index = 0; index < cells.length; index += 1) {
        const row = Math.floor(index / width) + 1;
        const column = (index % width) + 1;
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'game-of-life__cell';
        cell.dataset.index = String(index);
        cell.setAttribute('role', 'gridcell');
        cell.setAttribute('aria-pressed', 'false');
        cell.setAttribute('aria-label', translate('gameOfLife.cell', {
          row,
          column,
          state: translate('gameOfLife.dead')
        }));
        cell.tabIndex = index === focusedIndex ? 0 : -1;
        fragment.appendChild(cell);
      }
      boardElement.replaceChildren(fragment);
      renderedWidth = width;
      renderedHeight = height;
      renderedAlive = new Uint8Array(cells.length);
    }

    for (let index = 0; index < cells.length; index += 1) {
      const alive = cells[index] ? 1 : 0;
      if (renderedAlive[index] === alive) continue;
      renderedAlive[index] = alive;
      const cell = boardElement.children[index];
      const row = Math.floor(index / width) + 1;
      const column = (index % width) + 1;
      cell.setAttribute('aria-pressed', String(Boolean(alive)));
      cell.setAttribute('aria-label', translate('gameOfLife.cell', {
        row,
        column,
        state: translate(alive ? 'gameOfLife.alive' : 'gameOfLife.dead')
      }));
    }

    if (renderedFocusedIndex !== focusedIndex) {
      if (renderedFocusedIndex >= 0 && renderedFocusedIndex < cells.length) {
        boardElement.children[renderedFocusedIndex].tabIndex = -1;
      }
      if (focusedIndex >= 0 && focusedIndex < cells.length) {
        boardElement.children[focusedIndex].tabIndex = 0;
      }
      renderedFocusedIndex = focusedIndex;
    }
    fitBoard();
    updateStatus();
    updateControls();
    updatePatternAvailability();
    if (shouldRestoreFocus) {
      boardElement.querySelector(`[data-index="${focusedIndex}"]`)?.focus();
    }
  };

  const stop = (reason = '') => {
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
    stopReason = reason;
    updateStatus();
    updateControls();
  };

  const step = () => {
    if (countAlive() === 0) {
      stopReason = '';
      stop();
      return;
    }

    history.push({ cells: cells.slice(), generation });
    if (history.length > HISTORY_LIMIT) history.shift();

    const neighbors = new Uint16Array(cells.length);
    for (let index = 0; index < cells.length; index += 1) {
      if (!cells[index]) continue;
      const row = Math.floor(index / width);
      const column = index % width;
      for (let rowOffset = -1; rowOffset <= 1; rowOffset += 1) {
        for (let columnOffset = -1; columnOffset <= 1; columnOffset += 1) {
          if (rowOffset === 0 && columnOffset === 0) continue;
          const neighborRow = wrapEdges
            ? (row + rowOffset + height) % height
            : row + rowOffset;
          const neighborColumn = wrapEdges
            ? (column + columnOffset + width) % width
            : column + columnOffset;
          if (
            neighborRow >= 0 && neighborRow < height &&
            neighborColumn >= 0 && neighborColumn < width
          ) {
            neighbors[neighborRow * width + neighborColumn] += 1;
          }
        }
      }
    }

    const next = new Uint8Array(cells.length);
    for (let index = 0; index < cells.length; index += 1) {
      next[index] = neighbors[index] === 3 || (cells[index] && neighbors[index] === 2);
    }

    cells = next;
    generation += 1;
    stopReason = '';
    if (countAlive() === 0) {
      stop();
    } else if (isRepeatedState(cells)) {
      stop('gameOfLife.repeated');
    } else {
      stopReason = '';
      updateStatus();
    }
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
    stopReason = '';
    cells = new Uint8Array(width * height);
    const top = Math.floor((height - pattern.height) / 2);
    const left = Math.floor((width - pattern.width) / 2);
    pattern.cells.forEach(([row, column]) => {
      cells[(top + row) * width + left + column] = true;
    });
    generation = 0;
    focusedIndex = cells.findIndex(Boolean);
    history = [];
    resetRepeatDetection();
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
    wrapEdgesInput.checked = wrapEdges;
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
    const sizeChanged = newWidth !== width || newHeight !== height;
    wrapEdges = wrapEdgesInput.checked;
    try {
      window.localStorage.setItem('gameOfLife.wrapEdges', String(wrapEdges));
    } catch {
      // The setting can still be applied for this page when storage is unavailable.
    }

    if (sizeChanged) {
      width = newWidth;
      height = newHeight;
      cells = new Uint8Array(width * height);
      generation = 0;
      focusedIndex = 0;
      history = [];
    }
    stopReason = '';
    resetRepeatDetection();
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
    cells = previous.cells.slice();
    generation = previous.generation;
    focusedIndex = Math.min(focusedIndex, cells.length - 1);
    stopReason = '';
    resetRepeatDetection();
    renderBoard();
  });

  playPauseButton.addEventListener('click', () => {
    if (timer !== null) {
      stop();
      return;
    }
    if (countAlive() === 0) return;

    stopReason = '';
    updateStatus();
    timer = window.setInterval(step, 180);
    updateControls();
  });

  document.getElementById('clear').addEventListener('click', () => {
    stop();
    stopReason = '';
    cells = new Uint8Array(width * height);
    generation = 0;
    focusedIndex = 0;
    history = [];
    resetRepeatDetection();
    renderBoard();
  });

  boardElement.addEventListener('click', (event) => {
    const cell = event.target.closest('[data-index]');
    if (!cell) return;

    stop();
    focusedIndex = Number(cell.dataset.index);
    cells[focusedIndex] = cells[focusedIndex] ? 0 : 1;
    history = [];
    stopReason = '';
    resetRepeatDetection();
    renderBoard(true);
  });

  boardElement.addEventListener('keydown', (event) => {
    const cell = event.target.closest('[data-index]');
    if (!cell) return;

    const index = Number(cell.dataset.index);
    const row = Math.floor(index / width);
    const column = index % width;
    let nextIndex = index;
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return;

    if (event.key === 'ArrowUp') {
      nextIndex = wrapEdges
        ? ((row - 1 + height) % height) * width + column
        : row > 0 ? index - width : index;
    } else if (event.key === 'ArrowDown') {
      nextIndex = wrapEdges
        ? ((row + 1) % height) * width + column
        : row < height - 1 ? index + width : index;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = wrapEdges
        ? row * width + (column - 1 + width) % width
        : column > 0 ? index - 1 : index;
    } else if (event.key === 'ArrowRight') {
      nextIndex = wrapEdges
        ? row * width + (column + 1) % width
        : column < width - 1 ? index + 1 : index;
    }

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
  resetRepeatDetection();
  renderBoard();
  window.requestAnimationFrame(() => {
    const adjustedSize = getInitialGridSize();
    if (adjustedSize.width === width && adjustedSize.height === height) return;

    width = adjustedSize.width;
    height = adjustedSize.height;
    widthInput.value = String(width);
    heightInput.value = String(height);
    cells = new Uint8Array(width * height);
    generation = 0;
    focusedIndex = 0;
    history = [];
    stopReason = '';
    resetRepeatDetection();
    renderBoard();
  });
})();
