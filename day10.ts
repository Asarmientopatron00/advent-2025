/**
🎄 Depth of Christmas Magic
At the North Pole, Santa Claus is reviewing the magical letters 📩✨ he receives from children all over the world. These letters use an ancient Christmas language in which the brackets [ and ] represent the intensity of the wish.

The deeper the nesting of the brackets, the stronger the wish. Your mission is to find out the maximum depth at which the [] are nested.

But be careful! Some letters may be poorly written. If the brackets are not properly balanced (if one closes before it opens, there are extra closing brackets, or closing brackets are missing), the letter is invalid and you must return -1.

maxDepth('[]') // -> 1
maxDepth('[[]]') // -> 2
maxDepth('[][]') // -> 1
maxDepth('[[][]]') // -> 2
maxDepth('[[[]]]') // -> 3
maxDepth('[][[]][]') // -> 2

maxDepth('][') // -> -1 (closes before opening)
maxDepth('[[[') // -> -1 (missing closing brackets)
maxDepth('[]]]') // -> -1 (extra closing brackets)
maxDepth('[][][') // -> -1 (one remains unclosed)
**/

function maxDepth(s: string): number {
  // ------------ First idea (2 stars) (I think this is beautiful) ------------ //
  // const processChar = (char: string, currentDepth: number): number => {
  //   if (!char) return currentDepth;
  //   const processedChar = char.replace(/\[]/g, "");
  //   const newDepth = currentDepth + 1;
  //   if (!processedChar) return newDepth;
  //   if (processedChar.at(0) !== "[" || processedChar.at(-1) !== "]") {
  //     return -1;
  //   }
  //   return processChar(processedChar, newDepth);
  // };
  // return processChar(s, 0);

  // ------------ Second idea (5 stars) ------------ //
  const charMap: Record<string, number> = {
    "[": 1,
    "]": -1,
  };
  let currentDepth = 0;
  let maxFoundDepth = 0;
  for (const char of s) {
    currentDepth += charMap[char] ?? 0;
    if (currentDepth < 0) return -1;
    maxFoundDepth = Math.max(maxFoundDepth, currentDepth);
  }
  return currentDepth === 0 ? maxFoundDepth : -1;
}
