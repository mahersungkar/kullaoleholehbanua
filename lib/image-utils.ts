import imageCompression from 'browser-image-compression';

/**
 * Kompresi gambar otomatis menjadi WebP di bawah 150KB
 */
export async function compressAndConvertToWebP(file: File): Promise<File> {
  const options = {
    maxSizeMB: 0.15, // Maksimal 150 KB
    maxWidthOrHeight: 1200, // Maksimal dimensi 1200px
    useWebWorker: true,
    fileType: 'image/webp' as string
  };

  try {
    console.log(`[ImageUtils] Ukuran asli: ${(file.size / 1024).toFixed(2)} KB`);
    
    const compressedBlob = await imageCompression(file, options);
    
    // Ganti ekstensi file menjadi .webp
    const newFileName = file.name.replace(/\.[^/.]+$/, "") + ".webp";
    
    const webpFile = new File([compressedBlob], newFileName, {
      type: 'image/webp',
      lastModified: Date.now(),
    });

    console.log(`[ImageUtils] Ukuran baru (WebP): ${(webpFile.size / 1024).toFixed(2)} KB`);
    return webpFile;
  } catch (error) {
    console.error("[ImageUtils] Gagal kompresi:", error);
    return file; // Kembalikan file asli jika gagal (safeguard)
  }
}
