# Design Document

## Overview

The Financial Readiness Gate Evidence Ledger is designed as a microservices-based system with a metadata-only architecture that prioritizes privacy, security, and compliance. The system uses a monorepo structure with separate API and web applications, containerized deployment, and strict role-based access controls.

### Key Design Principles

- **Metadata-Only Storage**: Never store raw document content, only cryptographic hashes and metadata
- **Privacy by Design**: Default to information minimization and safety mode
- **Cryptographic Verification**: All evidence integrity verified through hash-based mechanisms
- **Zero-Trust Security**: Comprehensive RBAC and audit logging throughout
- **Compliance-First**: Built-in jurisdiction-specific compliance frameworks

## Architecture

### High-Level Architecture

```mermaid
graph TB
    subgraph "Client Layer"
        WEB[Web Application<br/>Next.js]
        CLI[CLI Tools]
    end
    
    subgraph "API Gateway Layer"
        GATEWAY[API Gateway<br/>Rate Limiting & Auth]
    end
    
    subgraph "Application Layer"
        API[API Service<br/>Node.js/Express]
        AUTH[Auth Service<br/>JWT/RBAC]
    end
    
    subgraph "Business Logic Layer"
        READINESS[Readiness Gate<br/>Assessment Engine]
        EVIDENCE[Evidence Ledger<br/>Metadata Manager]
        BEHAVIOR[Behavior Scoring<br/>Risk Engine]
        JURISDICTION[Jurisdiction Packs<br/>Compliance Engine]
        EXPORT[Export Service<br/>Counsel Reports]
    end
    
    subgraph "Data Layer"
        METADATA_DB[(Metadata Database<br/>PostgreSQL)]
        CACHE[(Cache Layer<br/>Redis)]
        AUDIT_LOG[(Audit Log<br/>Append-Only)]
    end
    
    WEB --> GATEWAY
    CLI --> GATEWAY
    GATEWAY --> API
    API --> AUTH
    API --> READINESS
    API --> EVIDENCE
    API --> BEHAVIOR
    API --> JURISDICTION
    API --> EXPORT
    
    READINESS --> METADATA_DB
    EVIDENCE --> METADATA_DB
    BEHAVIOR --> METADATA_DB
    JURISDICTION --> METADATA_DB
    EXPORT --> METADATA_DB
    
    API --> CACHE
    API --> AUDIT_LOG
```

### Technology Stack

- **Frontend**: Next.js 14 with TypeScript, React 18
- **Backend**: Node.js with Express.js and TypeScript
- **Database**: PostgreSQL for metadata storage
- **Cache**: Redis for session and performance caching
- **Authentication**: JWT with role-based access control
- **Containerization**: Docker with Docker Compose
- **Testing**: Jest for unit tests, Playwright for E2E tests
- **Monitoring**: Health checks and audit logging

## Components and Interfaces

### 1. API Gateway and Authentication

**Purpose**: Central entry point with rate limiting, authentication, and request routing.

**Key Interfaces**:
```typescript
interface AuthenticationService {
  authenticate(credentials: LoginCredentials): Promise<AuthToken>
  validateToken(token: string): Promise<UserContext>
  refreshToken(refreshToken: string): Promise<AuthToken>
  logout(token: string): Promise<void>
}

interface RBACService {
  checkPermission(user: UserContext, resource: string, action: string): boolean
  getUserRoles(userId: string): Promise<Role[]>
  assignRole(userId: string, roleId: string): Promise<void>
}
```

### 2. Evidence Ledger Service

**Purpose**: Manages evidence metadata with cryptographic verification, ensuring no raw content storage.

**Key Interfaces**:
```typescript
interface EvidenceMetadata {
  id: string
  hash: string // SHA-256 hash of original document
  filename: string
  mimeType: string
  size: number
  uploadedAt: Date
  uploadedBy: string
  tags: string[]
  jurisdictionId?: string
}

interface EvidenceLedgerService {
  addEvidence(metadata: EvidenceMetadata): Promise<string>
  verifyEvidence(id: string, originalHash: string): Promise<boolean>
  getEvidenceMetadata(id: string): Promise<EvidenceMetadata>
  searchEvidence(criteria: SearchCriteria): Promise<EvidenceMetadata[]>
  getAuditTrail(evidenceId: string): Promise<AuditEntry[]>
}
```

