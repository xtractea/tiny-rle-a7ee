const f = require('fs');
const name = f.readdirSync('/input')[0];
const rows = f.readFileSync('/input/' + name, 'utf8').trim().split('\n').slice(1);
const out = rows.map((s) => s.replace(/(.)\1*/g, (m) => m.length + m[0]));
f.mkdirSync('/output', { recursive: true });
f.writeFileSync('/output/' + name.replace('.in', '.out'), out.join('\n') + '\n');
