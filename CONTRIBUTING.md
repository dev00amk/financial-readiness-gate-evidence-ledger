# Contributing to Financial Readiness Gate Evidence Ledger

We welcome contributions to this safety-first mutual disclosure system! This document outlines the development workflow, coding standards, and contribution requirements.

## Code of Conduct

This project adheres to a professional code of conduct focused on privacy, security, and legal compliance. By participating, you agree to:

- Maintain confidentiality of any sensitive information encountered
- Follow security-first development practices
- Respect the metadata-only architecture constraints
- Prioritize safety and compliance in all contributions

## Development Workflow

### Branch Strategy

We use a **main branch with pull request** workflow:

1. **Fork and Clone**: Fork the repository and clone your fork locally
2. **Create Feature Branch**: Create a branch from `main` for your feature
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Development**: Make your changes following our coding standards
4. **Pull Request**: Submit a PR to the `main` branch
5. **Code Review**: All PRs require review before merging
6. **Merge**: Squash and merge approved PRs

### Pull Request Requirements

#### Required Reviews
- **All PRs** require at least one approving review
- **Security-related changes** require review from CODEOWNERS
- **Architecture changes** require maintainer approval
- **Breaking changes** require extended review period

#### PR Acceptance Criteria
Before submitting a PR, ensure you've checked off relevant items from the [README Acceptance Criteria Checklist](README.md#acceptance-criteria-checklist):

- [ ] **Docker Compose Health**: Services start correctly with `docker-compose up`
- [ ] **Tests Pass**: All existing tests continue to pass
- [ ] **New Test Coverage**: New features include appropriate tests
- [ ] **Metadata-Only Compliance**: Changes maintain strict no-raw-document guarantee
- [ ] **RBAC Compliance**: Security model properly enforced
- [ ] **Safety Mode**: Information minimization features work correctly
- [ ] **Documentation**: Updates include relevant documentation changes

## Commit Standards

### Commit Message Format

We use **Conventional Commits** format for clear commit history:

```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

#### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring without feature changes
- `test`: Adding or updating tests
- `chore`: Build process or auxiliary tool changes
- `security`: Security-related changes
- `compliance`: Compliance or legal-related changes

#### Examples
```bash
feat(evidence): add cryptographic hash verification
fix(rbac): correct permission check for session access
docs: update security policy with new procedures
security(api): implement rate limiting middleware
test(e2e): add Playwright smoke tests for evidence flow
```

### Commit Message Requirements

- **Present tense**: "add feature" not "added feature"
- **Imperative mood**: "fix bug" not "fixes bug"
- **Lowercase**: Type and scope in lowercase
- **No period**: Don't end the description with a period
- **50 character limit**: Keep description concise
- **Body wrap**: Wrap body at 72 characters if present

## Testing Requirements

### Pre-PR Testing Policy

Before submitting any pull request:

1. **Run all tests locally**:
   ```bash
   pnpm test
   pnpm test:e2e
   pnpm lint
   ```

2. **Verify Docker setup**:
   ```bash
   docker-compose up --build
   # Verify all services are healthy
   ```

3. **Test metadata-only compliance**:
   - Verify no raw document storage
   - Confirm hash-based verification works
   - Test safety mode information minimization

### Test Coverage Standards

- **Unit Tests**: Minimum 80% coverage for new code
- **Integration Tests**: Critical paths must be covered
- **E2E Tests**: Core user flows must have Playwright tests
- **Security Tests**: RBAC and safety features must be tested

### Running Tests Locally

#### Prerequisites
```bash
# Install dependencies
pnpm install

# Set up environment
cp .env.example .env.local
# Configure test database and services
```

#### Test Commands
```bash
# Run all tests
pnpm test

# Run specific test suites
pnpm test:unit
pnpm test:integration
pnpm test:e2e

# Run tests in watch mode
pnpm test:watch

# Run linting
pnpm lint
pnpm lint:fix

# Type checking
pnpm type-check
```

#### Docker Development Setup
```bash
# Start development environment
docker-compose -f docker-compose.dev.yml up

