export type TileCategory = 'all' | 'watch' | 'social' | 'vibe';

export type TileKind =
  | 'youtube'
  | 'instagram'
  | 'discord'
  | 'vinyl'
  | 'polaroid'
  | 'note'
  | 'x'
  | 'github'
  | 'pinterest'
  | 'email'
  | 'coffee'
  | 'journal'
  | 'monologue';

export interface DeskEntry {
  id: string;
  index: string;
  label: string;
  meta?: string;
  audioUrl: string;
  paragraphs: string[];
}

export interface BentoTile {
  id: string;
  kind: TileKind;
  title: string;
  handle?: string;
  subtitle: string;
  url?: string;
  copyValue?: string;
  copyLabel?: string;
  categories: Exclude<TileCategory, 'all'>[];
  desktopSpan: string;
  mobileSpan: string;
  image?: string;
  secondaryImage?: string;
  caption?: string;
  details?: string[];
  entries?: DeskEntry[];
  accent?: string;
  audioUrl?: string;
  objectPosition?: 'center' | 'top';
}

export interface ProfileConfig {
  wordmark: string;
  name: string;
  handle: string;
  location: string;
  bio: string;
  disciplines: string[];
  avatarUrl: string;
  avatarHoverUrl: string;
  avatarAlt: string;
  contactEmail: string;
  gmailComposeUrl: string;
  youtubeUrl: string;
  discordUrl: string;
  instagramUrl: string;
  footerNote: string;
}

import velvetBackdrop from '../assets/images/withered_velvet_backdrop_1798470282691.jpg';

const asset = (p: string) => `${import.meta.env?.BASE_URL ?? '/'}${p.replace(/^\//, '')}`;

export const PROFILE: ProfileConfig = {
  wordmark: 'withered.',
  name: 'Anshu',
  handle: '@withered_panel',
  location: 'Story Archive',
  bio: '“Every panel hides a script. Every script hides a truth. Dissect manga, manhua & web novels—only the reader who sees to the end survives.”',
  disciplines: ['Web Novels', 'Manhua & Manga', 'Storytelling'],
  avatarUrl: asset('/assets/aistudio/pfp_ff0dfa8d.webp'),
  avatarHoverUrl: asset('/assets/aistudio/orv-omniscient-reader_s-viewpoint_3262b1a6.webp'),
  avatarAlt: 'Moody studio portrait of Anshu resting his hand near his eye',
  contactEmail: 'official.arcinbox@gmail.com',
  gmailComposeUrl: 'https://mail.google.com/mail/?view=cm&fs=1&to=official.arcinbox@gmail.com',
  youtubeUrl: 'https://youtube.com/@witheredpanel?si=zyGuzI9IANJBUtzQ',
  discordUrl: 'https://discord.gg/JG7arNHAj',
  instagramUrl: 'https://www.instagram.com/withered_panel/',
  footerNote: 'Anshu · Withered Panel',
};

export const FILTER_OPTIONS: { id: TileCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'watch', label: 'Watch' },
  { id: 'social', label: 'Social' },
  { id: 'vibe', label: 'Vibe' },
];

