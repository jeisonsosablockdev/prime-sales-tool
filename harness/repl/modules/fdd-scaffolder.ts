import { mkdirSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';

export interface FddScaffoldOptions {
  featureName: string;
  targetApp?: string; // e.g., 'desktop', 'web', 'shared'
}

export class FddScaffolder {
  constructor(private workspaceRoot: string = process.cwd()) {}

  public scaffoldFeature(options: FddScaffoldOptions): { success: boolean; createdFiles: string[]; message: string } {
    const slug = options.featureName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const isShared = options.targetApp === 'shared';
    const targetDir = isShared 
      ? join(this.workspaceRoot, 'apps', 'desktop', 'src', 'features', 'shared', slug)
      : join(this.workspaceRoot, 'apps', options.targetApp || 'desktop', 'src', 'features', slug);

    if (existsSync(targetDir)) {
      return { success: false, createdFiles: [], message: `❌ La feature '${slug}' ya existe en ${targetDir}` };
    }

    const createdFiles: string[] = [];

    // Subdirectorios de las 4 capas FDD
    const dirs = [
      join(targetDir, 'presentation', 'components'),
      join(targetDir, 'presentation', 'views'),
      join(targetDir, 'application', 'hooks'),
      join(targetDir, 'application', 'actions'),
      join(targetDir, 'domain', 'models'),
      join(targetDir, 'domain', 'rules'),
      join(targetDir, 'infrastructure', 'repositories'),
      join(targetDir, 'infrastructure', 'adapters')
    ];

    for (const dir of dirs) {
      mkdirSync(dir, { recursive: true });
    }

    // 1. Barrera pública index.ts
    const indexPath = join(targetDir, 'index.ts');
    const indexContent = `/**
 * Public API Barrier for Feature: ${slug}
 * Only export what is required by external consumers.
 */
export * from './domain/models';
export * from './presentation/views';
`;
    writeFileSync(indexPath, indexContent);
    createdFiles.push(indexPath);

    // 2. Domain Model Template
    const modelPath = join(targetDir, 'domain', 'models', `${slug}.model.ts`);
    const modelContent = `import { z } from 'zod';

export const ${this.toPascalCase(slug)}Schema = z.object({
  id: z.string().uuid(),
  createdAt: z.string().datetime(),
  status: z.enum(['active', 'pending', 'archived'])
});

export type ${this.toPascalCase(slug)}Model = z.infer<typeof ${this.toPascalCase(slug)}Schema>;
`;
    writeFileSync(modelPath, modelContent);
    createdFiles.push(modelPath);

    // 3. Application Action/Hook Template
    const hookPath = join(targetDir, 'application', 'hooks', `use-${slug}.ts`);
    const hookContent = `/**
 * ViewModel / Application State Hook for Feature: ${slug}
 */
export function use${this.toPascalCase(slug)}() {
  return {
    loading: false,
    data: null
  };
}
`;
    writeFileSync(hookPath, hookContent);
    createdFiles.push(hookPath);

    // 4. Presentation View Template
    const viewPath = join(targetDir, 'presentation', 'views', `${slug}-view.tsx`);
    const viewContent = `/**
 * Presentation View Component for Feature: ${slug}
 */
export function ${this.toPascalCase(slug)}View() {
  return (
    <div className="p-4 border rounded-lg shadow-sm">
      <h2 className="text-xl font-bold">${this.toPascalCase(slug)} Feature</h2>
    </div>
  );
}
`;
    writeFileSync(viewPath, viewContent);
    createdFiles.push(viewPath);

    return {
      success: true,
      createdFiles,
      message: `✅ Feature FDD '${slug}' scaffolding creado exitosamente en ${targetDir} con las 4 capas funcionales.`
    };
  }

  private toPascalCase(str: string): string {
    return str
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join('');
  }
}
