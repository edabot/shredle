// Compare expert branch spacing on the same seeds. Run from the Shredle directory:
// node tools/tests/tune-difficulty.cjs index.html 2026-11-15 2026-11-19 2026-12-10 2026-12-21
const fs=require('fs'), os=require('os'), path=require('path');
const game=process.argv[2]||'index.html', dates=process.argv.slice(3);
if(!dates.length) dates.push('2026-11-15','2026-11-19','2026-12-10','2026-12-21');
const base=fs.readFileSync(game,'utf8'), bot=path.join(__dirname,'rbot.js');
const black='let side = -1; const spacing = 18;', expert="branch.flav === 'gap' ? 24 : 45";
if(!base.includes(black)||!base.includes(expert)) throw Error('Generator layout changed; update the spacing substitutions.');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'shredle-tuning-'));
for(const d of [2,3]) for(const spacing of [12,18,24,36,48]) {
  const src=d===2?base.replace(black,`let side = -1; const spacing = ${spacing};`):base.replace(expert,`branch.flav === 'gap' ? ${spacing} : ${spacing}`);
  const p=path.join(tmp,`difficulty-${d}-${spacing}.html`);fs.writeFileSync(p,src);
  process.argv[2]=p;delete require.cache[require.resolve(bot)];const run=require(bot);
  for(const date of dates) for(const shortcut of [false,true]) {
    const r=run(date,d,shortcut);
    console.log(JSON.stringify({date,difficulty:d,spacing,route:shortcut?'shortcuts':'main',time:r.t,crashes:r.crashes,taken:r.taken}));
  }
}