export const BENTO_TILES: BentoTile[] = [
  {
    id: 'youtube',
    kind: 'youtube',
    title: 'Withered Panel',
    handle: '@withered_panel',
    subtitle: 'Manga, manhua & web-novel breakdowns.',
    url: 'https://youtube.com/@witheredpanel?si=zyGuzI9IANJBUtzQ',
    categories: ['watch', 'social'],
    desktopSpan: 'md:col-span-2 md:row-span-2',
    mobileSpan: 'col-span-2 row-span-2',
    image: velvetBackdrop,
  },
  {
    id: 'polaroid',
    kind: 'polaroid',
    title: 'The Conductor',
    subtitle: 'Tap to read & listen to the monologue.',
    audioUrl: asset('/assets/aistudio/devil_wand_73f04777.mp3'),
    categories: ['vibe'],
    desktopSpan: 'md:col-span-1 md:row-span-2',
    mobileSpan: 'col-span-1 row-span-2',
    image: asset('/assets/aistudio/image_2b7e0f87.webp'),
    caption: 'Dark symphony · Monologue',
    details: [
      'Look closely at the world below—it is not an epic, nor a tragedy. It is merely a dull, repetitive symphony played by hollow puppets trapped in their own ignorance. They weep over their cheap scripts and call it suffering; they claw at each other in the dark and call it survival.',
      'How tedious.',
      'So let the backdrop rot into eternal silence. I will spread my wings over this lifeless stage, raise my baton, and conduct their pathetic agony into pure, elegant order. A true devil does not dirty his hands with chaos—he turns the loneliness of a boring world into a flawless masterpiece, note by exquisite note.',
    ],
  },
  {
    id: 'note',
    kind: 'note',
    title: 'Channel note',
    subtitle: 'Built for stories that outlive the scroll.',
    categories: ['vibe'],
    desktopSpan: 'md:col-span-1 md:row-span-1',
    mobileSpan: 'col-span-1 row-span-1',
    caption: 'Quiet manifesto · Withered Panel',
    details: [
      'Not here to chase trends or pad runtimes for clicks. Withered Panel is a quiet archive for the manga, manhua, and web novels that stay with you long after the screen goes dark.',
      'Cut every ounce of filler. Respect the plot, honor the author, and edit every breakdown like a story worth revisiting.',
      'The feed moves fast and forgets quickly. Great arcs do not.',
    ],
  },
  {
    id: 'x',
    kind: 'x',
    title: 'X',
    handle: '@WITHERED_PANEL',
    subtitle: 'Raw thoughts & quick updates',
    url: 'https://x.com/WITHERED_PANEL',
    categories: ['social'],
    desktopSpan: 'md:col-span-1 md:row-span-1',
    mobileSpan: 'col-span-1 row-span-1',
  },
  {
    id: 'vinyl',
    kind: 'vinyl',
    title: 'Vague Hope',
    handle: 'Spring Rain',
    subtitle: 'CD-01',
    audioUrl: asset('/assets/aistudio/Vague_Hope_-_Spring_Rain_430f63e4.mp3'),
    categories: ['vibe', 'watch'],
    desktopSpan: 'md:col-span-2 md:row-span-2',
    mobileSpan: 'col-span-2 row-span-2',
  },
  {
    id: 'instagram',
    kind: 'instagram',
    title: 'Instagram',
    handle: '@withered_panel',
    subtitle: '',
    url: 'https://www.instagram.com/withered_panel/',
    categories: ['social', 'vibe'],
    desktopSpan: 'md:col-span-2 md:row-span-2',
    mobileSpan: 'col-span-2 row-span-2',
    image: asset('/assets/aistudio/image_3ba1fc5e.webp'),
    secondaryImage: asset('/assets/aistudio/image_2c8d1da8.webp'),
  },
  {
    id: 'discord',
    kind: 'discord',
    title: 'Discord',
    subtitle: 'Theories, chapters & late-night talks.',
    url: 'https://discord.gg/JG7arNHAj',
    copyValue: 'https://discord.gg/JG7arNHAj',
    copyLabel: 'Copy invite',
    categories: ['social', 'watch'],
    desktopSpan: 'md:col-span-2 md:row-span-1',
    mobileSpan: 'col-span-2 row-span-1',
  },
  {
    id: 'github',
    kind: 'github',
    title: 'Workspace',
    handle: 'valse-de-anshu',
    subtitle: 'Side projects & experiments',
    url: 'https://github.com/valse-de-anshu',
    categories: ['watch'],
    desktopSpan: 'md:col-span-1 md:row-span-1',
    mobileSpan: 'col-span-1 row-span-1',
  },
  {
    id: 'pinterest',
    kind: 'pinterest',
    title: 'Pinterest',
    handle: 'pin.it/44raWb8Pj',
    subtitle: 'Panels, scenes & visual mood',
    url: 'https://pin.it/44raWb8Pj',
    categories: ['vibe', 'social'],
    desktopSpan: 'md:col-span-1 md:row-span-1',
    mobileSpan: 'col-span-1 row-span-1',
  },
  {
    id: 'solitude-crowd',
    kind: 'monologue',
    title: 'Unseen in the crowd',
    subtitle: 'They move through the gray like extras waiting for a cue that never comes.',
    categories: ['vibe'],
    desktopSpan: 'md:col-span-1 md:row-span-2',
    mobileSpan: 'col-span-1 row-span-2',
    image: asset('/assets/aistudio/image_8ae8d1e9.webp'),
    objectPosition: 'center',
    caption: 'Plate 01 · Voice monologue',
    audioUrl: asset('/assets/aistudio/lost_in_croud_edcf473b.mp3'),
    details: [
      'They move through the gray like extras waiting for a cue that never comes. A world so dull it manufactures its own blindness—everyone talking, nobody listening, all of them terrified of the silence where the truth lives. I used to pity them. Now I just watch the doves pass through the haze while the puppets chase their shadows. When you see the script from above, the boring world stops being tragic and simply becomes a stage—and I am done pretending to be an actor.',
    ],
  },
  {
    id: 'email',
    kind: 'email',
    title: 'Say hello',
    handle: 'official.arcinbox@gmail.com',
    subtitle: 'Collabs, recs, or a note.',
    url: 'https://mail.google.com/mail/?view=cm&fs=1&to=official.arcinbox@gmail.com',
    copyValue: 'official.arcinbox@gmail.com',
    copyLabel: 'Copy email',
    categories: ['social'],
    desktopSpan: 'md:col-span-2 md:row-span-1',
    mobileSpan: 'col-span-2 row-span-1',
  },
  {
    id: 'coffee',
    kind: 'coffee',
    title: 'Support',
    handle: 'Buy me a coffee',
    subtitle: 'Keeps the edits running.',
    url: 'https://buymeacoffee.com',
    categories: ['vibe'],
    desktopSpan: 'md:col-span-1 md:row-span-1',
    mobileSpan: 'col-span-1 row-span-1',
  },
  {
    id: 'journal',
    kind: 'journal',
    title: 'Creative desk',
    subtitle: 'Five voiced passages kept on the desk.',
    categories: ['vibe'],
    desktopSpan: 'md:col-span-2 md:row-span-1',
    mobileSpan: 'col-span-2 row-span-1',
    caption: 'Reverend Insanity · 5 voices',
    entries: [
      {
        id: 'chinese',
        index: '01',
        label: 'Stay or leave | Mandarin',
        meta: 'Mandarin · English subtitle',
        audioUrl: asset('/assets/aistudio/chinese_e8329e32.mp3'),
        paragraphs: [
          "If you want to admire the snow, you can stay; if you want to step out into the streets and enjoy the grand festival with everyone else, then go outside. Don't neglect your own feelings because of their attitudes. If you frequently let yourself down like that, all you'll be left with in the end is regret. You'll keep wearing a mask to play someone else, and you won't be yourself anymore.",
        ],
      },
      {
        id: 'i-will-do-it-myself',
        index: '02',
        label: 'I will do it myself',
        meta: 'Reverend Insanity · Voice note',
        audioUrl: asset('/assets/aistudio/BY_MYSELF_2a47afda.mp3'),
        paragraphs: [
          'Immortality! No matter if I have to bear loneliness, endure suffering, or walk through hell itself—as long as I can attain eternal life, I will do anything. This is my sole obsession, and nothing can waver it.',
          'The years are long, and the path is endless. In this world, only eternal life is worth pursuing. Everything else is just fleeting clouds.',
          'As long as I am alive, I have a chance. Even if I am forced into a dead end, I will carve out a path with my own hands. My life is my own—not heaven’s, not fate’s.',
        ],
      },
      {
        id: 'my-heart',
        index: '03',
        label: 'My heart',
        meta: 'Reverend Insanity · Voice note',
        audioUrl: asset('/assets/aistudio/MY_HEART_ce4af88b.mp3'),
        paragraphs: [
          "Since ancient times, the righteous path has always talked about benevolence and morality, but aren't they just a bunch of hypocrites? The demonic path is straightforward and direct—do whatever you want without restraint. I am a demonic cultivator, why would I care about others' opinions?",
          'I am a demon, so I do things without scruples. If I want to kill, I kill. If I want to save, I save. Everything is decided by my own heart. Why do I need someone else to tell me what is right or wrong?',
        ],
      },
      {
        id: 'refuse-to-die',
        index: '04',
        label: 'Refuse to die',
        meta: 'Reverend Insanity · Voice note',
        audioUrl: asset('/assets/aistudio/REFUSE_TO_DIE_13e0d83a.mp3'),
        paragraphs: [
          'I have lived for five hundred years, seen countless geniuses fall, countless sects rise and collapse. In the end, the ones who survive to the top are not the most talented—they are the ones who refuse to die.',
        ],
      },
      {
        id: 'good-and-bad',
        index: '05',
        label: 'Good and bad',
        meta: 'Reverend Insanity · Voice note',
        audioUrl: asset('/assets/aistudio/GOOD___EVIL_52e11fe1.mp3'),
        paragraphs: [
          'What is good? What is evil? A person’s actions are determined by their benefits. When benefits align, they are good; when benefits conflict, they are evil. There is no absolute good or evil in this world.',
        ],
      },
    ],
  },
  {
    id: 'solitude-vision',
    kind: 'monologue',
    title: 'The reader’s vision',
    subtitle: 'Anyone can stare. Very few actually see.',
    categories: ['vibe'],
    desktopSpan: 'md:col-span-1 md:row-span-1',
    mobileSpan: 'col-span-1 row-span-1',
    image: asset('/assets/aistudio/image_c052556f.webp'),
    objectPosition: 'top',
    caption: 'Plate 02 · Voice monologue',
    audioUrl: asset('/assets/aistudio/reader_vision_b2e34012.mp3'),
    details: [
      'Anyone can stare. Very few actually see.',
      'The world is loud, gray, and full of rehearsed faces—so I keep the mask on and my finger to my lips. Not to hide, but to filter. Let the blind mistake the smile for weakness and the silence for ignorance; they never notice the eye behind the glass measuring every intention before a word is spoken.',
      'And by the time they realize they were never the audience—only the scene—the curtain has already fallen.',
    ],
  },
];
