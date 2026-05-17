/**
The Christmas lights panel 🎄✨ in the workshop has been a total success. But the elves want to go one step further: now they want to detect whether there is a line of 4 lights of the same color also on a diagonal.

The panel is still a matrix where each cell can be:

'.' → light off
'R' → red light
'G' → green light
Now your function must return true if there is a line of 4 lights of the same color that are on and aligned, whether horizontally ↔, vertically ↕ or diagonally ↘↙.

hasFourInARow([
  ['R', '.', '.', '.'],
  ['.', 'R', '.', '.'],
  ['.', '.', 'R', '.'],
  ['.', '.', '.', 'R']
])
// true → there are 4 red lights in a ↘ diagonal

hasFourInARow([
  ['.', '.', '.', 'G'],
  ['.', '.', 'G', '.'],
  ['.', 'G', '.', '.'],
  ['G', '.', '.', '.']
])
// true → there are 4 green lights in a ↙ diagonal

hasFourInARow([
  ['R', 'R', 'R', 'R'],
  ['G', 'G', '.', '.'],
  ['.', '.', '.', '.'],
  ['.', '.', '.', '.']
])
// true → there are 4 red lights in a horizontal line

hasFourInARow([
  ['R', 'G', 'R'],
  ['G', 'R', 'G'],
  ['G', 'R', 'G']
])
// false → there are no 4 consecutive lights of the same color
**/

function hasFourInARow(board: string[][]): boolean {
  const rowsLength = board.length;
  const columnsLength = board[0]?.length ?? 0;
  const winLength = 4;
  const validValues = ["G", "R"];
  const horizontalCheck = () => {
    let rowConsecutiveCount = 1;
    for (let i = 0; i < rowsLength; i++) {
      for (let j = 1; j < columnsLength; j++) {
        const prevCell = board[i][j - 1];
        const currentCell = board[i][j];
        if (!validValues.includes(currentCell) || prevCell !== currentCell) {
          rowConsecutiveCount = 1;
          continue;
        }
        rowConsecutiveCount++;
        if (rowConsecutiveCount >= winLength) return true;
      }
    }
    return false;
  };
  const verticalCheck = () => {
    let columnConsecutiveCount = 1;
    for (let j = 0; j < columnsLength; j++) {
      for (let i = 1; i < rowsLength; i++) {
        const prevCell = board[i - 1][j];
        const currentCell = board[i][j];
        if (!validValues.includes(currentCell) || prevCell !== currentCell) {
          columnConsecutiveCount = 1;
          continue;
        }
        columnConsecutiveCount++;
        if (columnConsecutiveCount >= winLength) return true;
      }
    }
    return false;
  };
  const diagonalCheck = () => {
    for (let z = rowsLength - winLength; z >= winLength - rowsLength; z--) {
      let descendingDiagonalConsecutiveCount = 1;
      let i = Math.max(z, 0);
      let j = i - z;
      let lastValue = board[i][j];
      while (true) {
        if (i >= rowsLength || j >= columnsLength) break;
        i++;
        j = i - z;
        const currentCell = board[i]?.[j];
        if (!validValues.includes(currentCell) || lastValue !== currentCell) {
          lastValue = currentCell;
          descendingDiagonalConsecutiveCount = 1;
          continue;
        }
        lastValue = currentCell;
        descendingDiagonalConsecutiveCount++;
        if (descendingDiagonalConsecutiveCount >= winLength) return true;
      }
    }
    for (
      let z = rowsLength + columnsLength - winLength - 1;
      z >= winLength - 1;
      z--
    ) {
      let ascendingDiagonalCount = 1;
      let i = Math.min(z, rowsLength - 1);
      let j = z - i;
      let lastValue = board[i][j];
      while (true) {
        if (i < 0 || j >= columnsLength) break;
        i--;
        j = z - i;
        const currentCell = board[i]?.[j];
        if (!validValues.includes(currentCell) || lastValue !== currentCell) {
          lastValue = currentCell;
          ascendingDiagonalCount = 1;
          continue;
        }
        lastValue = currentCell;
        ascendingDiagonalCount++;
        if (ascendingDiagonalCount >= winLength) return true;
      }
    }
    return false;
  };
  return horizontalCheck() || verticalCheck() || diagonalCheck();
}
