const fs = require('fs'); 

const startTime = Date.now();

function readFileInfo(fileName) {
    const content = fs.readFileSync(fileName, 'utf8');
    console.log(`the file is ${fileName}`);
    console.log(`the number of characters is ${content.length}`);
    console.log('---------------------------');
}
readFileInfo('file1.txt');
readFileInfo('file2.txt');
readFileInfo('file3.txt');
const endTime = Date.now();
console.log(`the program has finished. Total time: ${endTime - startTime} milliseconds.`);