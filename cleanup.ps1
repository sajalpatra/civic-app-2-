# Civic App File Cleanup Script
# Run this in PowerShell from civic_app directory

Write-Host "🧹 Starting Civic App Cleanup..." -ForegroundColor Cyan

# Create docs directories
Write-Host "`n📁 Creating documentation folders..." -ForegroundColor Yellow
New-Item -ItemType Directory -Force -Path "docs" | Out-Null
New-Item -ItemType Directory -Force -Path "docs/database" | Out-Null
New-Item -ItemType Directory -Force -Path "docs/guides" | Out-Null

# Move SQL files to docs/database
Write-Host "`n📦 Moving SQL migration files..." -ForegroundColor Yellow
$sqlFiles = @(
    "ADD_PROFILE_IMAGE_COLUMN.sql",
    "DISABLE_RLS_TEMP.sql",
    "FIX_MISSING_RESOLVED_AT_COLUMN.sql",
    "FIX_NEARBY_REPORTS_NO_RESOLVED_AT.sql",
    "FIX_NEARBY_REPORTS_SIMPLE.sql",
    "FIX_NEARBY_REPORTS_UUID_MISMATCH.sql",
    "FIX_NULL_USER_ID.sql",
    "FIX_SQL_SYNTAX_ERROR.sql",
    "FIX_USER_ID_TYPE.sql",
    "FIX_USER_RLS_POLICY.sql",
    "RECREATE_REPORTS_TABLE.sql",
    "SAFE_FIX_USER_ID.sql",
    "SUPABASE_SETUP.sql"
)

foreach ($file in $sqlFiles) {
    if (Test-Path $file) {
        Move-Item -Path $file -Destination "docs/database/$file" -Force
        Write-Host "  ✓ Moved $file" -ForegroundColor Green
    }
}

# Move documentation files to docs/guides (keep README.md and GROQ_MIGRATION.md)
Write-Host "`n📄 Moving documentation files..." -ForegroundColor Yellow
$docFiles = @(
    "APP_SCAN_REPORT.md",
    "AUTHENTICATION_TEST.md",
    "CLEANUP_GUIDE.md",
    "CLERK_SETUP.md",
    "DATABASE_STATUS.md",
    "DEBUG_TRACKING_ISSUE.md",
    "FACEBOOK_CONFIG_GUIDE.md",
    "FACEBOOK_OAUTH_FIX.md",
    "FACEBOOK_REMOVAL_COMPLETE.md",
    "FACEBOOK_SCOPE_FIX.md",
    "MOBILE_WARNINGS_GUIDE.md",
    "NAVIGATION_FIX.md",
    "OAUTH_SETUP.md",
    "REPORTS_DISPLAY_GUIDE.md",
    "REPORTS_SETUP_GUIDE.md",
    "SCROLLABLE_PAGES_SUMMARY.md",
    "SIMPLE_FACEBOOK_SETUP.md",
    "SIMPLE_OAUTH_GUIDE.md",
    "SUPABASE_AUTH_SETUP.md",
    "SUPABASE_SETUP.md",
    "UI_OPTIMIZATION_GUIDE.md",
    "WARNINGS_FIXED.md"
)

foreach ($file in $docFiles) {
    if (Test-Path $file) {
        Move-Item -Path $file -Destination "docs/guides/$file" -Force
        Write-Host "  ✓ Moved $file" -ForegroundColor Green
    }
}

Write-Host "`n✅ Cleanup Complete!" -ForegroundColor Green
Write-Host "`nKeeping in root:" -ForegroundColor Cyan
Write-Host "  - README.md"
Write-Host "  - GROQ_MIGRATION.md"
Write-Host "  - DEPLOYMENT_CHECKLIST.md"

Write-Host "`nMoved to docs/:" -ForegroundColor Cyan
Write-Host "  - database/ (13 SQL files)"
Write-Host "  - guides/ (23 markdown files)"

Write-Host "`n🚀 Ready for deployment!" -ForegroundColor Green
