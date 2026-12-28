# Project Quality Checklist

Use this checklist before presenting a project as complete.

## Functionality

- [ ] The main feature works with the documented sample input.
- [ ] Empty and malformed input is handled clearly.
- [ ] File errors are reported without exposing private data.
- [ ] The program exits with a useful status where appropriate.

## Code

- [ ] Names are descriptive and consistent.
- [ ] Functions have focused responsibilities.
- [ ] Public functions have useful docstrings.
- [ ] Type hints are added where they improve clarity.
- [ ] No credentials, tokens, or personal records are committed.

## Tests

- [ ] A normal successful case is covered.
- [ ] At least one invalid-input case is covered.
- [ ] Edge cases are covered where relevant.
- [ ] Tests use temporary files for file operations.
- [ ] Tests pass locally and in GitHub Actions.

## Documentation

- [ ] Purpose and scope are clear.
- [ ] Python version and run command are stated.
- [ ] Expected output or an example is included.
- [ ] Limitations are disclosed.
- [ ] The project is described as a learning exercise where applicable.

## Portfolio presentation

- [ ] The profile README links to the project.
- [ ] The project website description matches actual behavior.
- [ ] The tracker reflects the real status.
- [ ] No unverified claims of production readiness or professional experience are made.
