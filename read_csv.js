import fs from 'fs';
const content = fs.readFileSync('d:\\Branch Predictor\\data.csv', 'utf16le');
console.log(content.split('\n').slice(0, 10).join('\n'));
