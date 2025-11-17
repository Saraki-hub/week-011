import { argv } from 'node:process';
const n = parseInt(argv[2]);
for (let i = 1; i <= n; i++) {
    let line = '';

    for (let j = 1; j <= n; j++) {
        if(i === 1 || i === n || j === 1 || j === n){
            line += '*';
        } else
            line += ' ';
    }
    console.info(line);
}
 
