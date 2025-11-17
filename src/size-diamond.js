import { argv } from 'node:process';
const n = parseInt(argv[2]);
const total = 2 * n - 1;
for (let i = 1; i <= total; i++) {
    let line = '';
    let k = i <= n ? i : total -i+1;
    for(let s = 1; s <= n - k; s++){
        line +=' ';
    }
    for (let j = 1; j <= 2 * k - 1; j++) {
        if(j === 1 || j === 2 * k-1){
            line += '*';
        } else
            line += ' ';
    }
    console.info(line);
}  