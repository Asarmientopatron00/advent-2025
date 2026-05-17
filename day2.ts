/**
Santa's factory has started to receive the toy production list.
Each line indicates which toy must be manufactured and how many units.

The elves, as always, have messed things up: they wrote down some toys with quantities that don't make any sense.

You have a list of objects with this structure:

toy: the name of the toy (string)
quantity: how many units must be manufactured (number)
Your task is to write a function that takes this list and returns an array of strings with:

Each toy repeated as many times as indicated by quantity
In the same order in which they appear in the original list
Ignoring toys with invalid quantities (less than or equal to 0, or not a number)
🧩 Examples
const production1 = [
  { toy: 'car', quantity: 3 },
  { toy: 'doll', quantity: 1 },
  { toy: 'ball', quantity: 2 }
]

const result1 = manufactureGifts(production1)
console.log(result1)
// ['car', 'car', 'car', 'doll', 'ball', 'ball']
**/
function manufactureGifts(
  giftsToProduce: Array<{ toy: string; quantity: number }>
): string[] {
  // Code here
  return giftsToProduce.flatMap(({ toy, quantity }) => {
    if (!isNaN(quantity) && quantity > 0) return Array(quantity).fill(toy);
    return [];
  });
}
