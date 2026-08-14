import { execSync } from 'child_process';

export class AntigravityHarnessBindings {
  public runTaskInit(options: { ask?: boolean; issueKey?: string } = {}): string {
    const askFlag = options.ask ? '--ask' : '';
    const issueArg = options.issueKey ? `--issue ${options.issueKey}` : '';
    try {
      return execSync(`bash ./harness/scripts/task-init.sh ${askFlag} ${issueArg}`, { encoding: 'utf-8' }).trim();
    } catch (err: any) {
      return err.stdout || err.message;
    }
  }

  public runValidateOKF(): string {
    try {
      return execSync('npx tsx ./harness/scripts/validate-okf.ts', { encoding: 'utf-8' }).trim();
    } catch (err: any) {
      return err.stdout || err.message;
    }
  }

  public runDocsSync(scopes: string = 'auto'): string {
    try {
      return execSync(`bash ./harness/scripts/docs-sync.sh ${scopes}`, { encoding: 'utf-8' }).trim();
    } catch (err: any) {
      return err.stdout || err.message;
    }
  }

  public runGraphifySync(): string {
    try {
      return execSync('node ./harness/knowledge/graphify-sync.js', { encoding: 'utf-8' }).trim();
    } catch (err: any) {
      return err.stdout || err.message;
    }
  }

  // Programmatic binding for Antigravity Subagents
  public getSubagentBindings() {
    return {
      planner: { role: 'Initiative Planner & DoD Enforcer', agentFile: '.agents/agents/planner.yaml', skills: [] },
      architect: { role: '4-Layer Architecture Guardian', agentFile: '.agents/agents/architect.yaml', skills: [] },
      tauri: { role: 'Tauri v2 + Rust Client Specialist', agentFile: '.agents/agents/tauri.yaml', skills: [] },
      directus: { role: 'Directus CRM & PostgreSQL Specialist', agentFile: '.agents/agents/directus.yaml', skills: [] },
      solana: { role: 'Solana Devnet & Anchor Specialist', agentFile: '.agents/agents/solana.yaml', skills: ['solana-dev'] },
      qa: { role: 'TDD RED Phase & Verification Specialist', agentFile: '.agents/agents/qa.yaml', skills: ['tdd-primal'] },
      reviewer: { role: 'Refactoring, Clean Code & Quality Gatekeeper', agentFile: '.agents/agents/reviewer.yaml', skills: ['code-refactoring-refactor-clean', 'clean-code'] },
      security: { role: 'Security & Replay Auditor', agentFile: '.agents/agents/security.yaml', skills: [] },
      docs: { role: 'Canonical Knowledge & OKF Sync', agentFile: '.agents/agents/docs.yaml', skills: [] }
    };
  }
}
