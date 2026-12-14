export interface RegistryFile {
  path: string;
  content: string;
  type: 'registry:component' | 'registry:file' | 'registry:style';
}

export interface RegistryComponent {
  name: string;
  type: string;
  description: string;
  dependencies: string[];
  devDependencies: string[];
  files: RegistryFile[];
  cssVars?: Record<string, Record<string, string>>;
  docs?: string;
}

export interface RegistryIndex {
  components: Array<{ name: string; description: string }>;
}

export async function fetchRegistry(baseUrl: string): Promise<RegistryIndex> {
  const res = await fetch(`${baseUrl}/index.json`);
  if (!res.ok) throw new Error(`Could not reach registry (${res.status})`);
  return res.json() as Promise<RegistryIndex>;
}

export async function fetchComponent(name: string, baseUrl: string): Promise<RegistryComponent> {
  const res = await fetch(`${baseUrl}/${name}.json`);
  if (res.status === 404) throw new Error(`Component "${name}" not found in registry`);
  if (!res.ok) throw new Error(`Registry error (${res.status})`);
  return res.json() as Promise<RegistryComponent>;
}
