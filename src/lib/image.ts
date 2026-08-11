const MAX_DIMENSION = 1600;
const TARGET_BYTES = 700_000;

function drawToCanvas(image: HTMLImageElement): HTMLCanvasElement {
  const scale = Math.min(1, MAX_DIMENSION / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not supported in this browser");
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas;
}

function canvasToCompressedDataUrl(canvas: HTMLCanvasElement): string {
  let quality = 0.82;
  let dataUrl = canvas.toDataURL("image/jpeg", quality);

  while (dataUrl.length > TARGET_BYTES && quality > 0.35) {
    quality -= 0.1;
    dataUrl = canvas.toDataURL("image/jpeg", quality);
  }

  return dataUrl;
}

/** Resizes + compresses an in-browser image file into a JPEG data URL small enough for a Firestore field. */
export function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read the selected file"));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("Could not load the selected image"));
      image.onload = () => {
        try {
          resolve(canvasToCompressedDataUrl(drawToCanvas(image)));
        } catch (error) {
          reject(error);
        }
      };
      image.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

/** Fetches a remote image (must allow CORS) and compresses it the same way as an uploaded file. Used only by the one-off demo-data seed tool. */
export function compressImageFromUrl(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onerror = () => reject(new Error(`Could not load image from ${url}`));
    image.onload = () => {
      try {
        resolve(canvasToCompressedDataUrl(drawToCanvas(image)));
      } catch (error) {
        reject(error);
      }
    };
    image.src = url;
  });
}
