import fs from 'node:fs';
import path from 'node:path';

import {parse} from '@babel/parser';
import traverseModule from '@babel/traverse';
import generateModule from '@babel/generator';    


const traverse  = traverseModule.default;
const generate = generateModule.default;


const folders = ["app"];

let totalFiles = 0;
// let totalRemoved = 0;
let totalModified = 0;
function processFile(filePath) {
  const code = fs.readFileSync(filePath, 'utf-8');
  console.log(`Processing file: ${filePath}`);

  totalFiles++;

  const ast = parse(code,{
    "sourceType": "module",
    "plugins": ["jsx"]
})


console.log(ast)

traverse(ast, {
  CallExpression(nodePath) {
    console.log(nodePath.node);
    const callee = nodePath.node.callee;
    console.log(callee);

    if (
      callee.type === "MemberExpression" &&
      !callee.computed &&
      callee.object.type === "Identifier" &&
      callee.object.name === "console" &&
      callee.property.name === "log" &&
      nodePath.parentPath.isExpressionStatement()
    ) {
         console.log("Console method found:", callee.property.name);

    //   totalRemoved++;
    //   nodePath.parentPath.remove();
    totalModified++;
callee.property.name = "warn";
    }
  },

  
});

const output = generate(ast, {}, code).code;

fs.writeFileSync(filePath, output, "utf8");

}

function scanDirectory(folder) {
if(!fs.existsSync(folder)) {
    console.log(`Folder does not exist: ${folder}`);
    return;
  }
  const entries = fs.readdirSync(folder);
  for (const entry of entries) {
   const fullPath = path.join(folder, entry);
    const stats = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      scanDirectory(fullPath);
    }else if (stats.isFile() && /\.(jsx?|tsx?)$/.test(fullPath)) {
      processFile(fullPath);
    }
  }
}

for (const folder of folders) {
  scanDirectory(folder);
}




console.log("AST transformation completed!");
console.log(`Files scanned: ${totalFiles}`);
// console.log(`console.log removed: ${totalRemoved}`);
console.log(`console.log modified: ${totalModified}`);

