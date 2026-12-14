import { NextRequest, NextResponse } from 'next/server';
import { readFileSync, existsSync } from 'fs';
import path from 'path';

const REGISTRY_DIR = path.join(process.cwd(), '../../registry/components');

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ name: string }> }
) {
  const { name } = await params;

  if (name === 'index.json') {
    const indexPath = path.join(process.cwd(), '../../registry/index.json');
    if (!existsSync(indexPath)) {
      return NextResponse.json({ error: 'Registry not found' }, { status: 404 });
    }
    const data = JSON.parse(readFileSync(indexPath, 'utf-8'));
    return NextResponse.json(data);
  }

  const componentName = name.replace(/\.json$/, '');
  const filePath = path.join(REGISTRY_DIR, `${componentName}.json`);

  if (!existsSync(filePath)) {
    return NextResponse.json({ error: `Component "${componentName}" not found` }, { status: 404 });
  }

  const data = JSON.parse(readFileSync(filePath, 'utf-8'));
  return NextResponse.json(data);
}
