# Contributing

Thanks for exploring this demo repo.

## Bug hunt workflow

This project intentionally contains bugs for learning and code review practice.

1. Play the game locally and note anything that feels wrong.
2. Run tests: `cd backend && pytest`
3. Run CodeRabbit: `coderabbit review --agent`
4. Open a PR with fixes — one bug per commit is ideal.

## Development setup

See [README.md](./README.md) for backend and frontend setup.

## Pull request guidelines

- Describe which bug(s) you fixed and how you verified the fix.
- Keep changes focused — avoid drive-by refactors.
- Ensure CI passes (`backend` tests + `frontend` build).
