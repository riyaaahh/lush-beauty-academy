import { readFileSync, writeFileSync, mkdirSync, createWriteStream } from 'node:fs';
import { join } from 'node:path';
import { pipeline } from 'node:stream/promises';

const ROOT = join(import.meta.dirname, '..');
const OUT_DIR = join(ROOT, 'public/assets/instagram');

async function dl(url, dest) {
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  mkdirSync(join(dest, '..'), { recursive: true });
  await pipeline(res.body, createWriteStream(dest));
}

const data = JSON.parse(readFileSync('/tmp/ig_profile.json', 'utf8'));
const user = data.data.user;
const edges = user.edge_owner_to_timeline_media.edges;

const manifest = {
  username: 'lushbeauty.academy',
  fullName: user.full_name,
  biography: user.biography,
  profilePic: null,
  fetchedAt: new Date().toISOString(),
  media: [],
};

mkdirSync(OUT_DIR, { recursive: true });

const profileUrl = user.profile_pic_url_hd || user.profile_pic_url;
await dl(profileUrl, join(OUT_DIR, 'profile.jpg'));
manifest.profilePic = '/assets/instagram/profile.jpg';
console.log('profile ok');

for (let i = 0; i < edges.length; i++) {
  const n = edges[i].node;
  const isVideo = n.is_video;
  const ext = isVideo ? 'mp4' : 'jpg';
  const fn = `post-${String(i + 1).padStart(2, '0')}.${ext}`;
  const url = isVideo ? n.video_url : n.display_url;
  try {
    await dl(url, join(OUT_DIR, fn));
    let thumb = `/assets/instagram/${fn}`;
    if (isVideo && n.thumbnail_src) {
      const tf = `post-${String(i + 1).padStart(2, '0')}-thumb.jpg`;
      await dl(n.thumbnail_src, join(OUT_DIR, tf));
      thumb = `/assets/instagram/${tf}`;
    }
    manifest.media.push({
      id: n.id,
      shortcode: n.shortcode,
      type: isVideo ? 'video' : 'image',
      src: `/assets/instagram/${fn}`,
      thumbnail: thumb,
      caption: n.edge_media_to_caption?.edges?.[0]?.node?.text || '',
      likes: n.edge_liked_by?.count || 0,
      instagramUrl: `https://www.instagram.com/p/${n.shortcode}/`,
    });
    console.log(`${fn} ok`);
  } catch (e) {
    console.log(`${fn} failed: ${e.message}`);
  }
}

writeFileSync(join(ROOT, 'src/data/instagram-manifest.json'), JSON.stringify(manifest, null, 2));
console.log(`Done: ${manifest.media.length} items`);
