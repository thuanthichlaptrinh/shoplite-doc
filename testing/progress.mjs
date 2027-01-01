// Counts the results in test-case/*.md and rewrites the two tables in test-case/README.md.
// Run: node testing/progress.mjs
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const DIR = join(import.meta.dirname, 'test-case');
const README = join(DIR, 'README.md');
const RESULTS = ['', 'OK', 'NG', 'Pending', 'NG -> OK'];

const areas = [];
const ids = new Set();

for (const file of readdirSync(DIR)
  .filter((name) => /^\d\d-.*\.md$/.test(name))
  .sort()) {
  const area = { file, title: '', flows: [] };
  let resultColumn = -1;

  for (const line of readFileSync(join(DIR, file), 'utf8').split('\n')) {
    if (line.startsWith('# ')) area.title = line.slice(2);
    if (line.startsWith('## ')) {
      const [, number, name, milestone] = line.match(/^## (\S+) (.+) \((M\d)\)$/);
      area.flows.push({ number, name, milestone, results: [] });
    }
    if (!line.startsWith('|')) continue;

    const cells = line
      .split('|')
      .slice(1, -1)
      .map((cell) => cell.trim());
    if (cells[0] === 'Tên') resultColumn = cells.indexOf('Kết quả');
    const id = cells[0].match(/TC-[A-Z]+-\d+/)?.[0];
    if (!id) continue;

    const result = cells[resultColumn];
    if (ids.has(id)) throw new Error(`${file}: trùng mã ${id}`);
    if (!RESULTS.includes(result)) throw new Error(`${file}: ${id} có kết quả lạ "${result}"`);
    ids.add(id);
    area.flows.at(-1).results.push(result);
  }
  areas.push(area);
}

/** Cells: total, passed, NG, pending, not run. */
function counts(results) {
  const count = (...values) => results.filter((result) => values.includes(result)).length;
  return [results.length, count('OK', 'NG -> OK'), count('NG'), count('Pending'), count('')];
}

const table = (header, rows) =>
  [
    `| ${header.join(' | ')} |`,
    `| ${header.map((_, i) => (i < header.length - 5 ? '---' : '--:')).join(' | ')} |`,
    ...rows.map((row) => `| ${row.join(' | ')} |`),
  ].join('\n');

const COUNT_HEADER = ['Số case', 'Đạt', 'NG', 'Pending', 'Chưa chạy'];
const resultsOf = (area) => area.flows.flatMap((flow) => flow.results);
const total = counts(areas.flatMap(resultsOf));

const areaTable = table(
  ['Nghiệp vụ', ...COUNT_HEADER],
  [
    ...areas.map((area) => [`[${area.title}](${area.file})`, ...counts(resultsOf(area))]),
    ['**Tổng**', ...total.map((value) => `**${value}**`)],
  ],
);
const flowTable = table(
  ['Mã', 'Luồng', 'Milestone', ...COUNT_HEADER],
  areas.flatMap((area) =>
    area.flows.map((flow) => [
      `[${flow.number}](${area.file})`,
      flow.name,
      flow.milestone,
      ...counts(flow.results),
    ]),
  ),
);

const block = `<!-- progress:start -->
<!-- prettier-ignore-start -->

### Theo nghiệp vụ

${areaTable}

### Theo luồng

${flowTable}

<!-- prettier-ignore-end -->
<!-- progress:end -->`;

const readme = readFileSync(README, 'utf8');
writeFileSync(
  README,
  readme.replace(/<!-- progress:start -->[\s\S]*<!-- progress:end -->/, () => block),
);
console.log(`Đạt ${total[1]} / ${total[0]}, NG ${total[2]}, Pending ${total[3]}`);
