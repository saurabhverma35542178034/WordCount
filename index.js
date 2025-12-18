// const fs = require('fs/promises');
import { log } from 'console';
import fs from 'fs/promises';

try {
    const data1 = await fs.readFile('./file1.txt', 'utf-8');
    const data2 = await fs.readFile('./file2.txt', 'utf-8');
    const name = process.argv[2];

    const combinedData = `${data1}\n${data2}`;
    let words = combinedData.split(' ');
    const wordCount = words.filter(word => word == name).length;
    
    console.log(wordCount);
    
    
    
}
catch (error) {
    console.error('Error reading files:', error);
    process.exit(1);
}

// console.log(combinedData.includes(name) ? 'Found' : 'Not Found');