### 3. Readiness Gate Assessment

**Purpose**: Session-based readiness evaluation with scoring algorithms.

**Key Interfaces**:
```typescript
interface ReadinessSession {
  id: string
  userId: string
  createdAt: Date
  status: 'active' | 'completed' | 'expired'
  assessmentCriteria: AssessmentCriteria[]
  currentScore: number
  completionPercentage: number
}

interface ReadinessGateService {
  createSession(userId: string, criteria: AssessmentCriteria[]): Promise<ReadinessSession>
  updateAssessment(sessionId: string, updates: AssessmentUpdate[]): Promise<ReadinessSession>
  calculateReadinessScore(sessionId: string): Promise<ReadinessScore>
  getSessionHistory(userId: string): Promise<ReadinessSession[]>
}
```

### 4. Behavior Scoring Engine

**Purpose**: Risk assessment and behavioral pattern analysis.

**Key Interfaces**:
```typescript
interface BehaviorMetrics {
  userId: string
  sessionCount: number
  evidenceSubmissionRate: number
  complianceViolations: number
  riskIndicators: RiskIndicator[]
  lastActivity: Date
}

interface BehaviorScoringService {
  calculateRiskScore(userId: string): Promise<RiskScore>
  updateBehaviorMetrics(userId: string, activity: ActivityEvent): Promise<void>
  flagRiskIndicators(userId: string): Promise<RiskIndicator[]>
  generateBehaviorReport(userId: string, timeRange: DateRange): Promise<BehaviorReport>
}
```

### 5. Jurisdiction Compliance Engine

**Purpose**: Manages locale-specific compliance frameworks and validation.

**Key Interfaces**:
```typescript
interface JurisdictionPack {
  id: string
  name: string
  region: string
  version: string
  complianceRules: ComplianceRule[]
  requiredFields: string[]
  exportFormats: ExportFormat[]
}

interface JurisdictionService {
  getJurisdictionPack(jurisdictionId: string): Promise<JurisdictionPack>
  validateCompliance(data: any, jurisdictionId: string): Promise<ComplianceResult>
  listAvailableJurisdictions(): Promise<JurisdictionPack[]>
  updateJurisdictionPack(pack: JurisdictionPack): Promise<void>
}
```

### 6. Export Service

**Purpose**: Generates counsel-ready structured data exports with integrity verification.

**Key Interfaces**:
```typescript
interface ExportRequest {
  sessionId?: string
  evidenceIds?: string[]
  format: 'pdf' | 'json' | 'xml'
  jurisdictionId?: string
  includeAuditTrail: boolean
}

interface ExportService {
  generateExport(request: ExportRequest): Promise<ExportResult>
  verifyExportIntegrity(exportId: string): Promise<IntegrityResult>
  getExportHistory(userId: string): Promise<ExportRecord[]>
  scheduleExport(request: ExportRequest, schedule: CronSchedule): Promise<string>
}
```

## Data Models

### Core Data Entities

```typescript
// User and Authentication
interface User {
  id: string
  email: string
  roles: Role[]
  createdAt: Date
  lastLogin: Date
  isActive: boolean
}

interface Role {
  id: string
  name: string
  permissions: Permission[]
  description: string
}

// Evidence and Metadata
interface EvidenceRecord {
  id: string
  hash: string // SHA-256 of original content
  metadata: EvidenceMetadata
  auditTrail: AuditEntry[]
  complianceStatus: ComplianceStatus
}

// Sessions and Assessments
interface AssessmentSession {
  id: string
  userId: string
  type: 'readiness' | 'compliance' | 'risk'
  status: SessionStatus
  data: Record<string, any>
  score: number
  createdAt: Date
  updatedAt: Date
}

// Audit and Compliance
interface AuditEntry {
  id: string
  requestId: string
  userId: string
  action: string
  resource: string
  timestamp: Date
  ipAddress: string
  userAgent: string
  result: 'success' | 'failure' | 'denied'
}
```

### Database Schema Design

**PostgreSQL Tables**:

