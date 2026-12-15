const f = require('fs');
const name = f.readdirSync('/input')[0];
const rows = f.readFileSync('/input/' + name, 'utf8').trim().split('\n').slice(1);
const encode = (s: string) => s.replace(/(.)\1*/g, (run) => run.length + run[0]);
const out = rows.map(encode);
f.mkdirSync('/output', { recursive: true });
f.writeFileSync('/output/' + name.replace('.in', '.out'), out.join('\n') + '\n');
