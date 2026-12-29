import test from 'node:test';
import assert from 'node:assert/strict';
import { BENTO_TILES, type TileCategory } from '../data/profile';
import {
  countTilesByCategory,
  extractDomain,
  filterTiles,
  getShareText,
  getTileSpanClasses,
} from './links';

test('filterTiles returns all 14 integrated tiles for all category', () => {
  const result = filterTiles(BENTO_TILES, 'all');
  assert.equal(result.length, 14);
  assert.equal(result[0]?.id, 'youtube');
});

test('filterTiles includes youtube, instagram, and discord in social view', () => {
  const socialIds = filterTiles(BENTO_TILES, 'social').map((t) => t.id);
  assert.ok(socialIds.includes('youtube'));
  assert.ok(socialIds.includes('instagram'));
  assert.ok(socialIds.includes('discord'));
  assert.ok(!socialIds.includes('polaroid'));
});

test('filterTiles keeps watch category focused', () => {
  const watchIds = filterTiles(BENTO_TILES, 'watch').map((t) => t.id);
  assert.ok(watchIds.includes('youtube'));
  assert.ok(watchIds.includes('discord'));
  assert.ok(watchIds.includes('vinyl'));
  assert.ok(watchIds.includes('github'));
});

test('countTilesByCategory counts every category accurately', () => {
  const counts = countTilesByCategory(BENTO_TILES);
  assert.equal(counts.all, 14);
  assert.equal(counts.watch, filterTiles(BENTO_TILES, 'watch').length);
  assert.equal(counts.social, filterTiles(BENTO_TILES, 'social').length);
  assert.equal(counts.vibe, filterTiles(BENTO_TILES, 'vibe').length);
});

test('desktop 4-column bento area sums cleanly with zero holes for every category', () => {
  const categories: TileCategory[] = ['all', 'watch', 'social', 'vibe'];
  for (const cat of categories) {
    const tiles = filterTiles(BENTO_TILES, cat);
    let area = 0;
    for (const tile of tiles) {
      const classes = getTileSpanClasses(tile, cat);
      const colMatch = classes.match(/md:col-span-(\d+)/);
      const rowMatch = classes.match(/md:row-span-(\d+)/);
      const cols = colMatch ? Number(colMatch[1]) : 1;
      const rows = rowMatch ? Number(rowMatch[1]) : 1;
      area += cols * rows;
    }
    assert.equal(area % 4, 0, `Category "${cat}" has leftover area (${area})`);
  }
});

test('extractDomain strips www and handles mailto links', () => {
  assert.equal(extractDomain('https://www.instagram.com/withered_panel/'), 'instagram.com');
  assert.equal(extractDomain('https://discord.gg/JG7arNHAj'), 'discord.gg');
  assert.equal(extractDomain('https://pin.it/44raWb8Pj'), 'pin.it');
  assert.equal(extractDomain('https://x.com/WITHERED_PANEL'), 'x.com');
  assert.equal(extractDomain('https://github.com/valse-de-anshu'), 'github.com');
  assert.equal(extractDomain('mailto:official.arcinbox@gmail.com'), 'official.arcinbox@gmail.com');
  assert.equal(extractDomain(undefined), '');
});

test('email tile opens Gmail compose directly for official.arcinbox@gmail.com', () => {
  const emailTile = BENTO_TILES.find((t) => t.id === 'email');
  assert.ok(emailTile?.url?.startsWith('https://mail.google.com/mail/?view=cm'));
  assert.ok(emailTile?.url?.includes('to=official.arcinbox@gmail.com'));
  assert.equal(emailTile?.copyValue, 'official.arcinbox@gmail.com');
});

test('vinyl tile references Vague Hope local audio asset with real optical CD (no cover image)', () => {
  const vinylTile = BENTO_TILES.find((t) => t.id === 'vinyl');
  assert.equal(vinylTile?.title, 'Vague Hope');
  assert.equal(vinylTile?.audioUrl, '/assets/aistudio/Vague_Hope_-_Spring_Rain_430f63e4.mp3');
  assert.equal(vinylTile?.image, undefined);
});

