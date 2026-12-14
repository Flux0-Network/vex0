import fs from 'fs-extra';
import path from 'path';
import type { RegistryComponent } from './registry.js';

export async function installComponent(
  component: RegistryComponent,
  basePath: string,
  overwrite: boolean,
  cwd: string = process.cwd()
): Promise<string[]> {
  const written: string[] = [];

  for (const file of component.files) {
    const filename = path.basename(file.path);
    const dest = path.join(cwd, basePath, filename);

    if (!overwrite && await fs.pathExists(dest)) {
      throw new Error(`"${dest}" already exists — use --overwrite to replace`);
    }

    await fs.ensureDir(path.dirname(dest));
    await fs.writeFile(dest, file.content, 'utf-8');
    written.push(dest);
  }

  return written;
}
