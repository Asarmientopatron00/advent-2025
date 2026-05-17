/**
Simulate the path of a gift inside a factory and return how it ends. To do this, you must create a function runFactory(factory).

factory is a string[] where each cell can be:

> < ^ v movements
. correct exit
Keep in mind that all rows have the same length and that there will be no other symbols.

The gift always starts at position (0,0) (top left). At each step it reads the current cell and moves according to the direction. If it reaches a cell with a dot (.) it means it has correctly exited the factory.

Result

Return one of these values:

'completed' if it reaches a .
'loop' if it visits a position twice
'broken' if it goes outside the board
Examples

runFactory([
  '>>.'
]) // 'completed'

runFactory([
  '>>>'
]) // 'broken'

runFactory([
  '>><'
]) // 'loop'

runFactory([
  '>>v',
  '..<'
]) // 'completed'

runFactory([
  '>>v',
  '<<<'
]) // 'broken'

runFactory([
  '>v.',
  '^..'
]) // 'completed'

runFactory([
  'v.',
  '^.'
]) // 'loop'
**/

type Factory = string[];
type Result = "completed" | "broken" | "loop";

type Position = [number, number];
const exitSymbol = ".";
const deltas: Record<string, Position> = {
  ">": [0, 1],
  "<": [0, -1],
  "^": [-1, 0],
  v: [1, 0],
};
const initialPosition: Position = [0, 0];
function runFactory(factory: Factory): Result {
  const visitedPositions = new Map<string, number>();
  visitedPositions.set(String(initialPosition), 0);
  let currentPosition: Position = [...initialPosition];
  const getNewPosition = ([row, col]: Position, move: string): Position => {
    const [deltaRow, deltaCol] = deltas[move] ?? [0, 0];
    return [row + deltaRow, col + deltaCol];
  };
  const getFactoryEquivalentPosition = ([row, col]: Position) =>
    factory[row]?.[col];
  while (true) {
    const charInFactory = getFactoryEquivalentPosition(currentPosition);
    currentPosition = getNewPosition(currentPosition, charInFactory);
    const newCharInFactory = getFactoryEquivalentPosition(currentPosition);
    if (!newCharInFactory) return "broken";
    if (newCharInFactory === exitSymbol) return "completed";
    const mapKey = String(currentPosition);
    const positionVisitedCount = visitedPositions.get(mapKey) ?? 0;
    if (positionVisitedCount > 0) return "loop";
    visitedPositions.set(mapKey, positionVisitedCount + 1);
  }
}
