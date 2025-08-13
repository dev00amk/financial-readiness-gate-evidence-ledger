import type {
  ReadinessResult,
  Blocker,
  RiskFlag,
  BehaviorScore,
  JurisdictionPack,
  BlockerType,
  RiskFlagType,
} from '@frg/types';

export interface ReadinessInput {
  participantId: string;
  jurisdictionPacks: JurisdictionPack[];
  behaviorScore: BehaviorScore;
  riskFlags: RiskFlag[];
  evidenceItems: Array<{
    id: string;
    documentType: string;
    status: 'pending' | 'matched' | 'mismatch' | 'refused' | 'verified';
  }>;
  timelineMetrics: {
    averageResponseTime: number; // hours
    missedDeadlines: number;
    totalRequests: number;
  };
}

export class ReadinessEngine {
  /**
   * Deterministic computation of readiness assessment
   * Pure function with no side effects, fully testable
   */
  static computeReadiness(input: ReadinessInput): ReadinessResult {
    const blockers: Blocker[] = [];
    const riskFlags: RiskFlag[] = [...input.riskFlags];
    const computedAt = new Date().toISOString();

    // Check jurisdiction pack requirements
    for (const pack of input.jurisdictionPacks) {
      blockers.push(...this.checkPackRequirements(input, pack));
    }

    // Check hard stops (sanctions, litigation, etc.)
    blockers.push(...this.checkHardStops(input));

    // Check behavior thresholds
    blockers.push(...this.checkBehaviorThresholds(input));

    // Check evidence completeness
    blockers.push(...this.checkEvidenceCompleteness(input));

    // Determine overall readiness
    const readiness = blockers.length === 0 ? 'Ready' : 'NotReady';

    // Calculate confidence score
    const confidence = this.calculateConfidence(input, blockers);

    return {
      readiness,
      blockers,
      riskFlags,
      computedAt,
      jurisdictionPacks: input.jurisdictionPacks.map(p => p.key),
      confidence,
    };
  }

  private static checkPackRequirements(
    input: ReadinessInput,
    pack: JurisdictionPack
  ): Blocker[] {
    const blockers: Blocker[] = [];
    const verifiedEvidence = input.evidenceItems.filter(e => e.status === 'verified');

    // Check for missing required evidence types
    for (const requiredType of pack.requiredEvidence) {
      const hasEvidence = verifiedEvidence.some(e => e.documentType === requiredType);
      if (!hasEvidence) {
        blockers.push({
          id: `missing-${requiredType}-${pack.key}`,
          type: this.mapEvidenceTypeToBlocker(requiredType),
          description: `Missing required evidence: ${requiredType} for ${pack.name}`,
          required: true,
          created: new Date().toISOString(),
          jurisdictionPack: pack.key,
        });
      }
    }

    return blockers;
  }

  private static checkHardStops(input: ReadinessInput): Blocker[] {
    const blockers: Blocker[] = [];

    // Check for sanctions hits
    const sanctionsFlags = input.riskFlags.filter(f => f.type === 'sanctions');
    if (sanctionsFlags.length > 0) {
      blockers.push({
        id: 'sanctions-hit',
        type: 'SANCTIONS_HIT',
        description: 'Sanctions screening returned positive matches',
        required: true,
        created: new Date().toISOString(),
      });
    }

    // Check for active litigation
    const litigationFlags = input.riskFlags.filter(f => f.type === 'litigation');
    if (litigationFlags.some(f => f.severity === 'critical' || f.severity === 'high')) {
      blockers.push({
        id: 'active-litigation',
        type: 'ACTIVE_LITIGATION',
        description: 'Active litigation or fraud investigation detected',
        required: true,
        created: new Date().toISOString(),
      });
    }

    // Check for UBO refusal
    const ownershipFlags = input.riskFlags.filter(f => f.type === 'ownership_refusal');
    if (ownershipFlags.length > 0) {
      blockers.push({
        id: 'ubo-refusal',
        type: 'UBO_REFUSAL',
        description: 'Beneficial ownership disclosure refused',
        required: true,
        created: new Date().toISOString(),
      });
    }

    return blockers;
  }

