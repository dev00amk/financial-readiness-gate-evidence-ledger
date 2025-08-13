// Core Evidence Types
export interface EvidenceItem {
  id: string;
  claimId: string;
  title: string;
  description: string;
  evidenceHash: string;
  documentType: string;
  status: EvidenceStatus;
  uploadedAt: string;
  verifiedAt?: string;
  verifierMetadata?: VerifierMetadata;
}

export type EvidenceStatus = 'pending' | 'matched' | 'mismatch' | 'refused' | 'verified';

export interface VerifierMetadata {
  verifierId: string;
  verifierName: string;
  verificationDate: string;
  notes?: string;
}

// Behavior and Scoring Types
export interface BehaviorEvent {
  id: string;
  sessionId: string;
  participantId: string;
  eventType: BehaviorEventType;
  timestamp: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
  metadata?: Record<string, unknown>;
}

export type BehaviorEventType = 
  | 'cooperation'
  | 'timeliness'
  | 'communication'
  | 'refusal'
  | 'evasion'
  | 'coercive_control'
  | 'transparency'
  | 'document_quality';

export interface BehaviorScore {
  participantId: string;
  overallScore: number;
  cooperationScore: number;
  timelinessScore: number;
  transparencyScore: number;
  lastUpdated: string;
  riskLevel: 'green' | 'amber' | 'red';
}

// Risk and Blocking Types
export interface RiskFlag {
  id: string;
  type: RiskFlagType;
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  detected: string;
  source: string;
  metadata?: Record<string, unknown>;
}

export type RiskFlagType =
  | 'sanctions'
  | 'pep'
  | 'tax_nonfiler'
  | 'litigation'
  | 'fraud_investigation'
  | 'cash_pattern'
  | 'ownership_refusal'
  | 'behavior_red_flag';

export interface Blocker {
  id: string;
  type: BlockerType;
  description: string;
  required: boolean;
  created: string;
  resolvedAt?: string;
  jurisdictionPack?: string;
}

export type BlockerType =
  | 'MISSING_PACK_KYC'
  | 'MISSING_PACK_AML'
  | 'MISSING_PACK_TAX'
  | 'SANCTIONS_HIT'
  | 'ACTIVE_LITIGATION'
  | 'UBO_REFUSAL'
  | 'COERCIVE_CONTROL'
  | 'INCOMPLETE_EVIDENCE';

// Readiness Assessment
export interface ReadinessResult {
  readiness: 'Ready' | 'NotReady';
  blockers: Blocker[];
  riskFlags: RiskFlag[];
  computedAt: string;
  jurisdictionPacks: string[];
  confidence: number;
}

// Safeguards and Jurisdiction
export interface Safeguard {
  id: string;
  title: string;
  description: string;
  type: 'clause' | 'condition' | 'requirement';
  status: 'proposed' | 'accepted' | 'rejected' | 'modified';
  proposedBy: string;
  proposedAt: string;
  respondedAt?: string;
  counselMode: boolean;
  metadata?: Record<string, unknown>;
}

export interface JurisdictionPack {
  id: string;
  key: string;
  name: string;
  description: string;
  version: string;
  author: string;
  publishedAt: string;
  requiredEvidence: string[];
  hardStops: BlockerType[];
  thresholds: {
    behaviorMinScore: number;
    riskMaxFlags: number;
    timelinessRequirement: number;
  };
  safeguards: Safeguard[];
}

// Export and Reporting
export interface ExportRecord {
  id: string;
  sessionId: string;
  type: 'pdf' | 'json';
  bundleHash: string;
  downloadToken: string;
  generatedAt: string;
  expiresAt: string;
  metadata: {
    includesEvidence: boolean;
    includesBehavior: boolean;
    includesReadiness: boolean;
    totalPages?: number;
    fileSize: number;
  };
}

// Session and Participant Management
export interface Session {
  id: string;
  title: string;
  description?: string;
  status: SessionStatus;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  safetyMode: boolean;
  participants: Participant[];
  pact?: Pact;
}

export type SessionStatus = 'draft' | 'active' | 'completed' | 'archived';

export interface Participant {
  id: string;
  sessionId: string;
  email: string;
  role: 'initiator' | 'counterparty' | 'counsel' | 'verifier';
  status: 'invited' | 'active' | 'completed';
  invitedAt: string;
  joinedAt?: string;
  alias?: string;
}

export interface Pact {
  id: string;
  sessionId: string;
  content: string;
  contentHash: string;
  signedBy: PactSignature[];
  deadline?: string;
  status: 'draft' | 'active' | 'signed' | 'expired';
  createdAt: string;
  updatedAt: string;
}

export interface PactSignature {
  participantId: string;
  signedAt: string;
  signature: string;
  ipAddress: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: Record<string, unknown>;
  };
  timestamp: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// Authentication and Authorization
export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  permissions: string[];
  createdAt: string;
  lastLoginAt?: string;
  mfaEnabled: boolean;
}

export type UserRole = 'admin' | 'counsel' | 'user' | 'verifier';

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

// Safety and Privacy Types
export interface SafetySettings {
  aliasMode: boolean;
  pinLockEnabled: boolean;
  quickExitEnabled: boolean;
  coverStoryMode: boolean;
  localFirstMode: boolean;
  cloudSyncEnabled: boolean;
}