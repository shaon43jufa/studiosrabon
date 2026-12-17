/**
 * The 13 public projects. No artist names, no song titles: each piece is named for what you see.
 * Media comes from research/make_site_media.py:
 *   public/media/loops/<slug>.mp4, public/media/cuts/<slug>.mp4, src/assets/work/<slug>(-1..3).jpg
 */
import type { ImageMetadata } from "astro";

export type Style = "Line" | "Illustrated" | "Paper 3D" | "Hybrid" | "Canvas";
export type Kind = "Animated music video" | "Line-art lyric video" | "Spotify Canvas";

export interface Project {
  slug: string;
  loop?: string;     // hover loop / case clip when it is not public/media/loops/<slug>.mp4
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
    slug: "aurora-room", title: "Quiet Corner", kind: "Line-art lyric video", style: "Line",
    look: "Neon line on black, cut to the lyric", length: "3:10", feature: true,
    song: "A song about saying yes when it isn't okay.",
    idea: "Neon line drawings on black, cut to the song's own audio: 'sweet and silken', 'and it ain't right', 'quiet in the corner, oh so softly', 'saying yes and all right'.",
    role: ["Line art from the lyric", "Edit"],
    cut: true,
    alts: ["A figure stands in a corner, with 'Quiet in the corner' on screen","Overlapping line faces, with 'sweet and silken' fading in", "Overlapping line faces, with 'and it ain't right' on screen", "A girl sits against a wall while a group talks, 'saying yes' fading in"],
  },
  {
    slug: "night-workshop", title: "Night Workshop", kind: "Animated music video", style: "Illustrated",
    look: "Watercolour, candle-lit", length: "3:21",
    song: "An alchemist's confession: stirring shadows at night, searching for something pure.",
    idea: "A painted workshop of pianos, guitars and smoke, with a castle outside the window. Each verse paints a new room of the alchemist's mind.",
    role: ["Illustration", "Animation", "Edit and timing"],
    credit: "The client wrote the story and the characters. We went through feedback rounds until every scene matched what he imagined.",
    cut: true,
    alts: ["A man with long hair plays a piano in a stone room, with a lyric on screen", "A guitarist at a piano in a stone room, with a lyric on screen", "A sunlit watercolour room with a grand piano and two guitars", "A spoon lifts coloured powder from a glass bowl, with lyrics on screen"],
  },
  {
    slug: "watercolour-morning", title: "Watercolour Morning", kind: "Animated music video", style: "Illustrated",
    look: "Watercolour, bright", length: "3:10", feature: true,
    song: "The rain has gone and the day is clear, from the first line to the last.",
    idea: "One watercolour painting for each part of the song, getting brighter as it goes: grey clouds, then kites, then a rainbow over a stone bridge.",
    role: ["Watercolour scenes for each section", "Animation", "Edit"],
    cut: true,
    alts: ["Two people under umbrellas walk beneath a watercolour rainbow", "A blue sky with a golden sun above city towers, with a lyric on screen", "Dogs run after a frisbee in a park under dandelions, with a lyric on screen", "A fountain in a sunny park with children, with lyrics on screen"],
  },
  {
    slug: "take-the-reins", title: "Take the Reins", kind: "Line-art lyric video", style: "Line",
    look: "Pencil line on a warm ground, 3D camera", length: "4:00", feature: true,
    song: "A push to stop waiting: this is your chance, take it.",
    idea: "Pencil drawings set in depth, so the camera can move between them: rain on a pond, a deer in the grass, a rider at full gallop on the line about taking the reins.",
    role: ["Line art for each lyric", "3D camera", "Animation and edit"],
    extra: "The client ordered a 9:16 version afterwards.", cut: true,
    alts: ["A pencil drawing of a woman riding a galloping horse", "Rain falling on a pond with reeds, with lyrics on screen", "Two women with coffee on a sofa, with lyrics on screen", "A woman riding a horse, with lyrics on screen"],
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
    slug: "jump-shot", title: "Blue Hour", kind: "Animated music video", style: "Illustrated",
    look: "Night blues, lakes and a city", length: "3:01",
    song: "A Hindi love song about wanting the old days back.",
    idea: "Night scenes in blue and violet: a couple on a lake shore under the moon, a man writing by a neon window, a dance above the city. Each part of the song moves to another place in the same love story.",
    role: ["Illustrated scenes for each section", "Animation", "Edit"],
    cut: true,
    alts: ["Two people dance high above a city at night", "A couple on a lake shore under the moon", "A man writing by a neon window", "A couple embrace above the city lights"],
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
    slug: "watercolour-bloom", loop: "/media/loops/canvas-sp1.mp4", title: "Watercolour Bloom", kind: "Spotify Canvas", style: "Canvas",
    look: "Watercolour, 8 s loop", length: "0:08", vertical: true,
    song: "A painted tree in the snow, with the first blue flowers coming up at its roots.",
    idea: "A vertical loop for Spotify, cut to 8 seconds so it repeats without a seam. The light moves through the trunk and the flowers stay in place.",
    role: ["Canvas loop", "Edit"],
    cut: false,
    alts: ["A painted tree in snow, blue flowers at its roots", "Light falling through the trunk", "Roots over the wet ground", "The trunk and flowers in shade"],
  },
  {
    slug: "late-messages", loop: "/media/loops/hybrid-dari.mp4", title: "Late Messages", kind: "Animated music video", style: "Hybrid",
    look: "Phone chat, then a night city under the aurora", length: "3:29",
    song: "A song told in messages: the words arrive one line at a time, and then the night opens up.",
    idea: "The phone chat builds the lyrics in the bedroom glow. When the chorus comes, the chat gives way to the aurora over the city, with the lyric on screen.",
    role: ["Hybrid illustration and motion graphics", "Edit"],
    cut: false,
    alts: ["A phone chat fills the screen, the bedroom glow behind it", "Lyric messages stacked in the chat", "Chat bubbles climbing the screen above the input bar", "The night city under the aurora, with a lyric on screen"],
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
export const loop = (p: Project) => p.loop ?? `/media/loops/${p.slug}.mp4`;
export const cutSrc = (p: Project) => `/media/cuts/${p.slug}.mp4`;
export const bySlug = (s: string) => projects.find((p) => p.slug === s)!;