  private static checkBehaviorThresholds(input: ReadinessInput): Blocker[] {
    const blockers: Blocker[] = [];
    const { behaviorScore } = input;

    // Check minimum behavior score requirements
    for (const pack of input.jurisdictionPacks) {
      if (behaviorScore.overallScore < pack.thresholds.behaviorMinScore) {
        blockers.push({
          id: `behavior-threshold-${pack.key}`,
          type: 'INCOMPLETE_EVIDENCE',
          description: `Behavior score ${behaviorScore.overallScore} below required ${pack.thresholds.behaviorMinScore} for ${pack.name}`,
          required: true,
          created: new Date().toISOString(),
          jurisdictionPack: pack.key,
        });
      }

      // Check timeliness requirements
      if (input.timelineMetrics.averageResponseTime > pack.thresholds.timelinessRequirement) {
        blockers.push({
          id: `timeliness-${pack.key}`,
          type: 'INCOMPLETE_EVIDENCE',
          description: `Average response time ${input.timelineMetrics.averageResponseTime}h exceeds ${pack.thresholds.timelinessRequirement}h requirement`,
          required: true,
          created: new Date().toISOString(),
          jurisdictionPack: pack.key,
        });
      }
    }

    // Check for coercive control indicators
    const coerciveFlags = input.riskFlags.filter(f => f.type === 'behavior_red_flag');
    const coerciveCount = coerciveFlags.filter(f => 
      f.description.toLowerCase().includes('coercive') || 
      f.description.toLowerCase().includes('control')
    ).length;

    if (coerciveCount > 0) {
      blockers.push({
        id: 'coercive-control',
        type: 'COERCIVE_CONTROL',
        description: 'Coercive control indicators detected in behavior patterns',
        required: true,
        created: new Date().toISOString(),
      });
    }

    return blockers;
  }

  private static checkEvidenceCompleteness(input: ReadinessInput): Blocker[] {
    const blockers: Blocker[] = [];
    const { evidenceItems } = input;

    // Check for refused or mismatched evidence
    const refusedEvidence = evidenceItems.filter(e => e.status === 'refused');
    const mismatchedEvidence = evidenceItems.filter(e => e.status === 'mismatch');

    if (refusedEvidence.length > 0 || mismatchedEvidence.length > 0) {
      blockers.push({
        id: 'incomplete-evidence',
        type: 'INCOMPLETE_EVIDENCE',
        description: `${refusedEvidence.length} refused, ${mismatchedEvidence.length} mismatched evidence items require resolution`,
        required: true,
        created: new Date().toISOString(),
      });
    }

    return blockers;
  }

  private static calculateConfidence(
    input: ReadinessInput,
    blockers: Blocker[]
  ): number {
    let confidence = 1.0;

    // Reduce confidence based on pending evidence
    const pendingEvidence = input.evidenceItems.filter(e => e.status === 'pending');
    confidence -= (pendingEvidence.length * 0.1);

    // Reduce confidence based on risk flags
    const highRiskFlags = input.riskFlags.filter(f => f.severity === 'high' || f.severity === 'critical');
    confidence -= (highRiskFlags.length * 0.15);

    // Reduce confidence based on behavior score uncertainty
    if (input.behaviorScore.overallScore < 0.7) {
      confidence -= 0.2;
    }

    // Reduce confidence based on timeline issues
    if (input.timelineMetrics.missedDeadlines > 0) {
      confidence -= (input.timelineMetrics.missedDeadlines * 0.1);
    }

    // Ensure confidence stays within bounds
    return Math.max(0.0, Math.min(1.0, confidence));
  }

  private static mapEvidenceTypeToBlocker(evidenceType: string): BlockerType {
    const typeMap: Record<string, BlockerType> = {
      'kyc_identity': 'MISSING_PACK_KYC',
      'kyc_address': 'MISSING_PACK_KYC',
      'aml_screening': 'MISSING_PACK_AML',
      'aml_source_of_funds': 'MISSING_PACK_AML',
      'tax_return': 'MISSING_PACK_TAX',
      'tax_clearance': 'MISSING_PACK_TAX',
    };

    return typeMap[evidenceType] || 'INCOMPLETE_EVIDENCE';
  }
}

export default ReadinessEngine;