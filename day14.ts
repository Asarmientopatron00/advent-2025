/**
At the North Pole, the elves have simplified their storage system to avoid mistakes.
They now keep the presents in a magical object with limited depth, where each value appears only once.

Santa needs a quick way to know which path of keys he must follow to find a specific present.

Your task is to write a function that, given an object and a value, returns the array of keys that must be traversed to reach that value.

Rules:

The object has at most 3 levels of depth.
The value to search for appears at most once.
The object only contains other objects and primitive values (strings, numbers, booleans).
If the value does not exist, return an empty array.
Examples:

const workshop = {
  storage: {
    shelf: {
      box1: 'train',
      box2: 'switch'
    },
    box: 'car'
  },
  gift: 'doll'
}

findGiftPath(workshop, 'train')
// ➜ ['storage', 'shelf', 'box1']

findGiftPath(workshop, 'switch')
// ➜ ['storage', 'shelf', 'box2']

findGiftPath(workshop, 'car')
// ➜ ['storage', 'box']

findGiftPath(workshop, 'doll')
// ➜ ['gift']

findGiftPath(workshop, 'plane')
// ➜ []
**/

type Gift = string | number | boolean;
type Workshop = Record<string, any>;
type Path = string[];

function findGiftPath(workshop: Workshop, gift: Gift): Path {
  const isRecord = (object: unknown): object is Record<string, object | Gift> =>
    !!object && typeof object === "object" && !Array.isArray(object);
  const getPathToValue = (
    object: Record<string, object | Gift>,
    prevArrayPath: string[] = []
  ): string[] => {
    for (const [key, value] of Object.entries(object)) {
      if (value === gift) return [...prevArrayPath, key];
      if (isRecord(value)) {
        const childPath = getPathToValue(value, [...prevArrayPath, key]);
        if (childPath.length) return childPath;
      }
    }
    return [];
  };
  return getPathToValue(workshop);
}
