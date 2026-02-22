import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.avif', '.bmp', '.svg'];
const VIDEO_EXTENSIONS = ['.mp4', '.webm', '.ogg', '.mov', '.avi', '.mkv'];

export async function GET() {
  const galleryDir = path.join(process.cwd(), 'public', 'gallery');

  try {
    if (!fs.existsSync(galleryDir)) {
      return NextResponse.json([]);
    }

    const files = fs.readdirSync(galleryDir);

    const items = files
      .filter((file) => {
        const ext = path.extname(file).toLowerCase();
        return IMAGE_EXTENSIONS.includes(ext) || VIDEO_EXTENSIONS.includes(ext);
      })
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((file) => {
        const ext = path.extname(file).toLowerCase();
        const name = path.basename(file, path.extname(file));
        const isVideo = VIDEO_EXTENSIONS.includes(ext);

        return {
          src: `/gallery/${file}`,
          alt: name.replace(/[-_]/g, ' '),
          type: isVideo ? 'video' : 'photo',
        };
      });

    return NextResponse.json(items);
  } catch {
    return NextResponse.json([]);
  }
}
