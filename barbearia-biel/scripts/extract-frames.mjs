// Extracts 15 evenly-spaced frames from source.mp4 for each section.
// Prerequisites: ffmpeg must be installed and on PATH.
//   Windows: winget install ffmpeg  |  macOS: brew install ffmpeg
// Usage: npm run extract-frames
//
// Input:  public/assets/videos/<section>/source.mp4
// Output: public/assets/frames/<section>/frame-01.jpg … frame-15.jpg

import { execSync, spawnSync } from 'child_process';
import { existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const ROOT = join(__dirname, '..');
const SECTIONS = ['hero', 'about'];
const TOTAL_FRAMES = 15;

// Check ffmpeg is available
const ffmpegCheck = spawnSync('ffmpeg', ['-version'], { encoding: 'utf8' });
if (ffmpegCheck.error) {
  console.error('ERROR: ffmpeg not found on PATH.');
  console.error('Install: https://ffmpeg.org/download.html');
  console.error('  Windows: winget install --id Gyan.FFmpeg');
  console.error('  macOS:   brew install ffmpeg');
  process.exit(1);
}

for (const section of SECTIONS) {
  const videoPath = join(ROOT, 'public', 'assets', 'videos', section, 'source.mp4');
  const framesDir = join(ROOT, 'public', 'assets', 'frames', section);

  if (!existsSync(videoPath)) {
    console.warn(`SKIP [${section}]: source.mp4 not found at ${videoPath}`);
    console.warn(`  → Place your video at that path and re-run.`);
    continue;
  }

  mkdirSync(framesDir, { recursive: true });

  // Get video duration via ffprobe
  const probe = spawnSync('ffprobe', [
    '-v', 'error',
    '-show_entries', 'format=duration',
    '-of', 'default=noprint_wrappers=1:nokey=1',
    videoPath,
  ], { encoding: 'utf8' });

  if (probe.status !== 0) {
    console.error(`ERROR: Could not probe ${videoPath}`);
    continue;
  }

  const duration = parseFloat(probe.stdout.trim());
  console.log(`[${section}] Duration: ${duration.toFixed(2)}s → extracting ${TOTAL_FRAMES} frames`);

  // Extract one frame at each interval
  for (let i = 0; i < TOTAL_FRAMES; i++) {
    const padded = String(i + 1).padStart(2, '0');
    // Distribute timestamps evenly: 0%, 1/14, 2/14 ... 100% of duration
    const timestamp = (i / (TOTAL_FRAMES - 1)) * duration;
    const outputPath = join(framesDir, `frame-${padded}.jpg`);

    const result = spawnSync('ffmpeg', [
      '-ss', timestamp.toFixed(4),
      '-i', videoPath,
      '-vframes', '1',
      '-q:v', '3',         // JPEG quality 1=best, 31=worst; 3 is high quality
      '-vf', 'scale=1920:-2',  // normalize to 1920px wide
      '-y',                // overwrite
      outputPath,
    ], { encoding: 'utf8' });

    if (result.status !== 0) {
      console.error(`  ERROR extracting frame ${padded}: ${result.stderr}`);
    } else {
      process.stdout.write(`  frame-${padded}.jpg ✓\r`);
    }
  }

  console.log(`\n[${section}] Done → ${framesDir}`);
}

console.log('\nAll done. Refresh the browser to see real frames.');
