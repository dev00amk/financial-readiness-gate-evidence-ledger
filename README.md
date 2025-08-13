# Financial Readiness Gate & Evidence Ledger

**Enterprise-Grade Monorepo** - A production-ready TypeScript monorepo implementing a safety-first mutual disclosure system with Financial Readiness Gate, Evidence Ledger, Behavior Scoring, Jurisdiction Modules, and counsel-ready exports.

## 🏗️ Monorepo Structure

```
├── apps/
│   ├── web/          # Next.js 14 App Router frontend
│   └── api/          # NestJS backend API
├── packages/
│   ├── shared/       # Shared TypeScript utilities
│   ├── ui/           # shadcn/ui component library
│   ├── config/       # ESLint, TypeScript configs
│   └── database/     # Prisma schema & migrations
├── docker-compose.yml
├── turbo.json
├── package.json
└── pnpm-workspace.yaml
```

## 🚀 Tech Stack

### Core Technologies
- **Package Manager**: pnpm with workspaces
- **Build System**: Turbo (turborepo)
- **Language**: TypeScript throughout
- **Runtime**: Node.js 20.11.0 (see .nvmrc)

### Frontend (apps/web)
- **Framework**: Next.js 14 App Router
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: Zustand
- **Forms**: React Hook Form + Zod validation
- **Internationalization**: next-i18next
- **Authentication**: NextAuth.js with TOTP MFA

### Backend (apps/api)
- **Framework**: NestJS with TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Queue System**: BullMQ with Redis
- **API Documentation**: OpenAPI (Swagger)
- **Authentication**: JWT + refresh tokens + TOTP MFA

### Infrastructure & DevOps
- **Containerization**: Docker + Docker Compose
- **CI/CD**: GitHub Actions (lint, typecheck, test, migrate, build)
- **Testing**: Vitest + Supertest (API) + Playwright (E2E)
- **Code Quality**: ESLint + Prettier + EditorConfig
- **Environment**: dotenv-flow with Zod schema validation

### Storage & External Services
- **File Storage**: S3-compatible (MinIO) with KMS encryption stubs
- **PDF Generation**: Server-side Puppeteer (HTML-to-PDF)
- **Charts**: Recharts for behavior timeline visualization
- **Storage Strategy**: Metadata-only by default, encrypted blobs optional

## 🛠️ Development Setup

### Prerequisites

```bash
# Install Node.js (version specified in .nvmrc)
nvm install
nvm use

# Install pnpm globally
npm install -g pnpm@8.15.6
```

### Installation

```bash
# Clone the repository
git clone https://github.com/dev00amk/financial-readiness-gate-evidence-ledger.git
cd financial-readiness-gate-evidence-ledger

# Install dependencies
pnpm install

# Start development environment with Docker
docker-compose up -d

# Run database migrations
pnpm db:migrate

# Seed development data
pnpm db:seed
```

### Development Commands

```bash
# Start development servers for all apps
pnpm dev

# Build all packages and apps
pnpm build

# Run linting
pnpm lint

# Run type checking
pnpm type-check

# Run tests
pnpm test

# Run E2E tests
pnpm test:e2e

# Format code
pnpm format

# Clean build artifacts
pnpm clean
```

### Database Operations

```bash
# Generate Prisma client
pnpm db:generate

# Push schema changes to database
pnpm db:push

# Create and run migrations
pnpm db:migrate

# Seed database with test data
pnpm db:seed
```

## 🏛️ System Architecture

### Financial Readiness Gate
- **Safety-by-Design**: Deterministic rules engine
- **Jurisdiction Modules**: Configurable compliance frameworks
- **Risk Assessment**: Multi-factor behavior scoring
- **Evidence Requirements**: Structured provenance tracking

### Evidence Ledger
- **Immutable Records**: Cryptographic integrity
- **Metadata-First**: No raw documents by default
- **Provenance Chain**: Full audit trail
- **Counsel-Ready**: Export formats for legal review

### Behavior Scoring
- **Multi-Dimensional**: Financial, operational, compliance metrics
- **Real-Time Updates**: Event-driven score adjustments
- **Historical Analysis**: Timeline visualization
- **Threshold Management**: Configurable alerting

## 🔒 Security & Compliance

### Authentication & Authorization
- **Multi-Factor Authentication**: TOTP-based 2FA
- **JWT Tokens**: Secure session management
- **Role-Based Access**: Granular permissions
- **Session Security**: Automatic timeout and refresh

### Data Protection
- **Encryption at Rest**: KMS-managed keys
- **Encryption in Transit**: TLS 1.3
- **Data Minimization**: Metadata-only storage by default
- **Audit Logging**: Comprehensive access tracking

### Compliance Features
- **Jurisdiction Modules**: Country-specific regulations
- **Data Retention**: Configurable lifecycle policies
- **Export Controls**: Counsel-ready documentation
- **Privacy Controls**: GDPR/CCPA compliance tools

## 🚀 Deployment

### Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
# Database
DATABASE_URL="postgresql://user:pass@localhost:5432/frg_db"

# Redis
REDIS_URL="redis://localhost:6379"

# Authentication
NEXTAUTH_SECRET="your-nextauth-secret"
NEXTAUTH_URL="http://localhost:3000"
JWT_SECRET="your-jwt-secret"

# Storage (MinIO)
MINIO_ROOT_USER="minioadmin"
MINIO_ROOT_PASSWORD="minioadmin"
MINIO_ENDPOINT="http://localhost:9000"
S3_BUCKET_NAME="frg-storage"

# Encryption
KMS_KEY_ID="your-kms-key-id"
```

### Production Deployment

```bash
# Build production images
docker-compose -f docker-compose.prod.yml build

# Deploy to production
docker-compose -f docker-compose.prod.yml up -d

# Run migrations in production
docker-compose exec api pnpm db:migrate
```

## 📚 Documentation

- **API Documentation**: Available at `/api/docs` (Swagger UI)
- **Component Storybook**: Run `pnpm storybook` (when available)
- **Type Documentation**: Generated from TypeScript definitions
- **Architecture Decisions**: See `docs/adr/` directory

## 🤝 Contributing

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Code Quality

- All code must pass linting (`pnpm lint`)
- Type checking must pass (`pnpm type-check`)
- Tests must pass (`pnpm test`)
- E2E tests must pass (`pnpm test:e2e`)
- Code must be formatted (`pnpm format`)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Links

- **Repository**: [GitHub](https://github.com/dev00amk/financial-readiness-gate-evidence-ledger)
- **Issues**: [Bug Reports & Feature Requests](https://github.com/dev00amk/financial-readiness-gate-evidence-ledger/issues)
- **Discussions**: [Community Discussions](https://github.com/dev00amk/financial-readiness-gate-evidence-ledger/discussions)

---

**Built with ❤️ using modern TypeScript, React, and Node.js ecosystem**
