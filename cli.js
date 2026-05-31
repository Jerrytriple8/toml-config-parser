#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { parseTOML, toJSON, fromJSON, getValue, setValue, mergeTOML, formatTOML } = require('./index');
const chalk = require('chalk');

function parseArgs() {
  const args = process.argv.slice(2);
  return {
    command: args[0],
    args: args.slice(1)
  };
}

function printUsage() {
  console.log(chalk.bold('\nTOML Config Parser CLI\n'));
  console.log('Usage: toml-parser <command> [options]\n');
  console.log('Commands:');
  console.log('  parse <file>              Parse and validate TOML file');
  console.log('  to-json <file>            Convert TOML to JSON');
  console.log('  from-json <file>          Convert JSON to TOML');
  console.log('  get <file> <key>          Get value by dot notation key');
  console.log('  set <file> <key> <value>  Set value by dot notation key');
  console.log('  merge <file1> <file2>     Merge two TOML files');
  console.log('  format <file>             Pretty-print TOML file');
  console.log('  validate <file>           Validate TOML syntax\n');
  console.log('Examples:');
  console.log('  toml-parser parse config.toml');
  console.log('  toml-parser get config.toml database.host');
  console.log('  toml-parser to-json config.toml > config.json\n');
}

async function main() {
  const { command, args } = parseArgs();

  if (!command || args.length === 0) {
    printUsage();
    process.exit(1);
  }

  try {
    switch (command) {
      case 'parse':
      case 'validate': {
        const file = args[0];
        const content = fs.readFileSync(file, 'utf8');
        const result = parseTOML(content);
        console.log(chalk.green('✓ Valid TOML syntax'));
        if (command === 'parse') {
          console.log(JSON.stringify(result, null, 2));
        }
        break;
      }

      case 'to-json': {
        const file = args[0];
        const content = fs.readFileSync(file, 'utf8');
        const json = toJSON(content);
        console.log(json);
        break;
      }

      case 'from-json': {
        const file = args[0];
        const content = fs.readFileSync(file, 'utf8');
        const toml = fromJSON(content);
        console.log(toml);
        break;
      }

      case 'get': {
        const file = args[0];
        const key = args[1];
        const content = fs.readFileSync(file, 'utf8');
        const value = getValue(content, key);
        console.log(value);
        break;
      }

      case 'set': {
        const file = args[0];
        const key = args[1];
        const value = args[2];
        const content = fs.readFileSync(file, 'utf8');
        const updated = setValue(content, key, value);
        fs.writeFileSync(file, updated, 'utf8');
        console.log(chalk.green(`✓ Updated ${key} = ${value}`));
        break;
      }

      case 'merge': {
        const file1 = args[0];
        const file2 = args[1];
        const content1 = fs.readFileSync(file1, 'utf8');
        const content2 = fs.readFileSync(file2, 'utf8');
        const merged = mergeTOML(content1, content2);
        console.log(merged);
        break;
      }

      case 'format': {
        const file = args[0];
        const content = fs.readFileSync(file, 'utf8');
        const formatted = formatTOML(content);
        console.log(formatted);
        break;
      }

      default:
        console.error(chalk.red(`Unknown command: ${command}`));
        printUsage();
        process.exit(1);
    }
  } catch (error) {
    console.error(chalk.red(`Error: ${error.message}`));
    process.exit(1);
  }
}

main().catch(error => {
  console.error(chalk.red(`Fatal error: ${error.message}`));
  process.exit(1);
});
