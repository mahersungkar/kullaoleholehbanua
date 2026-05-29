Add-Type -AssemblyName System.Drawing

function Resize-Image {
    param (
        [string]$SourcePath,
        [string]$TargetPath,
        [int]$Width,
        [int]$Height
    )
    
    try {
        $src = [System.Drawing.Image]::FromFile($SourcePath)
        $bmp = New-Object System.Drawing.Bitmap -ArgumentList $Width, $Height
        $g = [System.Drawing.Graphics]::FromImage($bmp)
        
        # Set top-tier interpolation & smoothing for ultra-sharp results
        $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
        
        # Draw the image
        $g.DrawImage($src, 0, 0, $Width, $Height)
        
        # Save as PNG
        $bmp.Save($TargetPath, [System.Drawing.Imaging.ImageFormat]::Png)
        
        # Dispose resources
        $g.Dispose()
        $bmp.Dispose()
        $src.Dispose()
        Write-Host "Successfully generated: $TargetPath ($Width x $Height)"
    }
    catch {
        Write-Error "Failed to resize image to $Width x $Height. Error: $_"
    }
}

$logoPath = "c:\Users\Dell\Downloads\kulla-web\public\kulla_logo.png"
$publicDir = "c:\Users\Dell\Downloads\kulla-web\public"

# Create a temporary scratch directory for individual small assets
$scratchDir = "c:\Users\Dell\Downloads\kulla-web\scratch"
if (!(Test-Path $scratchDir)) {
    New-Item -ItemType Directory -Force -Path $scratchDir
}

# Generate resolutions
Resize-Image -SourcePath $logoPath -TargetPath "$scratchDir\icon-16.png" -Width 16 -Height 16
Resize-Image -SourcePath $logoPath -TargetPath "$scratchDir\icon-32.png" -Width 32 -Height 32
Resize-Image -SourcePath $logoPath -TargetPath "$publicDir\icon-48.png" -Width 48 -Height 48
Resize-Image -SourcePath $logoPath -TargetPath "$publicDir\icon-96.png" -Width 96 -Height 96
Resize-Image -SourcePath $logoPath -TargetPath "$publicDir\apple-icon.png" -Width 180 -Height 180
Resize-Image -SourcePath $logoPath -TargetPath "$publicDir\icon-192.png" -Width 192 -Height 192
