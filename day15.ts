/**
ChatGPT has arrived at the North Pole and the elf Sam Elfman is working on a gift and children management application.

To improve the presentation, he wants to create a drawTable function that receives an array of objects and turns it into a text table.

The drawn table must have:

A header with column letters (A, B, C…).
The content of the table is the values of the objects.
The values must be left-aligned.
The fields always leave one space on the left.
The fields leave on the right the space needed to align the box.
The function receives a second parameter sortBy that indicates the name of the field by which the rows must be sorted. The order will be ascending alphabetical if the values are strings and ascending numeric if they are numbers.

Check the example to see how you should draw the table:

drawTable(
  [
    { name: 'Charlie', city: 'New York' },
    { name: 'Alice', city: 'London' },
    { name: 'Bob', city: 'Paris' }
  ],
  'name'
)
// +---------+----------+
// | A       | B        |
// +---------+----------+
// | Alice   | London   |
// | Bob     | Paris    |
// | Charlie | New York |
// +---------+----------+

drawTable(
  [
    { gift: 'Book', quantity: 5 },
    { gift: 'Music CD', quantity: 1 },
    { gift: 'Doll', quantity: 10 }
  ],
  'quantity'
)
// +----------+----+
// | A        | B  |
// +----------+----+
// | Music CD | 1  |
// | Book     | 5  |
// | Doll     | 10 |
// +----------+----+
**/

type Data = Array<Record<string, string | number>>;
type SortBy = string;

function drawTable(data: Data, sortBy: SortBy): string {
  type ContentConfig = {
    fillSymbol: string;
    separator: string;
  };
  type Section = {
    values: Record<string, string | number>[];
    config: ContentConfig;
  };
  const objectKeys = Object.keys(data[0] ?? {});
  const getRowRecord = (valueCallback: (index: number) => string) =>
    objectKeys.reduce<Record<string, string>>((acc, item, i) => {
      acc[item] = valueCallback(i);
      return acc;
    }, {});
  const getCellContent = (
    content: string,
    length: number,
    fillSymbol: string = " ",
    separator: string = "|"
  ) => separator + fillSymbol + content.padEnd(length, fillSymbol) + fillSymbol;
  const calculateColumnWidths = (data: Data): Map<string, number> => {
    const widths = new Map<string, number>();
    data.forEach((row) => {
      objectKeys.forEach((key) => {
        const valueLength = String(row[key]).length;
        const current = widths.get(key) ?? 0;
        widths.set(key, Math.max(current, valueLength));
      });
    });
    return widths;
  };
  const getRowContent = (
    { fillSymbol, separator }: ContentConfig,
    value: Record<string, string | number>
  ) =>
    objectKeys
      .map((key) =>
        getCellContent(
          String(value[key]),
          colsMaxLength.get(key) ?? 0,
          fillSymbol,
          separator
        )
      )
      .join("") + separator;
  const getSectionContent = (
    config: ContentConfig,
    values: Record<string, string | number>[]
  ) => {
    const sectionContent: string[] = [];
    values.forEach((item) => {
      sectionContent.push(getRowContent(config, item));
    });
    return sectionContent.join(lineBreak);
  };
  const sortedData = [...data].sort((a, b) =>
    String(a[sortBy]).localeCompare(String(b[sortBy]), "en", {
      numeric: true,
      sensitivity: "base",
    })
  );
  const colsMaxLength = calculateColumnWidths(data);
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lineBreak = "\n";
  const borderConfig: ContentConfig = {
    fillSymbol: "-",
    separator: "+",
  };
  const contentConfig: ContentConfig = {
    fillSymbol: " ",
    separator: "|",
  };
  const header: Section = {
    config: contentConfig,
    values: [getRowRecord((i) => letters[i])],
  };
  const border: Section = {
    config: borderConfig,
    values: [getRowRecord(() => "")],
  };
  const enhancedData: Section = {
    config: contentConfig,
    values: sortedData,
  };
  const sections: Section[] = [border, header, border, enhancedData, border];
  const table: string[] = [];
  sections.forEach(({ config, values }) =>
    table.push(getSectionContent(config, values))
  );
  return table.join(lineBreak);
}
