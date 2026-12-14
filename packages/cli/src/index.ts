#!/usr/bin/env node
import { Command } from 'commander';
import { addCommand } from './commands/add.js';

const program = new Command();

program
  .name('vex0')
  .description('Add vex0 components to your Next.js project')
  .version('0.1.0');

program
  .command('add [components...]')
  .description('Add a component to your project')
  .option('-y, --yes', 'skip confirmation prompts', false)
  .option('-o, --overwrite', 'overwrite existing files', false)
  .option('-p, --path <path>', 'destination path', 'components/vex0')
  .option('--registry <url>', 'custom registry URL', 'https://vex0.dev/r')
  .action(addCommand);

program.parse();
