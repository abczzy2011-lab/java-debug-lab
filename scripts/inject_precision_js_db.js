const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const maps = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));

function load(dir, files, key) {
  const ctx = { window: {} };
  vm.createContext(ctx);
  for (const file of files) vm.runInContext(fs.readFileSync(path.join(ROOT, dir, file), 'utf8'), ctx);
  return ctx.window[key] || [];
}

function write(file, chapters, key, title) {
  const payload = `/* ${title} · 章节精度手册（z124）。 */\nwindow.${key} = ${JSON.stringify(chapters, null, 2)};\n`;
  fs.writeFileSync(path.join(ROOT, file), payload, 'utf8');
  console.log(file, chapters.length, 'chapters', payload.length, 'chars');
}

const jsDir = 'assets/js/javascript-foundations/course';
const jsFiles = fs.readdirSync(path.join(ROOT, jsDir)).filter(f => /^js-ch\d{2}\.js$/.test(f)).sort();
const js = load(jsDir, jsFiles.concat(['js-capstones.js']), 'JS_COURSE_CHAPTERS');
for (const chapter of js) {
  const p = maps.javascript[Number(chapter.number)];
  if (p) chapter.precision = p;
}
write('assets/js/javascript-foundations/course/course-data.bundle.js', js, 'JS_COURSE_CHAPTERS', 'JavaScript 18 章 90 节');

const dbDir = 'assets/js/database-foundations';
const dbFiles = fs.readdirSync(path.join(ROOT, dbDir)).filter(f => /^db-ch\d{2}\.js$/.test(f)).sort();
const db = load(dbDir, dbFiles, 'DATABASE_COURSE_CHAPTERS');
for (const chapter of db) {
  const p = maps.database[Number(chapter.number)];
  if (p) chapter.precision = p;
}
write('assets/js/database-foundations/course-data.bundle.js', db, 'DATABASE_COURSE_CHAPTERS', 'Database 20 章 100 节');
