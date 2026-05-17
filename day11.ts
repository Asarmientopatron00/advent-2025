/**
The Grinch wants to steal the Christmas presents from the warehouse. To do this, he needs to know which presents are not under surveillance.

The warehouse is represented as an array of strings (string[]), where each present (*) is protected if its position is next to a camera (#). Each empty space is represented with a dot (.).

Your task is to count how many presents are not under surveillance, meaning they do not have any adjacent camera (up, down, left, or right).

Keep in mind: only the 4 cardinal directions are considered "adjacent", not diagonals.

Presents in the corners or at the edges can be unguarded, as long as they do not have cameras directly next to them.
**/

type Point = [number, number];
function findUnsafeGifts(warehouse: string[]): number {
  const conventions = {
    present: "*",
    camera: "#",
  } as const;
  const getCardinalPoints = ([row, col]: Point): (string | undefined)[] => {
    const north = warehouse?.[row - 1]?.[col];
    const south = warehouse?.[row + 1]?.[col];
    const east = warehouse?.[row]?.[col + 1];
    const west = warehouse?.[row]?.[col - 1];
    return [north, south, east, west];
  };
  return warehouse.reduce<number>((acc, row, i) => {
    const rowUnguardedCount = row
      .split("")
      .filter(
        (col, j) =>
          col === conventions.present &&
          !getCardinalPoints([i, j]).some(
            (point) => point === conventions.camera
          )
      ).length;
    return acc + rowUnguardedCount;
  }, 0);
}
