import { screenshotLimit } from '../../data/support';

// Re-encode screenshots in the browser so the attachment doesn't carry original file metadata.
export async function prepareScreenshot(file: File) {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 10 * 1024 * 1024) {
    throw new Error('Chọn ảnh PNG, JPG hoặc WebP tối đa 10 MB.');
  }
  const image = await createImageBitmap(file);
  try {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Không thể xử lý ảnh.');
    let scale = Math.min(1, 1800 / Math.max(image.width, image.height));
    for (let i = 0; i < 5; i++) {
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      context.fillStyle = '#fff';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const jpeg = canvas.toDataURL('image/jpeg', 0.84);
      if (jpeg.startsWith('data:image/jpeg;base64,') && jpeg.length * 0.75 <= screenshotLimit) return jpeg;
      scale *= 0.75;
    }
    throw new Error('Ảnh quá lớn. Vui lòng chọn ảnh khác.');
  } finally {
    image.close();
  }
}
