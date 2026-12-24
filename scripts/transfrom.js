
import { parse } from '@babel/parser';
import traverseModule from '@babel/traverse';

const traverse = traverseModule.default;

const code = `
const name = "Ravi";
let age = 25;

console.log(name);

if (age > 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}

for (let i = 0; i < 5; i++) {
  console.log(i);
}

function add(a, b) {
  return a + b;
}
`;

const ast = parse(code);

function convertExpression(node) {
  if (!node) return '';

  switch (node.type) {
    case 'Identifier':
      return node.name;

    case 'StringLiteral':
      return JSON.stringify(node.value);

    case 'NumericLiteral':
      return String(node.value);

    case 'BooleanLiteral':
      return node.value ? 'True' : 'False';

    case 'BinaryExpression':
      return `${convertExpression(node.left)} ${node.operator} ${convertExpression(node.right)}`;

    case 'CallExpression':
      if (
        node.callee.type === 'MemberExpression' &&
        node.callee.object.name === 'console' &&
        node.callee.property.name === 'log'
      ) {
        return `print(${node.arguments.map(convertExpression).join(', ')})`;
      }

      return `${convertExpression(node.callee)}(${node.arguments.map(convertExpression).join(', ')})`;

    default:
      throw new Error(`Unsupported expression: ${node.type}`);
  }
}

function convertStatement(node, indent = 0) {
  const space = '    '.repeat(indent);

  switch (node.type) {
    case 'VariableDeclaration': {
      return node.declarations.map(declaration => {
        return `${space}${convertExpression(declaration.id)} = ${convertExpression(declaration.init)}`;
      }).join('\n');
    }

    case 'ExpressionStatement':
      return `${space}${convertExpression(node.expression)}`;

    case 'ReturnStatement':
      return `${space}return ${convertExpression(node.argument)}`;

    case 'BlockStatement':
      return node.body.map(statement =>
        convertStatement(statement, indent)
      ).join('\n');

    case 'IfStatement': {
      let result = `${space}if ${convertExpression(node.test)}:\n`;

      result += convertBlock(node.consequent, indent + 1);

      if (node.alternate) {
        result += `\n${space}else:\n`;
        result += convertBlock(node.alternate, indent + 1);
      }

      return result;
    }

    case 'ForStatement': {
      const init = node.init.declarations[0];
      const variable = init.id.name;
      const start = convertExpression(init.init);
      const end = convertExpression(node.test.right);

      const step = node.update?.operator === '++' ? 1 : null;

      if (step === null) {
        throw new Error('Only i++ is supported in for loops');
      }

      return `${space}for ${variable} in range(${start}, ${end}):\n` +
        convertBlock(node.body, indent + 1);
    }

    case 'FunctionDeclaration': {
      const params = node.params.map(param => convertExpression(param)).join(', ');

      return `${space}def ${node.id.name}(${params}):\n` +
        convertBlock(node.body, indent + 1);
    }

    default:
      throw new Error(`Unsupported statement: ${node.type}`);
  }
}

function convertBlock(node, indent) {
  const statements = node.type === 'BlockStatement'
    ? node.body
    : [node];

  if (statements.length === 0) {
    return `${'    '.repeat(indent)}pass`;
  }

  return statements.map(statement =>
    convertStatement(statement, indent)
  ).join('\n');
}

// Inspect AST node types using Babel traverse.
traverse(ast, {
  enter(path) {
    console.log('AST node:', path.node.type);
  }
});

// Generate Python in original statement order.
const pythonOutput = ast.program.body
  .map(statement => convertStatement(statement))
  .join('\n\n');

console.log('\n--- Python Output ---\n');
console.log(pythonOutput);
