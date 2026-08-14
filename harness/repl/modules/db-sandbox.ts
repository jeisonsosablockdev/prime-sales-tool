import { ReplContextInfo } from '../repl-context';

export class DbSandbox {
  constructor(private context: ReplContextInfo) {}

  public async queryDirectusMock(collection: string, queryOpts: Record<string, any> = {}) {
    const directusUrl = this.context.env['DIRECTUS_URL'] || 'http://localhost:8055';
    return {
      status: 'simulated',
      url: directusUrl,
      collection,
      queryOpts,
      mockData: [
        { id: 1, name: 'Acme Corp', status: 'qualified', lead_score: 85 },
        { id: 2, name: 'Stark Industries', status: 'pending_approval', lead_score: 92 }
      ]
    };
  }

  public explainSqliteQuery(sql: string) {
    return {
      query: sql,
      executionEngine: 'Tauri v2 sqlx (SQLite Embedded)',
      estimatedLatencyMs: '< 0.5 ms',
      plan: 'SEARCH TABLE local_leads USING INDEX idx_leads_score (score>?)'
    };
  }
}
