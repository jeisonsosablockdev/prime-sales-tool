#!/usr/bin/env node
/**
 * OKF v0.1 Validation Script
 * Validates Open Knowledge Format conformance for the knowledge/ bundle
 */

import { readFileSync, readdirSync, statSync, existsSync } from 'fs';
import { join, extname, relative, dirname } from 'path';

const BUNDLE_ROOT = 'knowledge';
const RESERVED = ['index.md', 'log.md'];
const REQUIRED_FIELDS = ['type'];
const RECOMMENDED_FIELDS = ['title', 'description', 'tags', 'timestamp', 'resource'];

interface ValidationResult {
  file: string;
  errors: string[];
  warnings: string[];
}

interface Frontmatter {
  type?: string;
  title?: string;
  description?: string;
  tags?: string[];
  timestamp?: string;
  resource?: string;
  [key: string]: unknown;
}

const results: ValidationResult[] = [];
let totalFiles = 0;
let totalErrors = 0;
let totalWarnings = 0;

function parseSimpleYaml(yamlStr: string): Frontmatter {
  const result: Frontmatter = {};
  const lines = yamlStr.split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    if (trimmed.includes(':')) {
      const [key, ...rest] = trimmed.split(':');
      const val = rest.join(':').trim();
      const cleanKey = key.trim();
      if (val.startsWith('[') && val.endsWith(']')) {
        result[cleanKey] = val.slice(1, -1).split(',').map(s => s.trim().replace(/^['"]|['"]$/g, ''));
      } else {
        result[cleanKey] = val.replace(/^['"]|['"]$/g, '');
      }
    }
  }
  return result;
}

function walk(dir: string): string[] {
  const files: string[] = [];
  if (!existsSync(dir)) return files;
  const entries = readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full));
    } else if (extname(entry.name) === '.md' || extname(entry.name) === '.json') {
      files.push(full);
    }
  }
  return files;
}

function extractFrontmatter(content: string): { frontmatter: Frontmatter | null; body: string; hasFrontmatter: boolean } {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return { frontmatter: null, body: content, hasFrontmatter: false };
  try {
    const fm = parseSimpleYaml(match[1]);
    return { frontmatter: fm, body: content.slice(match[0].length), hasFrontmatter: true };
  } catch {
    return { frontmatter: null, body: content, hasFrontmatter: false };
  }
}

function validateFile(file: string): ValidationResult {
  const rel = relative(BUNDLE_ROOT, file);
  const errors: string[] = [];
  const warnings: string[] = [];

  const content = readFileSync(file, 'utf-8');

  // Check placeholders
  if (content.includes('(describir...') || content.includes('<!-- TODO')) {
    warnings.push('Contains unpopulated placeholders or TODO comments');
  }

  // Handle JSON schemas
  if (extname(file) === '.json') {
    try {
      JSON.parse(content);
    } catch {
      errors.push('Invalid JSON syntax');
    }
    return { file: rel, errors, warnings };
  }

  // Handle Markdown files
  const { frontmatter, hasFrontmatter } = extractFrontmatter(content);

  if (!hasFrontmatter) {
    errors.push('Missing YAML frontmatter block (must start with ---)');
    return { file: rel, errors, warnings };
  }

  if (!frontmatter) {
    errors.push('Failed to parse YAML frontmatter');
    return { file: rel, errors, warnings };
  }

  // Check required fields
  for (const field of REQUIRED_FIELDS) {
    if (!frontmatter[field]) {
      errors.push(`Missing required frontmatter field: "${field}"`);
    }
  }

  // Check recommended fields
  for (const field of RECOMMENDED_FIELDS) {
    if (!frontmatter[field]) {
      warnings.push(`Missing recommended frontmatter field: "${field}"`);
    }
  }

  return { file: rel, errors, warnings };
}

function main() {
  console.log('🔍 Validating OKF v0.1 bundle...\n');

  if (!existsSync(BUNDLE_ROOT)) {
    console.error(`❌ Bundle root directory "${BUNDLE_ROOT}" not found`);
    process.exit(1);
  }

  const files = walk(BUNDLE_ROOT);
  totalFiles = files.length;

  for (const file of files) {
    const res = validateFile(file);
    if (res.errors.length > 0 || res.warnings.length > 0) {
      results.push(res);
      totalErrors += res.errors.length;
      totalWarnings += res.warnings.length;
    }
  }

  // Print report
  for (const res of results) {
    if (res.errors.length > 0) {
      console.log(`❌ ${res.file}`);
      for (const err of res.errors) console.log(`   └─ Error: ${err}`);
    }
    if (res.warnings.length > 0) {
      console.log(`⚠️  ${res.file}`);
      for (const warn of res.warnings) console.log(`   └─ Warning: ${warn}`);
    }
  }

  console.log(`\n========================================`);
  console.log(`Summary: ${totalFiles} files checked | ${totalErrors} errors | ${totalWarnings} warnings`);
  console.log(`========================================\n`);

  if (totalErrors > 0) {
    console.log('❌ OKF v0.1 validation failed!');
    process.exit(1);
  } else {
    console.log('✅ OKF v0.1 bundle validation passed cleanly!');
    process.exit(0);
  }
}

main();