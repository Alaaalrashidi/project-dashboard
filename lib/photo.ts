/** Shared by the browser, which makes the photo, and the server, which checks it. */
export const PHOTO_TYPE = "image/jpeg";
export const PHOTO_MAX_BYTES = 512 * 1024;
const PHOTO_PIXELS = 512;

/**
 * Cuts the middle square out of a picture and makes it small. Drawing it again
 * also leaves out hidden details, such as where the picture was taken.
 * Null when the file is not a picture this browser can open.
 */
export async function toSquarePhoto(file: File): Promise<Blob | null> {
  try {
    const picture = await createImageBitmap(file);
    const side = Math.min(picture.width, picture.height);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = PHOTO_PIXELS;
    const context = canvas.getContext("2d");
    if (!context) return null;
    context.fillStyle = "#fff"; // Behind see-through pictures.
    context.fillRect(0, 0, PHOTO_PIXELS, PHOTO_PIXELS);
    context.imageSmoothingQuality = "high";
    const left = (picture.width - side) / 2;
    const top = (picture.height - side) / 2;
    context.drawImage(picture, left, top, side, side, 0, 0, PHOTO_PIXELS, PHOTO_PIXELS);
    picture.close();
    return await new Promise((resolve) => canvas.toBlob(resolve, PHOTO_TYPE, 0.85));
  } catch {
    return null;
  }
}
