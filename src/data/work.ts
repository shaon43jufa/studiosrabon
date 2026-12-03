/**
 * The 12 public projects. No artist names, no song titles: each piece is named for what you see.
 * Media comes from research/make_site_media.py:
 *   public/media/loops/<slug>.mp4, public/media/cuts/<slug>.mp4, src/assets/work/<slug>(-1..3).jpg
 */
import type { ImageMetadata } from "astro";

export type Style = "Line" | "Illustrated" | "Paper 3D" | "Hybrid" | "Canvas";
export type Kind = "Animated music video" | "Line-art lyric video" | "Spotify Canvas";

export interface Project {
  slug: string;
  title: string;
  kind: Kind;
  style: Style;
  look: string;      // the look in a few words
  length: string;    // full piece
  vertical?: boolean;
  song: string;      // the song in one line
  idea: string;      // the idea
  role: string[];    // what the studio did
  credit?: string;   // honest note on who decided what
  extra?: string;    // what the client ordered next, etc.
  cut: boolean;      // has a case cut with the song's own audio
  alts: [string, string, string, string]; // poster, still 1..3
  feature?: boolean; // on the home page
}

export const projects: Project[] = [
  {
    slug: "paper-snow", title: "Paper Snow", kind: "Animated music video", style: "Paper 3D",
    look: "Paper-cut world, a camera that flies", length: "3:39", feature: true,
    song: "A winter love song about the small things two people meant to do together.",
    idea: "Every lyric became a paper object in one winter world: a cardinal on a branch, a bench for two, a photograph held in cold hands. The camera moves through the layers like it is walking the memory again.",
    role: ["Concept from the lyrics", "Art direction and illustration", "Paper-3D camera", "Animation and edit"],
    extra: "The client loved the first cut.", cut: true,
    alts: ["A man in a winter coat looks up into falling paper snow", "A red cardinal on a pine branch", "A couple sits close on a wooden bench", "A smiling woman in a cream sweater"],
  },
  {
    slug: "neon-drive", title: "Neon Drive", kind: "Line-art lyric video", style: "Line",
    look: "Neon line on black, cut to the beat", length: "2:11", feature: true,
    song: "A fast, cocky rap verse about fitting in and never wasting a beat.",
    idea: "A night drive drawn in coloured neon lines. Every line boils and swaps colour on the beat, so the drawing raps along with the verse.",
    role: ["Concept", "Line art and colour", "Beat-synced animation", "Edit"],
    extra: "Accepted on the first draft.", cut: true,
    alts: ["A neon line drawing of a man beside a car on a dark road", "Neon plants and a figure", "A figure leaning out of a car door, drawn in neon", "A neon staircase"],
  },
  {
    slug: "aurora-room", title: "Aurora Room", kind: "Animated music video", style: "Hybrid",
    look: "Illustration and motion graphics", length: "3:29", feature: true,
    song: "A plea to someone leaving: hold on, don't go.",
    idea: "It starts in a small room with rain on the window and a phone that won't ring. When the chorus opens up, the room gives way to an aurora over a fjord, and the song ends on a sunrise.",
    role: ["Built to the client's brief", "Illustration", "Motion graphics", "Animation and edit"],
    cut: true,
    alts: ["An aurora over a still fjord with red cabins", "A person on a bed with a phone, rain on the window", "Aurora over snowy mountains", "Sunrise over a misty fjord"],
  },
  {
    slug: "night-workshop", title: "Night Workshop", kind: "Animated music video", style: "Illustrated",
    look: "Watercolour, candle-lit", length: "3:21",
    song: "An alchemist's confession: stirring shadows at night, searching for something pure.",
    idea: "A painted workshop of pianos, guitars and smoke, with a castle outside the window. Each verse paints a new room of the alchemist's mind.",
    role: ["Illustration", "Animation", "Edit and timing"],
    credit: "The client wrote the story and the characters. We went through feedback rounds until every scene matched what he imagined.",
    cut: true,
    alts: ["A watercolour room with a piano and guitars", "A painted castle", "A woman wrapped in drifting smoke", "A smiling guitarist"],
  },
  {
    slug: "watercolour-morning", title: "Watercolour Morning", kind: "Animated music video", style: "Illustrated",
    look: "Watercolour, bright", length: "3:10", feature: true,
    song: "The rain has gone and the day is clear, from the first line to the last.",
    idea: "One watercolour painting for each part of the song, getting brighter as it goes: grey clouds, then kites, then a rainbow over a stone bridge.",
    role: ["Watercolour scenes for each section", "Animation", "Edit"],
    cut: true,
    alts: ["Two people under umbrellas walk beneath a watercolour rainbow", "A man looks up at breaking clouds", "Kites over the rooftops", "A fountain in a sunny park"],
  },
  {
    slug: "take-the-reins", title: "Take the Reins", kind: "Line-art lyric video", style: "Line",
    look: "Pencil line on a warm ground, 3D camera", length: "4:00", feature: true,
    song: "A push to stop waiting: this is your chance, take it.",
    idea: "Pencil drawings set in depth, so the camera can move between them: rain on a pond, a deer in the grass, a rider at full gallop on the line about taking the reins.",
    role: ["Line art for each lyric", "3D camera", "Animation and edit"],
    extra: "The client ordered a 9:16 version afterwards.", cut: true,
    alts: ["A pencil drawing of a woman riding a galloping horse", "Raindrops falling on a pond", "A girl with a deer and rabbits", "A woman with tea at a window"],
  },
  {
    slug: "end-of-the-sky", title: "End of the Sky", kind: "Line-art lyric video", style: "Line",
    look: "White line on black, one orange accent", length: "3:02", feature: true,
    song: "A rebel who isn't ready to say goodbye, told in gritty, literal verses.",
    idea: "White line drawings of an American backroad, drawing on and fading with each line. The only colour is the orange of her hair, so you always know where she is.",
    role: ["Treatment", "Line art for each lyric", "Animation and edit"],
    extra: "The client ordered a 9:16 version afterwards.", cut: true,
    alts: ["A white line drawing of a lone figure walking down an empty road", "A man reaching towards a woman at a crossing", "A couple on a sofa at a night window, her hair in orange", "A guitarist under a spotlight"],
  },
  {
    slug: "steady-rain", title: "Steady Rain", kind: "Animated music video", style: "Illustrated",
    look: "Fog, rain and moonlight", length: "2:57",
    song: "Walking through the prairie, remembering someone, as the rain keeps falling.",
    idea: "A grey, foggy world that slowly gets warmer: a house in the mist, rain on a lake, a moon, and then a cello that turns into the sky.",
    role: ["Illustration to the client's lyrics", "Animation", "Edit"],
    cut: true,
    alts: ["A lone figure before a lit house in the fog", "A walker between dark mountains", "A glowing blue cello in the night", "Cellos floating among pink clouds"],
  },
  {
    slug: "jump-shot", title: "Jump Shot", kind: "Animated music video", style: "Illustrated",
    look: "Flat colour, sports and romance", length: "1:53",
    song: "A love story told as a turnaround on the court.",
    idea: "Basketball as a love story: a gym, a jump shot under the arena lights, a walk by the river at sunset.",
    role: ["Illustration to the client's shot list", "Animation", "Edit"],
    credit: "The client directed the characters, art style, story and shots. I adjusted some artworks to fit the song better.",
    cut: true,
    alts: ["A player leaps for the hoop in a packed arena", "Two people by a piano with music notes", "Friends playing basketball in a bright gym", "A couple talking by a winding river"],
  },
  {
    slug: "taking-it-slow", title: "Taking It Slow", kind: "Line-art lyric video", style: "Line",
    look: "Black line on grey, family scenes", length: "3:43",
    song: "Parents carrying a child home, one slow step at a time.",
    idea: "Black line drawings for each line of the lyric: a girl with her hands clasped, paints and brushes, two parents carrying their child home.",
    role: ["Line art for each lyric", "Animation", "Edit"],
    cut: true,
    alts: ["A line drawing of two parents bending over their child", "Paints, brushes and an easel", "Two parents sitting apart, looking at each other", "A wreath of flowers"],
  },
  {
    slug: "a-glowing-star", title: "A Glowing Star", kind: "Animated music video", style: "Illustrated",
    look: "Soft night colours, a singer's dream", length: "4:22",
    song: "A bedtime song to someone who inspires her: you are a star.",
    idea: "One character across the night: on the balcony with a cup of tea, flying towards a star, sitting on the moon.",
    role: ["Character design (approved by the client)", "Illustration", "Animation and edit"],
    cut: true,
    alts: ["A woman in a violet dress reaches for a glowing star", "A woman sitting on a crescent moon", "A woman on a balcony under the moon", "A woman with wings in a white gown"],
  },
  {
    slug: "watercolour-bloom", title: "Watercolour Bloom", kind: "Spotify Canvas", style: "Canvas",
    look: "Watercolour splash, 8 s loop", length: "0:08", vertical: true,
    song: "A love song with a warm, hand-painted cover.",
    idea: "The cover art blooms out of wet watercolour and settles, then loops without a seam, made to play beside the song on Spotify. Shown here cropped, to keep the cover's title and name off this page.",
    role: ["Canvas loop from the cover art"],
    extra: "The client asked for a watercolour splash. This is the one that was sent.",
    cut: false,
    alts: ["A watercolour portrait of a laughing couple, the woman on the man's back", "Paint blooming on a pale ground", "The couple's faces appearing out of the paint", "The portrait almost complete"],
  },
];

export const styles: Style[] = ["Line", "Illustrated", "Paper 3D", "Hybrid", "Canvas"];

const images = import.meta.glob<{ default: ImageMetadata }>("../assets/work/*.jpg", { eager: true });
export function img(name: string): ImageMetadata {
  const m = images[`../assets/work/${name}.jpg`];
  if (!m) throw new Error(`missing image ${name}`);
  return m.default;
}
export const poster = (p: Project) => img(p.slug);
export const still = (p: Project, i: 1 | 2 | 3) => img(`${p.slug}-${i}`);
export const loop = (p: Project) => `/media/loops/${p.slug}.mp4`;
export const cutSrc = (p: Project) => `/media/cuts/${p.slug}.mp4`;
export const bySlug = (s: string) => projects.find((p) => p.slug === s)!;
