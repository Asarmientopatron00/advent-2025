/**
It’s time to decorate the Christmas tree 🎄! Write a function that receives:

height → the height of the tree (number of rows).
ornament → the ornament character (for example, "o" or "@").
frequency → how often (in asterisk positions) the ornament appears.
The tree is drawn with asterisks *, but every frequency positions, the asterisk is replaced by the ornament.

The position counting starts at 1, from the top to the bottom, left to right. If frequency is 2, the ornaments appear in positions 2, 4, 6, etc.

The tree must be centered and have a one-line trunk # at the end.

🧩 Examples
drawTree(5, 'o', 2)
//     *
//    o*o
//   *o*o*
//  o*o*o*o
// *o*o*o*o*
//     #

drawTree(3, '@', 3)
//   *
//  *@*
// *@**@
//   #

drawTree(4, '+', 1)
//    +
//   +++
//  +++++
// +++++++
//    #
**/
function drawTree(height: number, ornament: string, frequency: number): string {
  // Code here
  let index = 0;
  const getSymbolToUse = (): string => {
    index++;
    if (index % frequency === 0) return ornament;
    return "*";
  };
  const getLeadingSpaces = (currentCol: number): string =>
    " ".repeat(height - currentCol - 1);
  const getTreeRow = (currentCol: number): string => {
    return (
      getLeadingSpaces(currentCol) +
      Array.from({ length: currentCol * 2 + 1 })
        .map(getSymbolToUse)
        .join("") +
      "\n"
    );
  };
  return (
    Array.from({ length: height }).reduce<string>(
      (acc, _, i) => acc + getTreeRow(i),
      ""
    ) +
    getLeadingSpaces(0) +
    "#"
  );
}
