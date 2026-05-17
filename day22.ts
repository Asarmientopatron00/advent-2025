/**
Santa Claus 🎅 is testing a new sleigh simulator inside a maze in the workshop. The maze is represented as a matrix of characters.

Your task is to implement a function that determines if it is possible to reach the exit (E) starting from the initial position (S).

Maze rules:

S: Santa's initial position.
E: Maze exit.
.: Free path.
#: Wall (blocks the path).
Allowed movements: up, down, left, and right.
There is only one S and one E.
canEscape([
  ['S', '.', '#', '.'],
  ['#', '.', '#', '.'],
  ['.', '.', '.', '.'],
  ['#', '#', '#', 'E']
])
// → true

canEscape([
  ['S', '#', '#'],
  ['.', '#', '.'],
  ['.', '#', 'E']
])
// → false

canEscape([
  ['S', 'E']
])
// → true

canEscape([
  ['S', '.', '.', '.', '.'],
  ['#', '#', '#', '#', '.'],
  ['.', '.', '.', '.', '.'],
  ['.', '#', '#', '#', '#'],
  ['.', '.', '.', '.', 'E']
])
// → true

canEscape([
  ['S', '.', '.'],
  ['.', '.', '.'],
  ['#', '#', '#'],
  ['.', '.', 'E']
])
// → false
Things to keep in mind:

You don't need to return the path, just if it is possible to arrive.
Santa cannot leave the boundaries of the maze.
You can pass through the same cell multiple times.
Tip: This problem can be solved in several ways, but search algorithms like BFS (Breadth-First Search) or DFS (Depth-First Search) are ideal for these types of challenges.
**/

type Point = [number, number];
function canEscape(maze: string[][]): boolean {
  // First idea (4 stars)
  const conventions = {
    start: "S",
    exit: "E",
    block: "#",
  };
  let startPoint: null | Point = null;
  let exitPoint: null | Point = null;
  maze.forEach((row, i) =>
    row.forEach((col, j) => {
      if (col === conventions.start) {
        startPoint = [i, j];
      }
      if (col === conventions.exit) {
        exitPoint = [i, j];
      }
    })
  );
  if (!exitPoint || !startPoint) return false;
  const movementsMap: Record<string, Point> = {
    up: [-1, 0],
    down: [1, 0],
    left: [0, -1],
    right: [0, 1],
  };
  const visitedNodes = new Set();
  visitedNodes.add(startPoint.join("-"));
  const getItemInMaze = ([row, col]: Point) => maze[row]?.[col];
  const getNodeAdjacentNodes = ([row, col]: Point) => {
    return Object.values(movementsMap).reduce<Point[]>(
      (acc, [deltaRow, deltaCol]) => {
        const newPoint: Point = [deltaRow + row, deltaCol + col];
        const item = getItemInMaze(newPoint);
        if (item && item !== conventions.block) {
          acc.push(newPoint);
        }
        return acc;
      },
      []
    );
  };
  const traverseFromPoint = (point: Point) => {
    const neighbors = getNodeAdjacentNodes(point);
    if (
      neighbors.some((neighbor) => getItemInMaze(neighbor) === conventions.exit)
    )
      return true;
    for (const neighbor of neighbors) {
      const key = neighbor.join("-");
      if (!visitedNodes.has(key)) {
        visitedNodes.add(key);
        const childRes = traverseFromPoint(neighbor);
        if (childRes) return true;
      }
    }
    return false;
  };
  return traverseFromPoint(startPoint);
  // Second idea (3 stars)
  // const conventions = {
  //   start: "S",
  //   exit: "E",
  //   block: "#",
  // };
  // let startPoint: null | Point = null;
  // let exitPoint: null | Point = null;
  // maze.forEach((row, i) =>
  //   row.forEach((col, j) => {
  //     if (col === conventions.start) {
  //       startPoint = [i, j];
  //     }
  //     if (col === conventions.exit) {
  //       exitPoint = [i, j];
  //     }
  //   })
  // );
  // if (!exitPoint || !startPoint) return false;
  // const movementsMap: Record<string, Point> = {
  //   up: [-1, 0],
  //   down: [1, 0],
  //   left: [0, -1],
  //   right: [0, 1],
  // };
  // const visitedNodes = new Set();
  // visitedNodes.add(startPoint.join("-"));
  // const getItemInMaze = ([row, col]: Point) => maze[row]?.[col];
  // const currentPath: Point[] = [startPoint];
  // const getNodeNextNonVisitedNeighbor = ([row, col]: Point) => {
  //   return Object.values(movementsMap)
  //     .map(([deltaRow, deltaCol]) => [row + deltaRow, col + deltaCol] as Point)
  //     .find((newPoint) => {
  //       const key = newPoint.join("-");
  //       const item = getItemInMaze(newPoint);
  //       if (item && item !== conventions.block && !visitedNodes.has(key)) {
  //         visitedNodes.add(key);
  //         return true;
  //       }
  //       return false;
  //     });
  // };
  // while (true) {
  //   if (currentPath.length === 0) break;
  //   const nextPoint = getNodeNextNonVisitedNeighbor(currentPath.at(-1)!);
  //   if (!nextPoint) {
  //     currentPath.pop();
  //     continue;
  //   }
  //   const item = getItemInMaze(nextPoint);
  //   if (item === conventions.exit) return true;
  //   currentPath.push(nextPoint);
  // }
  // return false;
}
