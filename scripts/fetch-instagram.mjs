#!/usr/bin/env node
/**
 * Fetches publicly available media from an Instagram profile
 * and stores it locally for the demo website.
 *
 * Usage: node scripts/fetch-instagram.mjs [username]
 * Default username: lushbeauty.academy
 */

import { mkdir, writeFile } from 'node:fs/promises';
import { createWriteStream, existsSync } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const USERNAME = process.argv[2] || 'lushbeauty.academy';
const OUT_DIR = join(ROOT, 'public', 'assets', 'instagram');
const MANIFEST_PATH = join(ROOT, 'src', 'data', 'instagram-manifest.json');

const HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'X-IG-App-ID': '936619743392459',
  'X-Requested-With': 'XMLHttpRequest',
};

async function fetchProfile(username) {
  const url = `https://www.instagram.com/api/v1/users/web_profile_info/?username=${username}`;
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) throw new Error(`Instagram API error: ${res.status}`);
  return res.json();
}

async function downloadFile(url, dest) {
  const res = await fetch(url, {
    headers: { 'User-Agent': HEADERS['User-Agent'] },
  });
  if (!res.ok) throw new Error(`Download failed (${res.status}): ${url}`);
  await mkdir(dirname(dest), { recursive: true });
  await pipeline(res.body, createWriteStream(dest));
}

async function main() {
  console.log(`Fetching Instagram profile: @${USERNAME}`);
  const data = await fetchProfile(USERNAME);
  const user = data?.data?.user;
  if (!user) throw new Error('User not found');

  await mkdir(OUT_DIR, { recursive: true });
  await mkdir(dirname(MANIFEST_PATH), { recursive: true });
  await mkdir(join(ROOT, 'src', 'data'), { recursive: true });

  const edges = user.edge_owner_to_timeline_media?.edges || [];
  const manifest = {
    username: USERNAME,
    fullName: user.full_name,
    biography: user.biography,
    profilePic: null,
    fetchedAt: new Date().toISOString(),
    media: [],
  };

  // Profile picture
  const profileUrl = user.profile_pic_url_hd || user.profile_pic_url;
  if (profileUrl) {
    const profileDest = join(OUT_DIR, 'profile.jpg');
    await downloadFile(profileUrl, profileDest);
    manifest.profilePic = '/assets/instagram/profile.jpg';
    console.log('  ✓ profile picture');
  }

  for (let i = 0; i < edges.length; i++) {
    const node = edges[i].node;
    const isVideo = node.is_video;
    const ext = isVideo ? 'mp4' : 'jpg';
    const filename = `post-${String(i + 1).padStart(2, '0')}.${ext}`;
    const thumbFilename = `post-${String(i + 1).padStart(2, '0')}-thumb.jpg`;
    const dest = join(OUT_DIR, filename);

    const mediaUrl = isVideo ? node.video_url : node.display_url;
    const thumbUrl = node.thumbnail_src || node.display_url;

    try {
      await downloadFile(mediaUrl, dest);
      let thumbPath = null;
      if (isVideo && thumbUrl) {
        const thumbDest = join(OUT_DIR, thumbFilename);
        await downloadFile(thumbUrl, thumbDest);
        thumbPath = `/assets/instagram/${thumbFilename}`;
      }

      manifest.media.push({
        id: node.id,
        shortcode: node.shortcode,
        type: isVideo ? 'video' : 'image',
        src: `/assets/instagram/${filename}`,
        thumbnail: thumbPath || `/assets/instagram/${filename}`,
        caption: node.edge_media_to_caption?.edges?.[0]?.node?.text || '',
        likes: node.edge_liked_by?.count || 0,
        instagramUrl: `https://www.instagram.com/p/${node.shortcode}/`,
      });
      console.log(`  ✓ ${filename} (${isVideo ? 'video' : 'image'})`);
    } catch (err) {
      console.warn(`  ✗ ${filename}: ${err.message}`);
    }
  }

  await writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
  console.log(`\nDone! ${manifest.media.length} items saved to public/assets/instagram/`);
  console.log(`Manifest: src/data/instagram-manifest.json`);
}

main().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