1. **users** - User accounts and basic profile
2. **roles** - Role definitions and hierarchies  
3. **permissions** - Granular permission definitions
4. **user_roles** - Many-to-many user-role assignments
5. **evidence_records** - Evidence metadata (NO raw content)
6. **assessment_sessions** - Readiness and compliance sessions
7. **behavior_metrics** - User behavior and risk indicators
8. **jurisdiction_packs** - Compliance framework definitions
9. **export_records** - Export history and metadata
10. **audit_log** - Comprehensive audit trail (append-only)

## Error Handling

### Error Classification

1. **Authentication Errors** (401): Invalid credentials, expired tokens
2. **Authorization Errors** (403): Insufficient permissions, RBAC violations
3. **Validation Errors** (400): Invalid input, missing required fields
4. **Not Found Errors** (404): Resource doesn't exist
5. **Conflict Errors** (409): Duplicate resources, state conflicts
6. **Rate Limit Errors** (429): Too many requests
7. **Server Errors** (500): Internal system failures

### Error Response Format

```typescript
interface ErrorResponse {
  error: {
    code: string
    message: string
    details?: Record<string, any>
    requestId: string
    timestamp: string
  }
}
```

### Safety Mode Error Handling

- **Information Minimization**: Error messages never expose sensitive data
- **Request ID Tracking**: All errors include correlation IDs for audit
- **Graceful Degradation**: System continues operating with reduced functionality
- **Automatic Redaction**: Sensitive information automatically removed from logs

## Testing Strategy

### Unit Testing
- **Coverage Target**: 90%+ code coverage
- **Framework**: Jest with TypeScript support
- **Focus Areas**: Business logic, data validation, cryptographic functions
- **Mocking**: External dependencies and database interactions

### Integration Testing
- **Database Integration**: Test with real PostgreSQL instance
- **API Integration**: Full request/response cycle testing
- **Service Integration**: Inter-service communication validation
- **Cache Integration**: Redis caching behavior verification

### End-to-End Testing
- **Framework**: Playwright for browser automation
- **Test Scenarios**:
  - Complete user registration and authentication flow
  - Evidence submission and verification workflow
  - Readiness assessment completion
  - Export generation and download
  - RBAC permission enforcement
  - Cross-browser compatibility

### Security Testing
- **Authentication Testing**: Token validation, session management
- **Authorization Testing**: RBAC enforcement, privilege escalation prevention
- **Input Validation**: SQL injection, XSS prevention
- **Rate Limiting**: API throttling effectiveness
- **Cryptographic Testing**: Hash verification, data integrity

### Performance Testing
- **Load Testing**: Concurrent user simulation
- **Stress Testing**: System breaking point identification
- **Database Performance**: Query optimization validation
- **Cache Effectiveness**: Redis performance impact measurement

## Security Considerations

### Data Protection
- **Encryption at Rest**: Database encryption for sensitive metadata
- **Encryption in Transit**: TLS 1.3 for all communications
- **Key Management**: Secure key rotation and storage
- **Data Minimization**: Strict adherence to metadata-only principle

### Access Control
- **Multi-Factor Authentication**: Optional MFA for high-privilege users
- **Session Management**: Secure JWT with refresh token rotation
- **API Security**: Rate limiting, request validation, CORS configuration
- **Audit Logging**: Comprehensive activity tracking with tamper detection

### Compliance Features
- **GDPR Compliance**: Data portability, right to erasure (metadata only)
- **SOC 2 Type II**: Security controls and audit trail requirements
- **Legal Hold**: Evidence preservation capabilities
- **Data Residency**: Jurisdiction-specific data location controls

## Deployment Architecture

### Container Strategy
- **Multi-stage Builds**: Optimized Docker images for production
- **Health Checks**: Comprehensive service health monitoring
- **Resource Limits**: CPU and memory constraints for stability
- **Security Scanning**: Automated vulnerability assessment

### Service Discovery
- **Internal Networking**: Docker Compose networking for service communication
- **Load Balancing**: Nginx reverse proxy for web traffic
- **Service Mesh**: Future consideration for complex deployments
- **Monitoring**: Prometheus metrics and health endpoints

### Data Persistence
- **Database Volumes**: Persistent PostgreSQL data storage
- **Backup Strategy**: Automated database backups with encryption
- **Disaster Recovery**: Point-in-time recovery capabilities
- **Data Migration**: Version-controlled schema migrations