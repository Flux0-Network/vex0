import chalk from 'chalk';
import ora from 'ora';
import { fetchComponent, fetchRegistry } from '../utils/registry.js';
import { installComponent } from '../utils/installer.js';

interface AddOptions {
  yes: boolean;
  overwrite: boolean;
  path: string;
  registry: string;
}

export async function addCommand(components: string[], options: AddOptions) {
  const registryUrl = options.registry;

  if (components.length === 0) {
    const spinner = ora('Fetching registry…').start();
    try {
      const index = await fetchRegistry(registryUrl);
      spinner.stop();
      console.log('\n' + chalk.bold('Available components:\n'));
      for (const c of index.components) {
        console.log(`  ${chalk.cyan(c.name.padEnd(22))} ${chalk.gray(c.description)}`);
      }
      console.log('\n' + chalk.dim('Usage: npx vex0@latest add <component>\n'));
    } catch (err) {
      spinner.fail(String(err));
      process.exit(1);
    }
    return;
  }

  for (const name of components) {
    const spinner = ora(`Adding ${chalk.cyan(name)}…`).start();
    try {
      const component = await fetchComponent(name, registryUrl);
      const files = await installComponent(component, options.path, options.overwrite);
      spinner.succeed(`Added ${chalk.cyan(name)}`);

      for (const f of files) {
        console.log(`  ${chalk.gray('→')} ${f}`);
      }

      if (component.dependencies?.length) {
        console.log(chalk.dim(`\n  Install deps: npm i ${component.dependencies.join(' ')}`));
      }
    } catch (err) {
      spinner.fail(`${chalk.red(name)}: ${String(err)}`);
    }
  }
}
