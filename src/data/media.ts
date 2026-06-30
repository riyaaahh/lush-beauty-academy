import manifest from './instagram-manifest.json';

export type InstagramMedia = {
  id: string;
  shortcode: string;
  type: 'image' | 'video';
  src: string;
  thumbnail: string;
  caption: string;
  likes: number;
  instagramUrl: string;
};

export const instagramMedia = manifest.media as InstagramMedia[];
export const instagramProfile = {
  username: manifest.username,
  fullName: manifest.fullName,
  biography: manifest.biography,
  profilePic: manifest.profilePic,
};

export const images = instagramMedia.filter((m) => m.type === 'image');
export const videos = instagramMedia.filter((m) => m.type === 'video');

export const heroMedia =
  videos[0]?.src || images[0]?.src || '/assets/instagram/post-01.jpg';

export const heroPoster =
  videos[0]?.thumbnail || images[0]?.src || '/assets/instagram/post-01.jpg';
