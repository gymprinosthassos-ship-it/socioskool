export interface PlacedWord {
  word: string;
  hint: string;
  cells: [number, number][];
}

export interface GeneratedWordSearch {
  grid: string[][];
  placed: PlacedWord[];
}

const GREEK_FILLERS = 'ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ';

/**
 * Generates a deterministic 12x12 Greek wordsearch grid for a module's 5 words.
 * Guarantees zero letter overwrites across all horizontal and vertical placements.
 */
export function generateModuleWordSearch(
  items: readonly { word: string; hint: string }[],
  size = 12
): GeneratedWordSearch {
  const grid: string[][] = Array.from({ length: size }, () => Array(size).fill(''));
  const placed: PlacedWord[] = [];

  items.forEach((item, idx) => {
    const cleanWord = item.word.toUpperCase().replace(/\s+/g, '');
    const horizontal = idx % 2 === 0;
    let chosenCells: [number, number][] | null = null;

    if (horizontal) {
      for (let rAttempt = 0; rAttempt < size && !chosenCells; rAttempt++) {
        const row = (idx * 3 + rAttempt) % size;
        for (let cAttempt = 0; cAttempt <= size - cleanWord.length && !chosenCells; cAttempt++) {
          const startCol = (idx + cAttempt) % (size - cleanWord.length + 1);
          let ok = true;
          for (let c = 0; c < cleanWord.length; c++) {
            const existing = grid[row][startCol + c];
            if (existing !== '' && existing !== cleanWord[c]) {
              ok = false;
              break;
            }
          }
          if (ok) {
            chosenCells = Array.from({ length: cleanWord.length }, (_, c) => [row, startCol + c]);
          }
        }
      }
    } else {
      for (let cAttempt = 0; cAttempt < size && !chosenCells; cAttempt++) {
        const col = (size - 1 - ((idx * 2 + cAttempt) % size) + size) % size;
        for (let rAttempt = 0; rAttempt <= size - cleanWord.length && !chosenCells; rAttempt++) {
          const startRow = (1 + rAttempt) % (size - cleanWord.length + 1);
          let ok = true;
          for (let r = 0; r < cleanWord.length; r++) {
            const existing = grid[startRow + r][col];
            if (existing !== '' && existing !== cleanWord[r]) {
              ok = false;
              break;
            }
          }
          if (ok) {
            chosenCells = Array.from({ length: cleanWord.length }, (_, r) => [startRow + r, col]);
          }
        }
      }
    }

    if (chosenCells) {
      chosenCells.forEach(([r, c], i) => {
        grid[r][c] = cleanWord[i];
      });
      placed.push({ word: cleanWord, hint: item.hint, cells: chosenCells });
    }
  });

  // Deterministic filler letters
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c] === '') {
        grid[r][c] = GREEK_FILLERS[(r * 7 + c * 11 + 3) % GREEK_FILLERS.length];
      }
    }
  }

  return { grid, placed };
}
