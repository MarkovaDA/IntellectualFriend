$ErrorActionPreference = 'Stop'
$dir = Join-Path $PSScriptRoot '..\client\public\avatars' | Resolve-Path
$names = @('avaturn', 'avatarsdk', 'vroid', 'mpfb')

foreach ($name in $names) {
  $url = "https://raw.githubusercontent.com/met4citizen/TalkingHead/main/avatars/$name.glb"
  $out = Join-Path $dir "$name.glb"
  Write-Host "Downloading $name.glb..."
  curl.exe -L --fail -o $out $url
  Write-Host "  OK $([math]::Round((Get-Item $out).Length / 1MB, 1)) MB"
}

Write-Host 'Done.'
Get-ChildItem $dir | Select-Object Name, @{ Name = 'MB'; Expression = { [math]::Round($_.Length / 1MB, 1) } }
