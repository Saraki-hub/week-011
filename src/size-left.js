import { argv } from 'node:process';
const n = parseInt(argv[2]);
for (let i = 1; i <= n; i++) {
    let line = '';

    for (let s = 1; s <= n - i; s++) {
        line += ' ';
    }
4
    for (let j = 1; j <= i; j++) {
        line += '*';
    }
     
    console.info(line);
}

