# Builds tablero-visual.skill (a zip with the tablero-visual/ folder, without evals/)
# Usage, from anywhere:  .\scripts\empaquetar.ps1
param([string]$Base = (Split-Path -Parent $PSScriptRoot))
Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem
$src = Join-Path $Base 'tablero-visual'
$dest = Join-Path $Base 'tablero-visual.skill'
if (-not (Test-Path (Join-Path $src 'SKILL.md'))) { throw "SKILL.md not found in $src" }
if (Test-Path $dest) { Remove-Item $dest -Force }
$zip = [System.IO.Compression.ZipFile]::Open($dest, 'Create')
try {
  Get-ChildItem -Recurse -File $src | Where-Object { $_.FullName -notmatch '\\evals\\' } | ForEach-Object {
    # forward slashes so the package also opens on macOS and Linux
    $rel = 'tablero-visual/' + $_.FullName.Substring($src.Length + 1).Replace('\', '/')
    [void][System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $_.FullName, $rel, 'Optimal')
  }
} finally { $zip.Dispose() }
$z = [System.IO.Compression.ZipFile]::OpenRead($dest)
$z.Entries | ForEach-Object { '{0}  {1}' -f $_.FullName, $_.Length }
$z.Dispose()
'Package: {0} ({1:N0} bytes)' -f $dest, (Get-Item $dest).Length
