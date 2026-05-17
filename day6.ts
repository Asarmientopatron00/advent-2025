/**
In Santa's workshop, the elves have found a mountain of magical gloves completely disorganized. Each glove is described by two values:

hand: indicates whether it is a left glove (L) or a right glove (R)
color: the color of the glove (string)
Your task is to help them match gloves: A valid pair is a left glove and a right glove of the same color.

You must return a list with the colors of all the pairs found. Keep in mind that there can be several pairs of the same color.

🧩 Examples
const gloves = [
  { hand: 'L', color: 'red' },
  { hand: 'R', color: 'red' },
  { hand: 'R', color: 'green' },
  { hand: 'L', color: 'blue' },
  { hand: 'L', color: 'green' }
]

matchGloves(gloves)
// ["red", "green"]

const gloves2 = [
  { hand: 'L', color: 'gold' },
  { hand: 'R', color: 'gold' },
  { hand: 'L', color: 'gold' },
  { hand: 'L', color: 'gold' },
  { hand: 'R', color: 'gold' }
]

matchGloves(gloves2)
// ["gold", "gold"]

const gloves3 = [
  { hand: 'L', color: 'red' },
  { hand: 'R', color: 'green' },
  { hand: 'L', color: 'blue' }
]

matchGloves(gloves3)
// []
**/
type Glove = { hand: "L" | "R"; color: string };
type GloveCount = { left: number; right: number };

function matchGloves(gloves: Glove[]): string[] {
  // Code here

  // ------------------ First idea (4 stars) ------------------ //
  // const usedGlovesIndexes: number[] = [];
  // const getGlovePairIndex = (glove: Glove, gloveOptions: Glove[]) => {
  //   return gloveOptions.findIndex((gloveOption, i) => {
  //     if (usedGlovesIndexes.includes(i)) return false;
  //     if (glove.hand !== gloveOption.hand && glove.color === gloveOption.color)
  //       return true;
  //     return false;
  //   });
  // };
  // return gloves.reduce<string[]>((acc, item, i) => {
  //   if (usedGlovesIndexes.includes(i)) return acc;
  //   const glovePairIndex = getGlovePairIndex(item, gloves);
  //   if (glovePairIndex !== -1) {
  //     usedGlovesIndexes.push(glovePairIndex);
  //     acc.push(item.color);
  //   }
  //   usedGlovesIndexes.push(i);
  //   return acc;
  // }, []);

  // ------------------ Second idea (4 stars) ------------------ //
  // const colors: string[] = [];
  // const getColorPairs = (color: string): number => {
  //   const leftHandGloves = gloves.filter(
  //     (glove) => glove.color === color && glove.hand === "L"
  //   );
  //   const rightHandGloves = gloves.filter(
  //     (glove) => glove.color === color && glove.hand === "R"
  //   );
  //   return Math.min(leftHandGloves.length, rightHandGloves.length);
  // };
  // gloves.forEach((glove) => {
  //   if (colors.includes(glove.color)) return;
  //   colors.push(
  //     ...Array.from({ length: getColorPairs(glove.color) }).map(
  //       () => glove.color
  //     )
  //   );
  // });
  // return colors;

  // ------------------ Third idea (4 stars) ------------------ //
  // const getColorPairs = (color: string): number => {
  //   const leftHandGloves = gloves.filter(
  //     (glove) => glove.color === color && glove.hand === "L"
  //   );
  //   const rightHandGloves = gloves.filter(
  //     (glove) => glove.color === color && glove.hand === "R"
  //   );
  //   return Math.min(leftHandGloves.length, rightHandGloves.length);
  // };
  // const colorsSet = new Set(gloves.map(({ color }) => color));
  // return Array.from(colorsSet).reduce<string[]>(
  //   (acc, color) => [
  //     ...acc,
  //     ...Array.from({ length: getColorPairs(color) }).map(() => color),
  //   ],
  //   []
  // );

  // ------------------ Fourth idea (5 stars) ------------------ //
  const initialGloveCount: GloveCount = { left: 0, right: 0 };
  const colorsMap = new Map<string, GloveCount>();
  gloves.forEach(({ color, hand }) => {
    const mapValue = colorsMap.get(color) ?? { ...initialGloveCount };
    if (hand === "L") mapValue.left++;
    else mapValue.right++;
    colorsMap.set(color, mapValue);
  });
  return Array.from(colorsMap).reduce<string[]>(
    (acc, [color, { left, right }]) => [
      ...acc,
      ...Array(Math.min(left, right)).fill(color),
    ],
    []
  );
}
