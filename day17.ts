/**
At the North Pole, they’ve set up a panel of Christmas lights 🎄✨ to decorate the workshop. Each light can be on with a color, or off.

The panel is represented as a matrix where each cell can be:

'.' → light off
'R' → red light
'G' → green light
The elves want to know if there is a line of winLength lights of the same color that are on and aligned on the panel (only horizontal ↔ or vertical ↕). Lights that are off ('.') don’t count.

hasFourLights([
  ['.', '.', '.', '.', '.'],
  ['R', 'R', 'R', 'R', '.'],
  ['G', 'G', '.', '.', '.']
])
// true → there are 4 red lights horizontally

hasFourLights([
  ['.', 'G', '.', '.'],
  ['.', 'G', '.', '.'],
  ['.', 'G', '.', '.'],
  ['.', 'G', '.', '.']
])
// true → there are 4 green lights vertically

hasFourLights([
  ['R', 'G', 'R'],
  ['G', 'R', 'G'],
  ['G', 'R', 'G']
])
// false → there are no 4 lights of the same color in a row
Note: The board can be any size. No diagonals.
**/

function hasFourLights(board: string[][]): boolean {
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
  return horizontalCheck() || verticalCheck();
}
