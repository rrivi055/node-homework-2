const fs = require('fs');

function processFile(fileName) {
    fs.readFile(fileName, 'utf8', (err, data) => {
        console.log(`the file is ${fileName}`);
        console.log(`the number of characters is ${data.length}`);
        console.log('---');
    });
}

const myFiles = ['file1.txt', 'file2.txt', 'file3.txt'];
myFiles.forEach(processFile);
