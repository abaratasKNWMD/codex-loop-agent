import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root = process.cwd();
const outputRoot = path.join(root, 'distribution', 'pilot-extension');

const includeEntries = [
  '.gitignore',
  '.vscodeignore',
  '.vscode/launch.json',
  '.vscode/tasks.json',
  'package.json',
  'package-lock.json',
  'tsconfig.json',
  'LICENSE',
  'SECURITY.md',
  'GITHUB_RELEASE_CHECKLIST.md',
  'README.md',
  'PILOT_QUICKSTART.md',
  'AGENTS_IN_EXTENSION.md',
  'AGENTIC_ORG_GRAPH.md',
  'AGENTIC_ORG_GRAPH.json',
  'AGENTIC_SYSTEM_AUDIT.md',
  'RUNTIME_FAILURE_AUDIT.md',
  'evidencias/README.md',
  'evidencias/PILOT_EXPERIENCE.md',
  'tasks.example.json',
  'src/extension.ts',
  'scripts/prepare-pilot-bundle.mjs',
  'scripts/zip-pilot-bundle.ps1',
  'examples/pilot-workspace/README.md',
  'examples/pilot-workspace/tasks.json',
  'examples/pilot-workspace/factory-prompt.md',
  'examples/pilot-workspace/agent-state.json',
  'examples/pilot-workspace/.vscode/settings.json',
  {
    source: 'synthetic/tasks.json',
    target: 'evidencias/raw/synthetic-tasks.json',
  },
  {
    source: 'synthetic/agent-state.json',
    target: 'evidencias/raw/synthetic-agent-state.json',
  },
  {
    source: 'synthetic/agent.log',
    target: 'evidencias/raw/synthetic-agent.log',
  },
  {
    source: 'synthetic/.codex-loop/factory/preflight-report.md',
    target: 'evidencias/raw/synthetic-preflight-report.md',
  },
  {
    source: 'synthetic/.codex-loop/factory/factory-scorecard.md',
    target: 'evidencias/raw/synthetic-factory-scorecard.md',
  },
  {
    source: 'synthetic/.codex-loop/factory/runtime-risk-report.md',
    target: 'evidencias/raw/synthetic-runtime-risk-report.md',
  },
  {
    source: 'synthetic/.codex-loop/factory/policy-safe-brief.md',
    target: 'evidencias/raw/synthetic-policy-safe-brief.md',
  },
  {
    source: 'synthetic/output/reports/status_report.json',
    target: 'evidencias/raw/synthetic-status-report.json',
  },
  {
    source: 'synthetic/output/reports/export_report.json',
    target: 'evidencias/raw/synthetic-export-report.json',
  },
  {
    source: 'synthetic/output/reports/export_public_only_report.json',
    target: 'evidencias/raw/synthetic-export-public-only-report.json',
  },
  {
    source: 'synthetic/output/reports/public_source_fetch_report.json',
    target: 'evidencias/raw/synthetic-public-source-fetch-report.json',
  },
  {
    source: 'synthetic/output/reports/wave_runner_report.json',
    target: 'evidencias/raw/synthetic-wave-runner-report.json',
  },
];

function ensureDir(target) {
  fs.mkdirSync(target, { recursive: true });
}

function resetDir(target) {
  fs.rmSync(target, { recursive: true, force: true });
  ensureDir(target);
}

function normalizeEntry(entry) {
  if (typeof entry === 'string') {
    return { source: entry, target: entry };
  }
  return entry;
}

function copyEntry(entry) {
  const normalized = normalizeEntry(entry);
  const source = path.join(root, normalized.source);
  const target = path.join(outputRoot, normalized.target);
  if (!fs.existsSync(source)) {
    throw new Error(`Missing bundle input: ${normalized.source}`);
  }

  ensureDir(path.dirname(target));
  fs.copyFileSync(source, target);
}

function sha256(filePath) {
  const hash = crypto.createHash('sha256');
  hash.update(fs.readFileSync(filePath));
  return hash.digest('hex');
}

resetDir(outputRoot);

for (const entry of includeEntries) {
  copyEntry(entry);
}

const manifest = {
  generatedAtUtc: new Date().toISOString(),
  bundleName: 'pilot-extension',
  rootReadme: 'README.md',
  quickstart: 'PILOT_QUICKSTART.md',
  extensionEntry: 'src/extension.ts',
  exampleWorkspace: 'examples/pilot-workspace',
  files: includeEntries.map((entry) => {
    const normalized = normalizeEntry(entry);
    const absolutePath = path.join(outputRoot, normalized.target);
    const stat = fs.statSync(absolutePath);
    return {
      path: normalized.target.replaceAll('\\', '/'),
      source: normalized.source.replaceAll('\\', '/'),
      sizeBytes: stat.size,
      sha256: sha256(absolutePath),
    };
  }),
};

fs.writeFileSync(
  path.join(outputRoot, 'pilot-bundle-manifest.json'),
  `${JSON.stringify(manifest, null, 2)}\n`,
  'utf8'
);

console.log(`Pilot bundle ready at ${outputRoot}`);
console.log(`Files copied: ${manifest.files.length}`);
