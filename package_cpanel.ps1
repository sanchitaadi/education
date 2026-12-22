$ErrorActionPreference = "Stop"

$RootDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$FrontendDir = Join-Path $RootDir "frontend"
$BackendDir = Join-Path $RootDir "backend"
$DistDir = Join-Path $RootDir "dist_cpanel"
$PublicHtmlDir = Join-Path $DistDir "public_html"
$DatabaseOutDir = Join-Path $DistDir "database"
$ZipPath = Join-Path $DistDir "vision-consultancy-v2-cpanel-deploy.zip"

Write-Host "==> 1/5 Typechecking Next.js frontend..." -ForegroundColor Cyan
Push-Location $FrontendDir
try {
    & npm run typecheck
    if ($LASTEXITCODE -ne 0) { throw "TypeScript typecheck failed." }

    Write-Host "==> 2/5 Building static Next.js production export (frontend/out)..." -ForegroundColor Cyan
    & npm run build
    if ($LASTEXITCODE -ne 0) { throw "Next.js build failed." }
} finally {
    Pop-Location
}

$OutDir = Join-Path $FrontendDir "out"
if (-not (Test-Path $OutDir)) {
    throw "Expected static export directory not found: $OutDir"
}

$RequiredRoutes = @(
    "index.html",
    "about\index.html",
    "courses\index.html",
    "colleges\index.html",
    "career-assessment\index.html",
    "cleanliness-hygiene\index.html",
    "blog\index.html",
    "contact\index.html",
    "admin\index.html",
    "designs\index.html",
    "designs\sandstone\index.html",
    "designs\heritage\index.html",
    "designs\kinetic\index.html",
    "sitemap.xml",
    "robots.txt",
    ".htaccess"
)
foreach ($rel in $RequiredRoutes) {
    $checkPath = Join-Path $OutDir $rel
    if (-not (Test-Path $checkPath)) {
        throw "Missing expected exported file: $rel"
    }
}

Write-Host "==> 3/5 Staging cPanel public_html + PHP API bundle..." -ForegroundColor Cyan
if (Test-Path $DistDir) {
    Remove-Item -Path $DistDir -Recurse -Force
}
New-Item -ItemType Directory -Path $PublicHtmlDir -Force | Out-Null
New-Item -ItemType Directory -Path $DatabaseOutDir -Force | Out-Null

# Copy Next.js static export (including .htaccess)
Copy-Item -Path (Join-Path $OutDir "*") -Destination $PublicHtmlDir -Recurse -Force
Copy-Item -Path (Join-Path $OutDir ".htaccess") -Destination (Join-Path $PublicHtmlDir ".htaccess") -Force

# Copy PHP REST API into public_html/api
$ApiTarget = Join-Path $PublicHtmlDir "api"
Copy-Item -Path (Join-Path $BackendDir "api") -Destination $ApiTarget -Recurse -Force
Copy-Item -Path (Join-Path $BackendDir "api\.htaccess") -Destination (Join-Path $ApiTarget ".htaccess") -Force

# Place database.sql inside api/database (protected by .htaccess) for 1-click installer AND standalone copy
$ApiDbTarget = Join-Path $ApiTarget "database"
New-Item -ItemType Directory -Path $ApiDbTarget -Force | Out-Null
Copy-Item -Path (Join-Path $BackendDir "database\database.sql") -Destination (Join-Path $ApiDbTarget "database.sql") -Force
Copy-Item -Path (Join-Path $BackendDir "database\database.sql") -Destination (Join-Path $DatabaseOutDir "database.sql") -Force

# Copy .env.example and 1-click installer
Copy-Item -Path (Join-Path $BackendDir ".env.example") -Destination (Join-Path $ApiTarget ".env.example") -Force
Copy-Item -Path (Join-Path $BackendDir "cpanel_setup.php") -Destination (Join-Path $PublicHtmlDir "cpanel_setup.php") -Force

$GuideSrc = Join-Path $RootDir "CPANEL_DEPLOYMENT_GUIDE.md"
if (Test-Path $GuideSrc) {
    Copy-Item -Path $GuideSrc -Destination (Join-Path $DistDir "CPANEL_DEPLOYMENT_GUIDE.md") -Force
}

Write-Host "==> 4/5 Creating Linux/cPanel-safe ZIP archive (POSIX forward slashes)..." -ForegroundColor Cyan
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem
if (Test-Path $ZipPath) { Remove-Item $ZipPath -Force }

$Archive = [System.IO.Compression.ZipFile]::Open($ZipPath, [System.IO.Compression.ZipArchiveMode]::Create)
try {
    $BaseLen = $PublicHtmlDir.TrimEnd('\', '/').Length + 1
    $Files = Get-ChildItem -Path $PublicHtmlDir -Recurse -File -Force
    foreach ($f in $Files) {
        $EntryName = $f.FullName.Substring($BaseLen).Replace('\', '/')
        [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
            $Archive,
            $f.FullName,
            $EntryName,
            [System.IO.Compression.CompressionLevel]::Optimal
        ) | Out-Null
    }
} finally {
    $Archive.Dispose()
}

$ZipSizeMB = [Math]::Round((Get-Item $ZipPath).Length / 1MB, 2)
Write-Host "==> 5/5 Done! Package ready:" -ForegroundColor Green
Write-Host "    ZIP: $ZipPath ($ZipSizeMB MB)" -ForegroundColor Yellow
Write-Host "    Staged folder: $PublicHtmlDir" -ForegroundColor Yellow
