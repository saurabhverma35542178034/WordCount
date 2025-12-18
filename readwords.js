import { readFile } from "fs";
import fs from "fs/promises";   

const data = await fs.readFile('./file1.txt', 'utf-8', (err, data) => {
    if (err) {
        console.error('Error reading file:', err);
        return;
    }
    return data;
});
const words = data.split(/\s+/);
let map = new Map();
for (const word of words) {
    if (map.has(word)) { 
        map.set(word, map.get(word) + 1);
    } else {
        map.set(word, 1);   
    }

}
console.log(map);
