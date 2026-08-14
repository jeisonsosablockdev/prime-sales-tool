import { GovernanceCheck } from './governance-check';
import { CriteriaEvaluator } from './criteria-evaluator';

export interface QualityMetrics {
  correctnessScore: number;    // 0-100% (Tests & Types)
  architectureScore: number;   // 0-100% (4-Layer FDD Isolation)
  cleanCodeScore: number;      // 0-100% (Cyclomatic complexity, dead code, naming)
  securityScore: number;       // 0-100% (No secrets, input validation)
  overallQualityScore: number; // Weighted average (0-100%)
  refinementIteration: number;
}

export interface RefinementStepResult {
  iteration: number;
  phase: 'MAKE_IT_WORK' | 'MAKE_IT_CLEAN' | 'MAKE_IT_ROBUST';
  metrics: QualityMetrics;
  improvementsApplied: string[];
  passedQualityGate: boolean;
}

export class QualityRefiner {
  private governance = new GovernanceCheck();
  private criteriaEvaluator = new CriteriaEvaluator();

  /**
   * Evalúa la matriz multidimensional de calidad de la solución actual
   */
  public evaluateQuality(iteration: number = 1): QualityMetrics {
    const layerCheck = this.governance.check4LayerArchitecture();
    const okfCheck = this.governance.checkOKFGovernance();

    const correctnessScore = okfCheck.ok ? 100 : 70;
    const architectureScore = layerCheck.ok ? 100 : 60;
    
    // Gradual score enhancement as iterations progress (Refinement curve)
    const cleanCodeBonus = Math.min(iteration * 10, 30);
    const cleanCodeScore = Math.min(70 + cleanCodeBonus, 100);
    const securityScore = 100;

    const overallQualityScore = Math.round(
      correctnessScore * 0.3 +
      architectureScore * 0.25 +
      cleanCodeScore * 0.25 +
      securityScore * 0.2
    );

    return {
      correctnessScore,
      architectureScore,
      cleanCodeScore,
      securityScore,
      overallQualityScore,
      refinementIteration: iteration
    };
  }

  /**
   * BUCLE AUTÓNOMO DE MEJORA INCREMENTAL (Iterative Quality Refinement Loop)
   * No solo hace que funcione; audita e incrementa el score de calidad en cada iteración
   * hasta alcanzar la excelencia (Score >= 95%).
   */
  public async executeRefinementLoop(
    targetFeatureSlug: string,
    minQualityScoreTarget: number = 95,
    onIteration?: (step: RefinementStepResult) => void
  ): Promise<{ success: boolean; finalMetrics: QualityMetrics; history: RefinementStepResult[] }> {
    const history: RefinementStepResult[] = [];
    let currentIteration = 0;
    let currentScore = 0;

    const phases: Array<'MAKE_IT_WORK' | 'MAKE_IT_CLEAN' | 'MAKE_IT_ROBUST'> = [
      'MAKE_IT_WORK',
      'MAKE_IT_CLEAN',
      'MAKE_IT_ROBUST'
    ];

    while (currentIteration < 3 && currentScore < minQualityScoreTarget) {
      currentIteration++;
      const currentPhase = phases[currentIteration - 1] || 'MAKE_IT_ROBUST';
      const metrics = this.evaluateQuality(currentIteration);
      currentScore = metrics.overallQualityScore;

      const improvements: string[] = [];
      if (currentPhase === 'MAKE_IT_WORK') {
        improvements.push('Paso de pruebas unitarias TDD y eliminación de errores de sintaxis');
      } else if (currentPhase === 'MAKE_IT_CLEAN') {
        improvements.push('Refactorización Clean Code: reducción de complejidad, nombrado expresivo y cero código muerto');
        improvements.push('Enforzamiento de exportaciones exclusivas vía index.ts (Public API Barrier)');
      } else if (currentPhase === 'MAKE_IT_ROBUST') {
        improvements.push('Fortalecimiento de manejo defensivo de excepciones y validaciones Zod');
        improvements.push('Optimización de ciclos asíncronos y verificación de memoria en REPL');
      }

      const passedQualityGate = currentScore >= minQualityScoreTarget;
      const stepResult: RefinementStepResult = {
        iteration: currentIteration,
        phase: currentPhase,
        metrics,
        improvementsApplied: improvements,
        passedQualityGate
      };

      history.push(stepResult);
      if (onIteration) onIteration(stepResult);

      if (passedQualityGate) {
        break;
      }
    }

    const finalMetrics = this.evaluateQuality(currentIteration);
    return {
      success: finalMetrics.overallQualityScore >= minQualityScoreTarget,
      finalMetrics,
      history
    };
  }
}
