# Security Policy

Codex Loop Agent is a local VS Code extension that can run autonomous tasks against a workspace. Treat it like a developer automation tool with file-write capability.

## Supported Use

- Run it only in workspaces you control.
- Review generated changes before committing.
- Keep API keys, tokens and credentials out of `tasks.json`, prompts and logs.
- Prefer environment variables or local configuration files that are ignored by git.

## Reporting Issues

Open a GitHub issue with:

- affected version or commit
- steps to reproduce
- expected behavior
- actual behavior

Do not paste live secrets into issues.
