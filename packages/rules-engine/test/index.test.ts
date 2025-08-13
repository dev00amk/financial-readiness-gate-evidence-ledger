import { describe, it, expect } from 'vitest';
import { ReadinessEngine, type ReadinessInput } from '../src/index';
import type { JurisdictionPack, BehaviorScore, RiskFlag } from '@frg/types';

describe('ReadinessEngine', () => {
  const mockJurisdictionPack: JurisdictionPack = {
    id: 'test-pack',
    key: 'TEST_PACK_V1',
    name: 'Test Jurisdiction Pack',
    description: 'Test pack for unit tests',
    version: '1.0.0',
    author: 'Test Author',
    publishedAt: '2024-01-01T00:00:00Z',
    requiredEvidence: ['kyc_identity', 'aml_screening', 'tax_return'],
    hardStops: ['SANCTIONS_HIT', 'ACTIVE_LITIGATION'],
    thresholds: {
      behaviorMinScore: 0.8,
      riskMaxFlags: 2,
      timelinessRequirement: 48, // 48 hours
    },
    safeguards: [],
  };

  const mockBehaviorScore: BehaviorScore = {
    participantId: 'test-participant',
    overallScore: 0.85,
    cooperationScore: 0.9,
    timelinessScore: 0.8,
    transparencyScore: 0.85,
    lastUpdated: '2024-01-01T00:00:00Z',
    riskLevel: 'green',
  };

  const createBaseInput = (): ReadinessInput => ({
    participantId: 'test-participant',
    jurisdictionPacks: [mockJurisdictionPack],
    behaviorScore: mockBehaviorScore,
    riskFlags: [],
    evidenceItems: [
      { id: '1', documentType: 'kyc_identity', status: 'verified' },
      { id: '2', documentType: 'aml_screening', status: 'verified' },
      { id: '3', documentType: 'tax_return', status: 'verified' },
    ],
    timelineMetrics: {
      averageResponseTime: 24,
      missedDeadlines: 0,
      totalRequests: 10,
    },
  });

  describe('computeReadiness', () => {
    it('should return Ready when all requirements are met', () => {
      const input = createBaseInput();
      const result = ReadinessEngine.computeReadiness(input);

      expect(result.readiness).toBe('Ready');
      expect(result.blockers).toHaveLength(0);
      expect(result.confidence).toBeGreaterThan(0.9);
      expect(result.jurisdictionPacks).toEqual(['TEST_PACK_V1']);
    });

    it('should return NotReady when evidence is missing', () => {
      const input = createBaseInput();
      input.evidenceItems = [
        { id: '1', documentType: 'kyc_identity', status: 'verified' },
        // Missing aml_screening and tax_return
      ];

      const result = ReadinessEngine.computeReadiness(input);

      expect(result.readiness).toBe('NotReady');
      expect(result.blockers).toHaveLength(2);
      expect(result.blockers[0].type).toBe('MISSING_PACK_AML');
      expect(result.blockers[1].type).toBe('MISSING_PACK_TAX');
    });

    it('should block on sanctions hit (hard stop)', () => {
      const input = createBaseInput();
      input.riskFlags = [
        {
          id: 'sanctions-1',
          type: 'sanctions',
          severity: 'critical',
          description: 'OFAC sanctions list match',
          detected: '2024-01-01T00:00:00Z',
          source: 'OFAC',
        },
      ];

      const result = ReadinessEngine.computeReadiness(input);

      expect(result.readiness).toBe('NotReady');
      expect(result.blockers.some(b => b.type === 'SANCTIONS_HIT')).toBe(true);
    });

    it('should block on active litigation (hard stop)', () => {
      const input = createBaseInput();
      input.riskFlags = [
        {
          id: 'litigation-1',
          type: 'litigation',
          severity: 'high',
          description: 'Active fraud investigation',
          detected: '2024-01-01T00:00:00Z',
          source: 'Court Records',
        },
      ];

      const result = ReadinessEngine.computeReadiness(input);

      expect(result.readiness).toBe('NotReady');
      expect(result.blockers.some(b => b.type === 'ACTIVE_LITIGATION')).toBe(true);
    });

    it('should block on UBO refusal (hard stop)', () => {
      const input = createBaseInput();
      input.riskFlags = [
        {
          id: 'ubo-refusal-1',
          type: 'ownership_refusal',
          severity: 'high',
          description: 'Refused to disclose beneficial ownership',
          detected: '2024-01-01T00:00:00Z',
          source: 'Manual Review',
        },
      ];

      const result = ReadinessEngine.computeReadiness(input);

      expect(result.readiness).toBe('NotReady');
      expect(result.blockers.some(b => b.type === 'UBO_REFUSAL')).toBe(true);
    });

    it('should block on low behavior score', () => {
      const input = createBaseInput();
      input.behaviorScore.overallScore = 0.5; // Below 0.8 threshold

      const result = ReadinessEngine.computeReadiness(input);

      expect(result.readiness).toBe('NotReady');
      expect(result.blockers.some(b => b.description.includes('Behavior score'))).toBe(true);
    });

    it('should block on poor timeliness', () => {
      const input = createBaseInput();
      input.timelineMetrics.averageResponseTime = 72; // Above 48 hour threshold

      const result = ReadinessEngine.computeReadiness(input);

      expect(result.readiness).toBe('NotReady');
      expect(result.blockers.some(b => b.description.includes('response time'))).toBe(true);
    });

    it('should block on coercive control indicators', () => {
      const input = createBaseInput();
      input.riskFlags = [
        {
          id: 'coercive-1',
          type: 'behavior_red_flag',
          severity: 'high',
          description: 'Coercive control patterns detected',
          detected: '2024-01-01T00:00:00Z',
          source: 'Behavior Analysis',
        },
      ];

      const result = ReadinessEngine.computeReadiness(input);

      expect(result.readiness).toBe('NotReady');
      expect(result.blockers.some(b => b.type === 'COERCIVE_CONTROL')).toBe(true);
    });

    it('should block on refused or mismatched evidence', () => {
      const input = createBaseInput();
      input.evidenceItems = [
        { id: '1', documentType: 'kyc_identity', status: 'verified' },
        { id: '2', documentType: 'aml_screening', status: 'refused' },
        { id: '3', documentType: 'tax_return', status: 'mismatch' },
      ];

      const result = ReadinessEngine.computeReadiness(input);

      expect(result.readiness).toBe('NotReady');
      expect(result.blockers.some(b => b.type === 'INCOMPLETE_EVIDENCE')).toBe(true);
    });

    it('should reduce confidence based on pending evidence', () => {
      const input = createBaseInput();
      input.evidenceItems.push(
        { id: '4', documentType: 'additional_doc', status: 'pending' }
      );

      const result = ReadinessEngine.computeReadiness(input);

      expect(result.confidence).toBeLessThan(1.0);
    });

    it('should reduce confidence based on high risk flags', () => {
      const input = createBaseInput();
      input.riskFlags = [
        {
          id: 'risk-1',
          type: 'cash_pattern',
          severity: 'high',
          description: 'Suspicious cash transaction patterns',
          detected: '2024-01-01T00:00:00Z',
          source: 'Transaction Analysis',
        },
      ];

      const result = ReadinessEngine.computeReadiness(input);

      expect(result.confidence).toBeLessThan(1.0);
    });

    it('should reduce confidence based on missed deadlines', () => {
      const input = createBaseInput();
      input.timelineMetrics.missedDeadlines = 2;

      const result = ReadinessEngine.computeReadiness(input);

      expect(result.confidence).toBeLessThan(1.0);
    });

    it('should handle multiple jurisdiction packs', () => {
      const secondPack: JurisdictionPack = {
        ...mockJurisdictionPack,
        id: 'second-pack',
        key: 'SECOND_PACK_V1',
        name: 'Second Jurisdiction Pack',
        requiredEvidence: ['additional_kyc'],
        thresholds: {
          behaviorMinScore: 0.9, // Higher threshold
          riskMaxFlags: 1,
          timelinessRequirement: 24,
        },
      };

      const input = createBaseInput();
      input.jurisdictionPacks.push(secondPack);
      input.behaviorScore.overallScore = 0.85; // Below 0.9 threshold for second pack

      const result = ReadinessEngine.computeReadiness(input);

      expect(result.readiness).toBe('NotReady');
      expect(result.jurisdictionPacks).toEqual(['TEST_PACK_V1', 'SECOND_PACK_V1']);
      expect(result.blockers.length).toBeGreaterThan(0);
    });

    it('should be deterministic - same input produces same output', () => {
      const input = createBaseInput();
      
      const result1 = ReadinessEngine.computeReadiness(input);
      const result2 = ReadinessEngine.computeReadiness(input);

      expect(result1.readiness).toBe(result2.readiness);
      expect(result1.blockers.length).toBe(result2.blockers.length);
      expect(result1.confidence).toBe(result2.confidence);
      expect(result1.jurisdictionPacks).toEqual(result2.jurisdictionPacks);
    });
  });
});