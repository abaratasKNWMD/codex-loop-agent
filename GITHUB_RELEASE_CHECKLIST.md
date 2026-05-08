# GitHub Release Checklist

Use this checklist before publishing Codex Loop Agent as a standalone repository.

## Recommended Folder

Publish this folder as the repository root:

```text
distribution/pilot-extension
```

Do not publish the whole lab workspace unless you intentionally want to include unrelated experiments and generated products.

## Pre-Upload

1. From the lab root, run:

   ```powershell
   npm run pilot:verify
   ```

2. Confirm the bundle exists:

   ```text
   distribution/pilot-extension
   ```

3. Confirm no runtime state is included:

   - no root `tasks.json`
   - no root `agent-state.json`
   - no `.codex-loop/`
   - no `node_modules/`
   - no `.env`
   - no `.vsix` unless intentionally attaching it as a release artifact

4. Confirm these files are present in the bundle:

   - `README.md`
   - `PILOT_QUICKSTART.md`
   - `AGENTS_IN_EXTENSION.md`
   - `package.json`
   - `src/extension.ts`
   - `examples/pilot-workspace/tasks.json`
   - `LICENSE`

## First User Flow

Users should be able to:

```powershell
npm install
npm run compile
```

Then open the folder in VS Code and press `F5`.

The Extension Development Host can then run:

```text
Codex Loop: Open Control Center
Codex Loop: Create tasks.json Template
Codex Loop: Start Agent
```

## Notes

- The extension defaults to `codexCli` transport.
- Users need Codex CLI available on their machine if they keep that default transport.
- The example workspace is intentionally synthetic and safe to publish.
