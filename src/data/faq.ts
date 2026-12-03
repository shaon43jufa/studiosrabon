/**
 * Fallback answers, used when the API has no entries for a group (or is not running at build time).
 * The admin's FAQ section (api: content/faq) replaces these as soon as it has entries.
 */
import type { Faq } from "../lib/api";

export const fallbackFaq: Faq[] = [
  { group: "music_videos", question: "What do I need to send?", answer: "Your song (WAV or MP3), the lyrics, and a short brief: what the song is about, what someone should feel at the end, and what the video must not be. A few reference images or videos help a lot." },
  { group: "music_videos", question: "Will I see the idea before you animate?", answer: "Yes. You approve a style frame first, and for animated music videos an animatic too, so you know what you are getting before the full animation starts." },
  { group: "music_videos", question: "Can the video match my cover art?", answer: "Yes. Send your cover and I'll build the palette and the look from it, so the video and the release feel like one piece." },
  { group: "music_videos", question: "What counts as a revision?", answer: "Changes inside the approved style: timing, text, colours, or swapping a scene. A completely new style after approval is a new project." },
  { group: "music_videos", question: "My song has explicit lyrics. Is that OK?", answer: "Yes. Tell me whether to show the words as written, censor them, or leave those lines out." },
  { group: "music_videos", question: "Can I get a vertical version for Reels and TikTok?", answer: "Yes. A 9:16 reel comes with the bigger packages, or as an extra on any video." },
  { group: "music_videos", question: "Who owns the video?", answer: "You do, for any use: YouTube, Spotify, social media and ads. Your music stays yours." },
  { group: "music_videos", question: "I'm releasing more songs. Can they match?", answer: "Yes. I keep your style kit (palette, characters, fonts), so the next video matches and is faster to make." },
  { group: "general", question: "Where are you, and when do you reply?", answer: "I work from Dhaka, Bangladesh (GMT+6) with artists everywhere. I reply to every brief within 24 hours." },
  { group: "general", question: "How do I pay?", answer: "After we agree on the idea and the price, I send an invoice with the payment options." },
  { group: "general", question: "How long does it take?", answer: "A lyric-video teaser takes about 4 days. A full animated music video takes 10 to 21 days, depending on the package. If your release date is close, say so in the brief." },
];

export const groupNames: Record<string, string> = {
  general: "General", music_videos: "Music videos", store: "Store", gallery: "Gallery", privacy: "Privacy", terms: "Terms",
};
