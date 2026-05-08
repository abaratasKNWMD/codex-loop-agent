$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$bundleDir = Join-Path $root 'distribution\pilot-extension'
$zipPath = Join-Path $root 'distribution\pilot-extension.zip'

if (-not (Test-Path $bundleDir)) {
  throw "Bundle not found at $bundleDir. Run 'npm run pilot:bundle' first."
}

if (Test-Path $zipPath) {
  Remove-Item $zipPath -Force
}

Compress-Archive -Path (Join-Path $bundleDir '*') -DestinationPath $zipPath -Force
Write-Host "Pilot zip ready at $zipPath"
