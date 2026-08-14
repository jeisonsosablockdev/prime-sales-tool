import { execSync } from 'child_process';
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

export interface ReplContextInfo {
  gitBranch: string;
  issueKey: string | null;
  featureSlug: string | null;
  problemSpecPath: string | null;
  solutionSpecPath: string | null;
  env: Record<string, string>;
}

export function getCurrentGitBranch(): string {
  try {
    return execSync('git rev-parse --abbrev-ref HEAD', { encoding: 'utf-8' }).trim();
  } catch {
    return 'develop';
  }
}

export function parseIssueKeyFromBranch(branch: string): string | null {
  const match = branch.match(/(PST-\d+|BRI-\d+|EPIC-\d+)/i);
  return match ? match[1].toUpperCase() : null;
}

export function loadReplContext(workspaceRoot: string = process.cwd()): ReplContextInfo {
  const branch = getCurrentGitBranch();
  const issueKey = parseIssueKeyFromBranch(branch);
  
  // Locate OKF specs in knowledge/features
  let problemSpecPath: string | null = null;
  let solutionSpecPath: string | null = null;
  let featureSlug: string | null = null;

  if (issueKey) {
    const featuresDir = join(workspaceRoot, 'knowledge', 'features');
    if (existsSync(featuresDir)) {
      const fs = require('fs');
      const files: string[] = fs.readdirSync(featuresDir);
      for (const file of files) {
        if (file.includes(issueKey)) {
          if (file.endsWith('-implementation.md')) {
            solutionSpecPath = join(featuresDir, file);
          } else if (file.endsWith('.md')) {
            problemSpecPath = join(featuresDir, file);
            featureSlug = file.replace(/^feature-[^-]+-/, '').replace(/\.md$/, '');
          }
        }
      }
    }
  }

  // Load .env.development if present
  const env: Record<string, string> = {};
  const envPath = join(workspaceRoot, '.env.development');
  if (existsSync(envPath)) {
    const content = readFileSync(envPath, 'utf-8');
    for (const line of content.split('\n')) {
      const trimmed = line.trim();
      if (trimmed && !trimmed.startsWith('#') && trimmed.includes('=')) {
        const [k, ...v] = trimmed.split('=');
        env[k.trim()] = v.join('=').trim();
      }
    }
  }

  return {
    gitBranch: branch,
    issueKey,
    featureSlug,
    problemSpecPath,
    solutionSpecPath,
    env
  };
}
