import { readFileSync, existsSync } from 'fs';
import { ReplContextInfo } from '../repl-context';

export class SpecInspector {
  constructor(private context: ReplContextInfo) {}

  public getSummary(): string {
    return `📌 Feature Context:
  • Branch: ${this.context.gitBranch}
  • Issue Key: ${this.context.issueKey || 'None (General Session)'}
  • Feature Slug: ${this.context.featureSlug || 'N/A'}
  • Problem Spec: ${this.context.problemSpecPath ? 'Found ✅' : 'Missing ❌'}
  • Solution Spec: ${this.context.solutionSpecPath ? 'Found ✅' : 'Missing ❌'}`;
  }

  public readProblemSpec(): string {
    if (!this.context.problemSpecPath || !existsSync(this.context.problemSpecPath)) {
      return '❌ No Problem Spec found for current feature branch.';
    }
    return readFileSync(this.context.problemSpecPath, 'utf-8');
  }

  public readSolutionSpec(): string {
    if (!this.context.solutionSpecPath || !existsSync(this.context.solutionSpecPath)) {
      return '❌ No Solution Spec found for current feature branch.';
    }
    return readFileSync(this.context.solutionSpecPath, 'utf-8');
  }

  public getChecklist(): string[] {
    const content = this.readSolutionSpec();
    if (content.startsWith('❌')) return [];
    
    const lines = content.split('\n');
    return lines.filter(line => line.trim().startsWith('- [ ]') || line.trim().startsWith('- [x]'));
  }
}
