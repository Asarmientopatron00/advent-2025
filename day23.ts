/**
Santa Claus 🎅 has to deliver presents in a town represented as a grid map.

Each cell on the map can be:

'S' → Santa's starting point (where the presents are)
'G' → House that must receive a present
'.' → Free path
'#' → Obstacle (cannot be crossed)
Santa makes independent deliveries for each present. He leaves from 'S', delivers the present to a house 'G', and immediately returns to 'S' to pick up the next one. However, for this challenge, we only want to calculate the sum of the minimum one-way distances from 'S' to each house 'G'.

🎯 Your goal
Write the function minStepsToDeliver(map) that returns the total number of steps required to reach all the houses with presents from the starting position.

Keep in mind:

You always start from the initial position 'S'.
For each present, you must calculate the minimum distance from 'S' to that house 'G'.
Obstacles ('#') cannot be crossed.
If any house with a present is unreachable, the function must return -1.
🧩 Examples

minStepsToDeliver([
  ['S', '.', 'G'],
  ['.', '#', '.'],
  ['G', '.', '.']
])
// Result: 4

/
Explanation:
- Minimum distance from S (0,0) to G (0,2): 2 steps
- Minimum distance from S (0,0) to G (2,0): 2 steps
- Total: 2 + 2 = 4

minStepsToDeliver([
  ['S', '#', 'G'],
  ['#', '#', '.'],
  ['G', '.', '.']
])
// Result: -1
// (The house at (0,2) is unreachable due to obstacles)

minStepsToDeliver([['S', 'G']])
// Result: 1
🎯 Rules

The map always contains exactly one 'S'.
There can be zero or more houses with presents ('G').
The order of deliveries doesn't matter, as each is measured independently from 'S'.
You must return the sum of the minimum one-way distances.
🧠 Hint

Calculate the shortest distance from 'S' to each 'G' (you can use a Breadth-First Search or BFS algorithm).
If any present has no possible path, the total result is -1.
**/

type Point = [number, number];
function minStepsToDeliver(map: string[][]): number {
  const BLOCK = "#";
  const START = "S";
  const GIFT = "G";
  const deltas: Point[] = [
    [0, 1],
    [0, -1],
    [1, 0],
    [-1, 0],
  ];
  const getNodeNeighbors = ([row, col]: Point) => {
    return deltas
      .map(([deltaRow, deltaCol]) => [row + deltaRow, col + deltaCol] as Point)
      .filter(([i, j]) => {
        const item = map[i]?.[j];
        return item && item !== BLOCK;
      });
  };
  let startPoint: null | Point = null;
  for (const [i, row] of map.entries()) {
    for (const [j] of row.entries()) {
      if (map[i][j] === START) {
        startPoint = [i, j];
      }
    }
  }
  if (!startPoint) return -1;
  const visited = new Set<string>();
  const queue = [startPoint];
  const distancesMap = new Map<string, number>();
  visited.add(startPoint.join("-"));
  while (queue.length) {
    const node = queue.shift();
    for (const neighbor of getNodeNeighbors(node!)) {
      const key = neighbor.join("-");
      if (!visited.has(key)) {
        visited.add(key);
        const prevNodeDistanceToStart = distancesMap.get(node.join("-")) ?? 0;
        distancesMap.set(key, prevNodeDistanceToStart + 1);
        queue.push(neighbor);
      }
    }
  }
  const giftPoints = map.reduce<Point[]>((acc, item, i) => {
    for (const [j, col] of item.entries()) {
      if (col === GIFT) {
        acc.push([i, j]);
      }
    }
    return acc;
  }, []);
  let steps = 0;
  for (const point of giftPoints) {
    const distance = distancesMap.get(point.join("-"));
    if (typeof distance === "undefined") return -1;
    steps += distance;
  }
  return steps;
}
