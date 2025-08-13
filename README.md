# Financial Readiness Gate Evidence Ledger
Safety-first mutual disclosure system: Readiness Gate, Evidence Ledger, Behavior Scoring, Jurisdiction Packs, and counsel-ready exports.

## Overview
This system provides a secure, privacy-preserving platform for managing disclosure readiness and evidence collection in legal and compliance contexts. The architecture prioritizes safety, privacy, and compliance through metadata-only storage and strict RBAC controls.

## Resources

- [Perplexity Labs App](https://www.perplexity.ai/apps/12bcb2a7-5493-4c21-b21b-4c84dda91ee6) - Interactive application for exploring financial readiness concepts

## Core Features
- **Readiness Gate**: Session-based readiness assessment and scoring
- **Evidence Ledger**: Metadata-only evidence tracking with cryptographic verification
- **Behavior Scoring**: Risk assessment and behavioral analysis
- **Jurisdiction Packs**: Locale-specific compliance and legal frameworks
- **Counsel-Ready Exports**: Structured data export for legal proceedings
- **RBAC & Safety Mode**: Role-based access control with safety-first information minimization

## Acceptance Criteria Checklist
The following criteria must be met for this safety-first mutual disclosure system:

### Infrastructure & Deployment
- [ ] **Docker Compose Health**: `docker-compose up` brings all services to healthy state
- [ ] **Container Orchestration**: All services (API, web, database) start successfully
- [ ] **Service Discovery**: Internal service communication works correctly
- [ ] **Health Checks**: All services report healthy status via health endpoints

### Core Architecture & Data Handling
- [ ] **Metadata-Only Storage**: System stores only evidence metadata, never raw documents
- [ ] **Cryptographic Hashes**: All evidence references use cryptographic verification
- [ ] **No Raw Documents**: Absolute guarantee that no raw document content is stored
- [ ] **Evidence Integrity**: Hash-based verification of evidence authenticity

### Security & Compliance
- [ ] **RBAC Implementation**: Role-based access control fully implemented and tested
- [ ] **Safety Mode Enforcement**: Sensitive information minimization active by default
- [ ] **Rate Limiting**: API rate limiting configured and functional
- [ ] **Privacy Controls**: Request ID tracking, audit logging, and data redaction
- [ ] **Security Documentation**: SECURITY.md covers vulnerability reporting and policies

### Testing & Quality Assurance
- [ ] **Playwright Smoke Tests**: Full end-to-end test covering:
  - [ ] User login and authentication
  - [ ] Session creation and management
  - [ ] Evidence addition (metadata only)
  - [ ] Readiness assessment
  - [ ] Data export functionality
- [ ] **CI Pipeline**: Continuous integration passes on fresh repository clone
- [ ] **Test Coverage**: All modules and features have adequate test coverage
- [ ] **Local Test Execution**: Tests run successfully via pnpm workflows

### Application Features
- [ ] **Readiness Gate**: Session-based readiness assessment functional
- [ ] **Evidence Ledger**: Metadata tracking and verification working
- [ ] **Behavior Scoring**: Risk assessment algorithms implemented
- [ ] **Jurisdiction Packs**: Locale-specific compliance frameworks available
- [ ] **Export Functionality**: Counsel-ready data exports generate correctly
- [ ] **User Management**: Authentication and user session management
- [ ] **API Endpoints**: All documented API endpoints functional and tested

### Documentation & Governance
- [ ] **Contributing Guidelines**: CONTRIBUTING.md defines development workflow
- [ ] **Security Policy**: SECURITY.md covers reporting, scope, and compliance stance
- [ ] **Code Ownership**: CODEOWNERS file assigns module responsibility
- [ ] **Architecture Decisions**: ADR documents key architectural choices
- [ ] **API Documentation**: OpenAPI specifications complete and current

## Architecture Decision Records
See `docs/adr/` for key architectural decisions, including:
- [ADR-0001: Metadata-Only Storage](docs/adr/0001-metadata-only-storage.md) - Core privacy and compliance architecture

## Development Setup
```bash
# Clone repository
git clone <repository-url>
cd financial-readiness-gate-evidence-ledger

# Install dependencies
pnpm install

# Start development environment
docker-compose up

# Run tests
pnpm test

# Run Playwright tests
pnpm test:e2e
```

## Project Structure
```
├── apps/
│   ├── api/          # Backend API service
│   └── web/          # Frontend application
├── packages/
│   └── ui/           # Shared UI components
├── docker/           # Docker configuration
├── openapi/          # API documentation
├── docs/
│   └── adr/          # Architecture Decision Records
├── SECURITY.md       # Security policy and reporting
├── CONTRIBUTING.md   # Development guidelines
└── CODEOWNERS       # Code ownership assignments
```

## Privacy & Compliance
This system implements a **metadata-only** architecture as a fundamental privacy and compliance measure:
- **No Raw Document Storage**: The system never stores actual document content
- **Cryptographic Verification**: All evidence uses hash-based integrity checking
- **RBAC Controls**: Strict role-based access control throughout
- **Safety Mode**: Default information minimization and redaction
- **Audit Trail**: Comprehensive logging with request ID tracking

## License
MIT License - see [LICENSE](LICENSE) file for details.

## Security
For security vulnerabilities, see [SECURITY.md](SECURITY.md) for reporting procedures and policies.