test('all requested artworks, monologue quotes, and audio assets map correctly', () => {
  const youtube = BENTO_TILES.find((t) => t.id === 'youtube');
  const ig = BENTO_TILES.find((t) => t.id === 'instagram');
  const discord = BENTO_TILES.find((t) => t.id === 'discord');
  const xTile = BENTO_TILES.find((t) => t.id === 'x');
  const polaroid = BENTO_TILES.find((t) => t.id === 'polaroid');
  const crowd = BENTO_TILES.find((t) => t.id === 'solitude-crowd');
  const vision = BENTO_TILES.find((t) => t.id === 'solitude-vision');

  assert.equal(youtube?.url, 'https://youtube.com/@witheredpanel?si=zyGuzI9IANJBUtzQ');
  assert.equal(ig?.subtitle, '');
  assert.equal(ig?.caption, undefined);
  assert.equal(ig?.image, '/assets/aistudio/image_3ba1fc5e.webp');
  assert.equal(ig?.secondaryImage, '/assets/aistudio/image_2c8d1da8.webp');
  assert.equal(discord?.handle, undefined);
  assert.equal(discord?.url, 'https://discord.gg/JG7arNHAj');
  assert.equal(discord?.copyValue, 'https://discord.gg/JG7arNHAj');
  assert.equal(xTile?.subtitle, 'Raw thoughts & quick updates');
  assert.equal(polaroid?.image, '/assets/aistudio/image_2b7e0f87.webp');
  assert.equal(polaroid?.audioUrl, '/assets/aistudio/devil_wand_73f04777.mp3');
  assert.ok(polaroid?.details?.includes('How tedious.'));
  assert.equal(crowd?.image, '/assets/aistudio/image_8ae8d1e9.webp');
  assert.equal(crowd?.audioUrl, '/assets/aistudio/lost_in_croud_edcf473b.mp3');
  assert.ok(crowd?.details?.[0]?.includes('pretending to be an actor.'));
  assert.equal(vision?.image, '/assets/aistudio/image_c052556f.webp');
  assert.equal(vision?.audioUrl, '/assets/aistudio/reader_vision_b2e34012.mp3');
  assert.equal(vision?.details?.length, 3);
  assert.equal(vision?.details?.[0], 'Anyone can stare. Very few actually see.');
  assert.ok(vision?.details?.[2]?.includes('the curtain has already fallen.'));
});

test('creative desk includes all 5 Reverend Insanity entries with new .mp3 recordings', () => {
  const journal = BENTO_TILES.find((t) => t.id === 'journal');
  assert.ok(journal?.entries, 'journal tile must have entries');
  assert.equal(journal.entries.length, 5);

  const byId = new Map(journal.entries.map((e) => [e.id, e]));

  const chinese = byId.get('chinese');
  assert.equal(chinese?.label, 'Stay or leave | Mandarin');
  assert.equal(chinese?.audioUrl, '/assets/aistudio/chinese_e8329e32.mp3');
  assert.ok(chinese?.paragraphs[0]?.startsWith('If you want to admire the snow'));
  assert.ok(chinese?.paragraphs[0]?.endsWith("won't be yourself anymore."));

  const myself = byId.get('i-will-do-it-myself');
  assert.equal(myself?.audioUrl, '/assets/aistudio/BY_MYSELF_2a47afda.mp3');
  assert.equal(myself?.paragraphs.length, 3);
  assert.ok(myself?.paragraphs[0]?.startsWith('Immortality!'));
  assert.ok(myself?.paragraphs[2]?.endsWith('not fate’s.'));

  const heart = byId.get('my-heart');
  assert.equal(heart?.audioUrl, '/assets/aistudio/MY_HEART_ce4af88b.mp3');
  assert.equal(heart?.paragraphs.length, 2);
  assert.ok(heart?.paragraphs[0]?.startsWith('Since ancient times'));
  assert.ok(heart?.paragraphs[1]?.endsWith('what is right or wrong?'));

  const refuse = byId.get('refuse-to-die');
  assert.equal(refuse?.audioUrl, '/assets/aistudio/REFUSE_TO_DIE_13e0d83a.mp3');
  assert.ok(refuse?.paragraphs[0]?.startsWith('I have lived for five hundred years'));
  assert.ok(refuse?.paragraphs[0]?.endsWith('ones who refuse to die.'));

  const goodBad = byId.get('good-and-bad');
  assert.equal(goodBad?.audioUrl, '/assets/aistudio/GOOD___EVIL_52e11fe1.mp3');
  assert.ok(goodBad?.paragraphs[0]?.startsWith('What is good? What is evil?'));
  assert.ok(goodBad?.paragraphs[0]?.endsWith('evil in this world.'));
});

test('getShareText formats clean human copy', () => {
  assert.equal(getShareText('Anshu', '@withered_panel'), 'Anshu (@withered_panel) — links & corners');
});
