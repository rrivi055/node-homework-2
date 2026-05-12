const fs = require('fs');

function processFile(fileName) {
    fs.readFile(fileName, 'utf8', (err, data) => {
         if (err) {
            console.error(`error reading "${fileName}":`, err.message);
            return; 
        }
        console.log(`the file is ${fileName}`);
        console.log(`the number of characters is ${data.length}`);
        console.log('---');
    });
}

const myFiles = ['file1.txt', 'file2.txt', 'file3.txt', 'missing_file.txt'];
myFiles.forEach(processFile);