$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$screenDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$groups = @(
    @{ Name = 'contact-01-global'; Title = 'Global pages'; Files = @('01-dashboard.png','02-workflow.png','03-outputs.png','04-accounts.png','05-logs.png') },
    @{ Name = 'contact-02-tiktok'; Title = 'TikTok mode'; Files = @('06-tiktok-overview.png','07-tiktok-showcase.png','08-tiktok-video.png','09-tiktok-remix.png','10-tiktok-web-post.png','11-tiktok-mobile-post.png') },
    @{ Name = 'contact-03-shopee'; Title = 'Shopee mode'; Files = @('12-shopee-overview.png','13-shopee-import.png','14-shopee-discovery.png','15-shopee-video.png','16-shopee-remix.png','17-shopee-mobile-post.png') },
    @{ Name = 'contact-04-story'; Title = 'Create Story mode'; Files = @('18-story-projects.png','19-story-brief.png','20-story-characters.png','21-story-script.png','22-story-storyboard.png','23-story-generate.png','24-story-assemble.png') },
    @{ Name = 'contact-05-adb'; Title = 'ADB Manager mode'; Files = @('25-adb-overview.png','26-adb-devices.png','27-adb-channels.png','28-adb-library.png','29-adb-mobile-queue.png') },
    @{ Name = 'contact-06-settings-a'; Title = 'Settings pages 1/2'; Files = @('30-settings-general.png','31-settings-workers.png','32-settings-ai.png','33-settings-prompts.png','34-settings-extensions.png','35-settings-tiktok.png') },
    @{ Name = 'contact-07-settings-b'; Title = 'Settings pages 2/2'; Files = @('36-settings-shopee.png','37-settings-adb.png','38-settings-storage.png','39-settings-notifications.png','40-settings-license.png') }
)

$columns = 3
$thumbWidth = 384
$thumbHeight = 216
$labelHeight = 28
$gap = 14
$outer = 18
$headerHeight = 48
$background = [System.Drawing.Color]::FromArgb(7, 18, 32)
$card = [System.Drawing.Color]::FromArgb(13, 32, 51)
$text = [System.Drawing.Color]::FromArgb(236, 242, 248)
$muted = [System.Drawing.Color]::FromArgb(160, 176, 193)
$titleFont = New-Object System.Drawing.Font('Segoe UI', 18, [System.Drawing.FontStyle]::Bold)
$labelFont = New-Object System.Drawing.Font('Segoe UI', 10, [System.Drawing.FontStyle]::Regular)

foreach ($group in $groups) {
    $rows = [Math]::Ceiling($group.Files.Count / $columns)
    $sheetWidth = ($outer * 2) + ($columns * $thumbWidth) + (($columns - 1) * $gap)
    $sheetHeight = ($outer * 2) + $headerHeight + ($rows * ($thumbHeight + $labelHeight)) + (($rows - 1) * $gap)
    $bitmap = New-Object System.Drawing.Bitmap($sheetWidth, $sheetHeight)
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    $graphics.Clear($background)
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit
    $graphics.DrawString($group.Title, $titleFont, (New-Object System.Drawing.SolidBrush($text)), $outer, 12)

    for ($index = 0; $index -lt $group.Files.Count; $index++) {
        $column = $index % $columns
        $row = [Math]::Floor($index / $columns)
        $x = $outer + ($column * ($thumbWidth + $gap))
        $y = $outer + $headerHeight + ($row * ($thumbHeight + $labelHeight + $gap))
        $graphics.FillRectangle((New-Object System.Drawing.SolidBrush($card)), $x, $y, $thumbWidth, ($thumbHeight + $labelHeight))
        $sourcePath = Join-Path $screenDir $group.Files[$index]
        $source = [System.Drawing.Image]::FromFile($sourcePath)
        try {
            $graphics.DrawImage($source, (New-Object System.Drawing.Rectangle($x, $y, $thumbWidth, $thumbHeight)))
        }
        finally {
            $source.Dispose()
        }
        $graphics.DrawString($group.Files[$index], $labelFont, (New-Object System.Drawing.SolidBrush($muted)), ($x + 8), ($y + $thumbHeight + 5))
    }

    $outputPath = Join-Path $screenDir ($group.Name + '.png')
    $bitmap.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $graphics.Dispose()
    $bitmap.Dispose()
}

$titleFont.Dispose()
$labelFont.Dispose()
Write-Output ("Created {0} contact sheets in {1}" -f $groups.Count, $screenDir)