# Run tests in containers
docker-compose exec api pnpm test
docker-compose exec web pnpm test:e2e
```

## Code Standards

### TypeScript Standards

- **Strict mode**: All TypeScript must compile with strict settings
- **Type safety**: Avoid `any` types - use proper typing
- **Interfaces**: Define clear interfaces for all data structures
- **Error handling**: Proper error types and handling

### Security Standards

- **Input validation**: All user inputs must be validated
- **Output sanitization**: All outputs must be sanitized
- **No secrets**: Never commit API keys, passwords, or secrets
- **RBAC compliance**: All endpoints must enforce proper access control
- **Metadata-only**: Never store raw document content

### Documentation Standards

- **JSDoc**: All public functions require JSDoc comments
- **README updates**: Update README for new features
- **API docs**: Update OpenAPI specs for API changes
- **ADRs**: Document significant architectural decisions

## Safety-First Development

### Metadata-Only Architecture

This is a **non-negotiable** architectural constraint:

- **Never store raw documents**: Only metadata and cryptographic hashes
- **Hash verification**: All evidence must use cryptographic verification
- **Compliance by design**: Architecture enforces privacy and legal compliance
- **Safety mode**: Information minimization must be default behavior

### Privacy by Design

- **Data minimization**: Collect and store minimum necessary data
- **Purpose limitation**: Use data only for stated purposes
- **Accuracy**: Ensure data accuracy and provide correction mechanisms
- **Storage limitation**: Implement data retention and deletion policies
- **Transparency**: Provide clear information about data processing

### Legal and Compliance Considerations

- **Privilege protection**: Maintain attorney-client privilege
- **Jurisdiction compliance**: Support multiple legal frameworks
- **Audit requirements**: Maintain comprehensive audit trails
- **Export controls**: Ensure secure data export for legal proceedings

## Development Environment

### Required Tools

- **Node.js**: Version specified in `.nvmrc`
- **pnpm**: Package manager (use exact version from `package.json`)
- **Docker**: For containerized development
- **Git**: Version control

### Recommended Tools

- **VS Code**: With recommended extensions
- **TypeScript**: Language server
- **Playwright**: For E2E testing
- **Prettier**: Code formatting
- **ESLint**: Code linting

### Environment Setup

```bash
# Install Node.js (use version from .nvmrc)
nvm install
nvm use

# Install pnpm globally
npm install -g pnpm

# Install project dependencies
pnpm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your configuration

# Start development environment
pnpm dev
```

## Release Process

### Versioning

We follow [Semantic Versioning](https://semver.org/):
- **MAJOR**: Breaking changes to API or architecture
- **MINOR**: New features, backward compatible
- **PATCH**: Bug fixes, backward compatible

### Release Checklist

Before any release:

- [ ] All acceptance criteria verified
- [ ] Security audit completed
- [ ] Performance testing passed
- [ ] Documentation updated
- [ ] CHANGELOG updated
- [ ] Version bumped appropriately
- [ ] Docker images built and tested
- [ ] Deployment tested in staging environment

## Getting Help

### Documentation

- **README.md**: Project overview and setup
- **SECURITY.md**: Security policies and reporting
- **docs/**: Additional documentation
- **API Documentation**: OpenAPI specifications

### Communication

- **Issues**: Use GitHub issues for bug reports and feature requests
- **Discussions**: Use GitHub discussions for questions
- **Security**: Use private security reporting for vulnerabilities
- **Email**: Contact maintainers directly for sensitive matters

### Common Issues

#### Docker Issues
```bash
# Clean up Docker environment
docker-compose down -v
docker system prune -f
docker-compose up --build
```

#### Test Issues
```bash
# Clear test caches
pnpm test:clear
rm -rf node_modules/.cache
pnpm install
```

#### TypeScript Issues
```bash
# Regenerate type definitions
pnpm type-check --watch
pnpm build
```

## Recognition

We appreciate all contributions to this safety-first mutual disclosure system. Contributors will be:

- Acknowledged in release notes
- Added to contributors list
- Invited to maintainer discussions for significant contributions
- Recognized in project documentation

## License

By contributing to this project, you agree that your contributions will be licensed under the same MIT license that covers the project.

See [LICENSE](LICENSE) for more details.

---

**Remember**: This is a safety-first mutual disclosure system. Every contribution should enhance privacy, security, and legal compliance while maintaining the strict metadata-only architecture.
