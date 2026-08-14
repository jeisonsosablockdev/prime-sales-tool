import { execSync } from 'child_process';

export class GovernanceCheck {
  public check4LayerArchitecture(): { ok: boolean; output: string } {
    try {
      const out = execSync('bash ./harness/ci/check-layered-architecture.sh', { encoding: 'utf-8' });
      return { ok: true, output: out.trim() };
    } catch (err: any) {
      return { ok: false, output: err.stdout || err.message || String(err) };
    }
  }

  public checkOKFGovernance(): { ok: boolean; output: string } {
    try {
      const out = execSync('npx tsx ./harness/scripts/validate-okf.ts', { encoding: 'utf-8' });
      return { ok: true, output: out.trim() };
    } catch (err: any) {
      return { ok: false, output: err.stdout || err.message || String(err) };
    }
  }
}
