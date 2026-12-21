import fs from 'fs';

export function logger(message){

    fs.mkdirSync('logs',{recursive:true});
    fs.writeFileSync('logs/execution.log','');

    const time = new Date().toLocaleString();

    const msg= `${time} - ${message}`;

    console.log(msg);

    fs.appendFileSync('logs/execution.log',msg + '\n');

}