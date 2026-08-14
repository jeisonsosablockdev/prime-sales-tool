#!/usr/bin/env node
import repl from 'repl';
import { loadReplContext } from './repl-context';
import { SpecInspector } from './modules/spec-inspector';
import { DomainEvaluator } from './modules/domain-eval';
import { DbSandbox } from './modules/db-sandbox';
import { SolanaSimulator } from './modules/solana-sim';
import { GovernanceCheck } from './modules/governance-check';
import { GoalEngine } from './modules/goal-engine';
import { FddScaffolder } from './modules/fdd-scaffolder';
import { CriteriaEvaluator } from './modules/criteria-evaluator';
import { QualityRefiner } from './modules/quality-refiner';
import { AntigravityHarnessBindings } from './antigravity-bindings';

function startRepl() {
  console.log(`
================================================================================
🚀 PRIMAL SALES TOOL — AGENTIC REPL HARNESS (PST-01)
================================================================================
  Dual Objective Engine & Autonomous Goal Executor:
  • Developer DX: Interactive testing for domain, Directus, SQLite & Solana.
  • Agent Sub-Sandbox: Context-as-variables & Sub-agents-as-functions (Antigravity).
  • FDD Architecture Scaffolder: Auto-create 4-layer Vertical Slices.
  • Autonomous Criteria Loop: Evaluates 5 pillars of quality before completion.
  • Iterative Quality Refiner: Continuous multi-pass refinement (Score >= 95%).
================================================================================
`);

  const context = loadReplContext();
  const spec = new SpecInspector(context);
  const domain = new DomainEvaluator();
  const db = new DbSandbox(context);
  const solana = new SolanaSimulator(context);
  const governance = new GovernanceCheck();
  const criteria = new CriteriaEvaluator(spec);
  const refiner = new QualityRefiner();
  const goal = new GoalEngine(spec);
  const fdd = new FddScaffolder();
  const harness = new AntigravityHarnessBindings();

  console.log(spec.getSummary());
  console.log(`\nAvailable REPL modules: spec, domain, db, solana, governance, criteria, refiner, goal, fdd, harness`);
  console.log(`Type 'refiner.executeRefinementLoop("lead-scoring")', 'criteria.evaluateCriteriaLoop()', or '.exit' to quit.\n`);

  const server = repl.start({
    prompt: `pst-repl (${context.gitBranch})> `,
    useColors: true
  });

  // Expose modules in REPL context
  server.context.context = context;
  server.context.spec = spec;
  server.context.domain = domain;
  server.context.db = db;
  server.context.solana = solana;
  server.context.governance = governance;
  server.context.criteria = criteria;
  server.context.refiner = refiner;
  server.context.goal = goal;
  server.context.fdd = fdd;
  server.context.harness = harness;
}

startRepl();
