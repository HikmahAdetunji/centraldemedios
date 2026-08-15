const fs = require('fs');
const path = require('path');
const postcss = require('postcss');

const inputPath = path.join(__dirname, 'src', 'index.css');
const outputPath = inputPath;
const css = fs.readFileSync(inputPath, 'utf8');
const root = postcss.parse(css);

function indent(level) {
  return '  '.repeat(level);
}

function printNode(node, level = 0) {
  if (node.type === 'decl') {
    return `${indent(level)}${node.prop}: ${node.value};`;
  }

  if (node.type === 'comment') {
    return `${indent(level)}/* ${node.text} */`;
  }

  if (node.type === 'rule') {
    if (!node.nodes || !node.nodes.length) {
      return `${indent(level)}${node.selector} {}`;
    }

    const body = node.nodes
      .map((child) => printNode(child, level + 1))
      .filter(Boolean)
      .join('\n');

    return `${indent(level)}${node.selector} {\n${body}\n${indent(level)}}`;
  }

  if (node.type === 'atrule') {
    const header = `@${node.name}${node.params ? ' ' + node.params : ''}`;
    if (!node.nodes || !node.nodes.length) {
      return `${indent(level)}${header};`;
    }

    const body = node.nodes
      .map((child) => printNode(child, level + 1))
      .filter(Boolean)
      .join('\n');

    return `${indent(level)}${header} {\n${body}\n${indent(level)}}`;
  }

  return '';
}

const output = root.nodes
  .map((node) => printNode(node, 0))
  .filter(Boolean)
  .join('\n\n') + '\n';

fs.writeFileSync(outputPath, output);
console.log('Formatted', outputPath);
