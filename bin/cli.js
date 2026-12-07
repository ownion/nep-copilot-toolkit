#!/usr/bin/env node

'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const components = ['agents', 'prompts', 'skills', 'instructions'];

function printUsage() {
  console.log(
    'Usage: nep-copilot-toolkit install [--target <directory>]\n' +
      '\n' +
      'Install NEP Copilot customizations into ~/.copilot.\n' +
      'Use --target to choose a different installation directory.'
  );
}

function parseTarget(args) {
  let target;

  for (let index = 0; index < args.length; index += 1) {
    if (args[index] !== '--target') {
      throw new Error(`Unknown option: ${args[index]}`);
    }

    if (target !== undefined) {
      throw new Error('The --target option can only be specified once.');
    }

    const value = args[index + 1];
    if (!value || value.startsWith('--')) {
      throw new Error('The --target option requires a directory.');
    }

    target = path.resolve(value);
    index += 1;
  }

  return target ?? path.join(os.homedir(), '.copilot');
}

function install(target) {
  const packageRoot = path.resolve(__dirname, '..');

  for (const component of components) {
    const source = path.join(packageRoot, component);
    if (!fs.existsSync(source)) {
      throw new Error(`Cannot find package contents: ${source}`);
    }

    fs.cpSync(source, path.join(target, component), {
      recursive: true,
      force: true,
    });
  }

  console.log(`Installed NEP Copilot customizations to ${target}`);
}

function main(args) {
  const [command, ...options] = args;

  if (!command || command === '--help' || command === '-h') {
    printUsage();
    return;
  }

  if (command !== 'install') {
    throw new Error(`Unknown command: ${command}`);
  }

  install(parseTarget(options));
}

try {
  main(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
