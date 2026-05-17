/**
The elves have found the encrypted code that protects the door to Santa’s workshop 🔐. The PIN has 4 digits, and it is hidden inside blocks like these:

[1++][2-][3+][<]
Write a function that deciphers the PIN from the code.

The code is made up of blocks between brackets [...] and each block generates one digit of the PIN.

A normal block has the form [nOP...], where n is a number (0-9) and after it there can be a list of (optional) operations.

The operations are applied in order to the number and are:

+ adds 1
- subtracts 1
The result is always a digit (mod 10 arithmetic), for example 9 + 1 → 0 and 0 - 1 → 9.

There is also the special block [<], which repeats the digit from the previous block.

If in the end there are fewer than 4 digits, you must return null.

🧩 Examples
decodeSantaPin('[1++][2-][3+][<]')
// "3144"

decodeSantaPin('[9+][0-][4][<]')
// "0944"

decodeSantaPin('[1+][2-]')
// null (only 2 digits)
**/
const getMod10Val = (value: number) => {
  if (value < 0) return 9;
  return value % 10;
};

const operatorsOptions = {
  add: "+",
  subtract: "-",
} as const;

const getNextVal = (prevValue: number, operator: string) => {
  switch (operator) {
    case operatorsOptions.add:
      return prevValue + 1;
    case operatorsOptions.subtract:
      return prevValue - 1;
    default:
      return prevValue;
  }
};

const minimumLength = 4;

function decodeSantaPin(code: string): string | null {
  // Code here
  const blocks = code.substring(1, code.length - 1).split("][");
  if (blocks.length < minimumLength) return null;
  return blocks.reduce<string>((acc, item, i) => {
    const [num, ...operators] = item.split("");
    if (num === "<") {
      if (typeof acc[i - 1] === "undefined") throw Error("Bad code");
      return `${acc}${acc[i - 1]}`;
    }
    const blockValue = operators.reduce<number>(
      (blockAcc, operator) => getMod10Val(getNextVal(blockAcc, operator)),
      Number(num)
    );
    return `${acc}${blockValue}`;
  }, "");
}
