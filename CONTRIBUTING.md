# Contributing to Play Court PH

Thank you for your interest in contributing! This document provides guidelines for contributing.

## Getting Started

1. Fork the repository
2. Clone your fork locally
3. Create a new branch for your feature: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Commit your changes: `git commit -am 'Add some feature'`
6. Push to the branch: `git push origin feature/your-feature-name`
7. Submit a Pull Request

## Code Style Guidelines

### TypeScript
- Use strict mode
- Define types for all variables and function parameters
- Use interfaces for object shapes
- Avoid `any` type

### React
- Use functional components with hooks
- Use TypeScript for components
- Keep components small and focused
- Use meaningful component names

### Naming Conventions
- Files: `PascalCase.tsx` for components, `camelCase.ts` for utilities
- Variables/Functions: `camelCase`
- Constants: `UPPER_SNAKE_CASE`
- Components: `PascalCase`

## Commit Message Guidelines

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style changes
- `refactor`: Code refactoring
- `perf`: Performance improvement
- `test`: Test addition/modification
- `chore`: Build/tooling changes

### Example
```
feat(booking): add real-time calendar functionality

Implement WebSocket-based real-time calendar updates
for showing court availability across multiple users.

Closes #123
```

## Pull Request Process

1. Update documentation if needed
2. Add tests for new features
3. Ensure all tests pass
4. Update the README if needed
5. Link related issues
6. Request review from maintainers

## Reporting Issues

When reporting issues, please include:
- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Environment details (OS, browser, Node version)

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
