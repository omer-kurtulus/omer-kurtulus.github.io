/** Single source of truth for site-wide identity, navigation and profiles. */

export const SITE = {
  name: 'Ömer Kurtuluş',
  /** Used in <title> and structured data. */
  title: 'Ömer Kurtuluş — Composer',
  role: 'Composer',
  tagline:
    'Istanbul-based composer, sound artist and music technologist. Sonic archaeology: composing by excavating and re-authenticating an over-saturated archive.',
  description:
    'Ömer Kurtuluş is an Istanbul-based composer, sound artist and music technologist. His work develops sonic archaeology — a compositional stance that treats the inherited archive of musical practice as a stratified field to be excavated, re-situated and re-authenticated — across notated concert music, electroacoustic composition and machine listening.',
  url: 'https://omerkurtulus.com',
  locale: 'en',
  /** Set to an address to show it on the contact page; leave empty to hide. */
  email: 'contact@omerkurtulus.com',
} as const;

/**
 * The site's track, offered to every visitor through a small play/stop button
 * in the corner (its title is the button's label). Nothing plays until the
 * visitor presses it. Set to `null` to remove it entirely.
 */
export const OPENING_TRACK: { url: string; label: string } | null = {
  url: 'https://soundcloud.com/mer-kurtulu-399116903/p-re-cise',
  label: 'P(re)cise',
};

/**
 * The Agora of New Music, which Ömer founded. He appears there as its founder,
 * never as one of its editors — keep that wording wherever it is shown.
 */
export const AGORA = {
  name: 'The Agora of New Music',
  url: 'https://theagoraofnewmusic.com',
  email: 'info@theagoraofnewmusic.com',
  /** Ömer's composer profile on the Agora, and its commission form with him already chosen. */
  profileUrl: 'https://theagoraofnewmusic.com/composers/omer-kurtulus/',
  commissionUrl: 'https://theagoraofnewmusic.com/commission-offer/?composer=omer-kurtulus',
  role: 'Founder',
  since: 2026,
  blurb:
    'A free meeting place for composers and performers of contemporary music: performers find new works to play, composers find performers. No prizes, no juries, no entry fees.',
} as const;

export const NAV = [
  { label: 'Works', href: '/works' },
  { label: 'About', href: '/about' },
  { label: 'CV', href: '/cv' },
  { label: 'Writing', href: '/research' },
  { label: 'Contact', href: '/contact' },
] as const;

export const PROFILES = [
  { label: 'SoundCloud', url: 'https://soundcloud.com/mer-kurtulu-399116903' },
  { label: 'Bandcamp', url: 'https://merkurtulu.bandcamp.com/' },
  {
    label: 'Scores & performances',
    url: 'https://drive.google.com/drive/folders/1TVLEtLhu0pgR1o5KFMcE_nSEQj_jGfAZ?usp=drive_link',
  },
] as const;

/**
 * A live call or project shown near the top of the home page. It is not a work
 * and not a nav entry — it is a thing with a deadline, and it should disappear
 * when the deadline passes. Set to `null` to remove the block entirely.
 */
export const CURRENT: {
  eyebrow: string;
  title: string;
  blurb: string;
  href: string;
  cta: string;
  until: string;
  /** Last day the block is shown (YYYY-MM-DD). After it the block hides itself, even before the next deploy. */
  endsOn: string;
} | null = {
  eyebrow: 'Open call',
  title: 'What the C*rp*s',
  blurb:
    'A machine-learning electroacoustic composition project built from recordings sent by other people. Instruments, objects, voice, augmented and self-built instruments — no studio needed. Everyone who contributes is credited.',
  href: '/what-the-corpus/',
  cta: 'Take part',
  until: 'Open until 30 November 2026 · Bandcamp release February 2027',
  endsOn: '2026-11-30',
};

/** Where visitors can follow new releases. */
export const FOLLOW = { label: 'Follow on Bandcamp', url: 'https://merkurtulu.bandcamp.com/' } as const;
