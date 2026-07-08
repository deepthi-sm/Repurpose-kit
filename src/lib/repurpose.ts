import type { Goal, PlatformId } from '../config/platforms'

export interface RepurposeRequest {
  content: string
  platforms: PlatformId[]
  brandVoice?: string
  goal: Goal
  /** Changes which variant is produced — used by per-platform "regenerate". */
  seed?: number
}

export interface PlatformResult {
  platform: PlatformId
  hook: string
  body: string
  hashtags: string[]
  cta: string
  meta: string
}

/**
 * Local repurpose engine.
 *
 * This is a fully client-side demo: instead of calling a hosted AI model, it
 * derives platform-native posts from the pasted text using lightweight text
 * heuristics (sentence splitting, keyword extraction, per-platform shaping).
 * The output shape matches what a generation backend would return, so swapping
 * in a real model later is a drop-in change.
 *
 * Two inputs shape the result beyond the raw text:
 *  - `brandVoice` nudges the tone (openers, emoji) toward how you sound.
 *  - `seed` rotates phrasing so "regenerate" yields a genuinely different take.
 */
export function repurpose(req: RepurposeRequest): PlatformResult[] {
  const clean = req.content.replace(/\s+/g, ' ').trim()
  const sentences = splitSentences(clean)
  const keywords = extractKeywords(clean)
  const subject = shorten(sentences[0] ?? clean, 90)
  const gist = sentences.slice(0, 3).join(' ')
  const voice = deriveVoice(req.brandVoice)
  const seed = Math.abs(Math.trunc(req.seed ?? 0))

  return req.platforms.map((platform) =>
    buildFor(platform, {
      subject,
      gist,
      sentences,
      keywords,
      goal: req.goal,
      voice,
      seed,
    }),
  )
}

interface Ctx {
  subject: string
  gist: string
  sentences: string[]
  keywords: string[]
  goal: Goal
  voice: Voice
  seed: number
}

function buildFor(platform: PlatformId, c: Ctx): PlatformResult {
  const tags = c.keywords
  switch (platform) {
    case 'instagram':
      return {
        platform,
        hook: hookLine(c),
        body: paragraphs(c.sentences, 3).join('\n\n'),
        hashtags: hashtags(tags, 7),
        cta: cta(c.goal, 'instagram'),
        meta: '',
      }
    case 'youtube_short':
      return {
        platform,
        hook: withEmoji(
          `${firstClause(c.subject)}${pick(YT_SUFFIX, c.seed)}`,
          c.voice,
        ),
        body: clampSentences(c.sentences, 2),
        hashtags: hashtags(tags, 4),
        cta: cta(c.goal, 'youtube_short'),
        meta: titleCase(shorten(c.subject, 70)),
      }
    case 'x':
      return {
        platform,
        hook: '',
        body: shorten(`${firstClause(c.subject)}. ${keyPoint(c)}`, 250),
        hashtags: hashtags(tags, 2),
        cta: cta(c.goal, 'x'),
        meta: '',
      }
    case 'linkedin':
      return {
        platform,
        hook: `${firstClause(c.subject)}.`,
        body: [
          keyPoint(c),
          '',
          bulletize(c.sentences),
          '',
          `The takeaway: ${shorten(c.gist, 120)}`,
        ].join('\n'),
        hashtags: hashtags(tags, 3),
        cta: cta(c.goal, 'linkedin'),
        meta: '',
      }
    case 'newsletter':
      return {
        platform,
        hook: `${firstClause(c.subject)}${pick(NL_SUFFIX, c.seed)}`,
        body: clampSentences(c.sentences, 3),
        hashtags: [],
        cta: cta(c.goal, 'newsletter'),
        meta: titleCase(shorten(c.subject, 60)),
      }
  }
}

/* ---------- brand voice ---------- */

type Tone = 'neutral' | 'playful' | 'formal' | 'warm' | 'bold'

interface Voice {
  tone: Tone
  emoji: boolean
}

/** Map a free-text brand-voice description onto a tone the engine can act on. */
function deriveVoice(raw?: string): Voice {
  const v = (raw ?? '').toLowerCase()
  const emoji = /emoji|playful|fun\b|😀|🔥|✨|🙌/.test(v)

  let tone: Tone = 'neutral'
  if (/humou?r|funny|witty|playful|cheeky|casual|quirky|dry/.test(v))
    tone = 'playful'
  else if (/formal|professional|authoritative|expert|corporate|polished|serious/.test(v))
    tone = 'formal'
  else if (/warm|friendly|kind|gentle|personal|human|approachable|encouraging/.test(v))
    tone = 'warm'
  else if (/bold|punchy|direct|blunt|no.?hype|no.?nonsense|confident|sharp/.test(v))
    tone = 'bold'

  return { tone, emoji }
}

const OPENERS: Record<Tone, string[]> = {
  neutral: [
    'Save this if',
    "Here's what changed when",
    'Stop scrolling —',
    'The one thing about',
  ],
  playful: ['Okay, real talk:', "Nobody's talking about", 'Hot take —', 'Plot twist:'],
  formal: [
    'A principle worth stating:',
    "Here's what experience taught me about",
    'Consider this:',
    'One lesson stands out about',
  ],
  warm: [
    'Something I keep coming back to:',
    "If no one's told you this about",
    "Here's what I've learned about",
    'A gentle reminder about',
  ],
  bold: ['Stop scrolling —', 'The truth about', "Here's the thing about", 'Read this twice:'],
}

const YT_SUFFIX = [
  " — here's the part nobody tells you.",
  " — and here's what actually works.",
  ': the version nobody explains.',
  ' — save this before you forget.',
]

const NL_SUFFIX = [
  ' — and why it matters this week.',
  " — here's the short version.",
  ' — and what to do about it.',
  ' — the part worth your inbox.',
]

function withEmoji(line: string, voice: Voice): string {
  return voice.emoji ? `${line} ✨` : line
}

function pick<T>(arr: T[], seed: number): T {
  return arr[Math.abs(seed) % arr.length]
}

/* ---------- text helpers ---------- */

function splitSentences(text: string): string[] {
  const parts = text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0)
  return parts.length ? parts : [text]
}

const STOPWORDS = new Set(
  `the a an and or but if then of to in on for with as is are was were be been being it its this that these those you your we our they their i me my he she his her at by from about into over after before under above so just not no do does did have has had can will would should could our out up down more most other some such only own same than too very`.split(
    /\s+/,
  ),
)

function extractKeywords(text: string): string[] {
  const counts = new Map<string, number>()
  for (const raw of text.toLowerCase().match(/[a-z][a-z'-]{2,}/g) ?? []) {
    const w = raw.replace(/[^a-z]/g, '')
    if (w.length < 3 || STOPWORDS.has(w)) continue
    counts.set(w, (counts.get(w) ?? 0) + 1)
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || b[0].length - a[0].length)
    .map(([w]) => w)
    .slice(0, 10)
}

function hashtags(words: string[], n: number): string[] {
  const picks = words.slice(0, n).map((w) => '#' + camel(w))
  const fallback = ['#creator', '#content', '#growth', '#tips', '#build']
  let i = 0
  while (picks.length < Math.min(n, 3) && i < fallback.length) {
    if (!picks.includes(fallback[i])) picks.push(fallback[i])
    i++
  }
  return picks
}

function camel(w: string): string {
  return w
    .split(/[-\s]+/)
    .map((p, i) => (i === 0 ? p : p.charAt(0).toUpperCase() + p.slice(1)))
    .join('')
}

function hookLine(c: Ctx): string {
  const openers = OPENERS[c.voice.tone]
  const opener = openers[(c.seed + c.subject.length) % openers.length]
  return withEmoji(`${opener} ${lower(firstClause(c.subject))}.`, c.voice)
}

function keyPoint(c: Ctx): string {
  // Vary which supporting sentence we lift, so "regenerate" reads differently.
  const idx =
    c.sentences.length > 1 ? 1 + (c.seed % (c.sentences.length - 1)) : 0
  return capitalize(shorten(c.sentences[idx] ?? c.subject, 160))
}

function paragraphs(sentences: string[], groups: number): string[] {
  if (sentences.length <= groups) return sentences.map(capitalize)
  const size = Math.ceil(sentences.length / groups)
  const out: string[] = []
  for (let i = 0; i < sentences.length; i += size) {
    out.push(capitalize(sentences.slice(i, i + size).join(' ')))
  }
  return out
}

function bulletize(sentences: string[]): string {
  return sentences
    .slice(0, 3)
    .map((s) => `• ${capitalize(shorten(s, 90))}`)
    .join('\n')
}

function clampSentences(sentences: string[], n: number): string {
  return capitalize(sentences.slice(0, n).join(' '))
}

function cta(goal: Goal, platform: PlatformId): string {
  const map: Record<Goal, Partial<Record<PlatformId, string>>> = {
    grow: {
      instagram: 'Follow for more like this.',
      youtube_short: 'Subscribe if this helped.',
      x: 'Follow for more.',
      linkedin: 'Follow along if this is useful to you.',
      newsletter: 'Forward this to someone who needs it.',
    },
    educate: {
      instagram: 'Save this so you can come back to it.',
      youtube_short: 'Watch till the end for the full breakdown.',
      x: 'Bookmark this for later.',
      linkedin: "What would you add? I'd love to hear it.",
      newsletter: 'Reply and tell me what you want covered next.',
    },
    drive_clicks: {
      instagram: 'Full guide in the link in bio.',
      youtube_short: 'Link in the description.',
      x: 'Read the full thread → link below.',
      linkedin: 'Full write-up linked in the comments.',
      newsletter: 'Read the full piece — link inside.',
    },
  }
  return map[goal][platform] ?? 'Learn more.'
}

/* ---------- string utils ---------- */

function firstClause(text: string): string {
  const clause = text.split(/[,.;:]/)[0].trim()
  return clause || text
}

function shorten(text: string, max: number): string {
  if (text.length <= max) return text
  const cut = text.slice(0, max)
  const lastSpace = cut.lastIndexOf(' ')
  return (lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).trim() + '…'
}

function capitalize(text: string): string {
  const t = text.trim()
  return t ? t.charAt(0).toUpperCase() + t.slice(1) : t
}

function lower(text: string): string {
  return text ? text.charAt(0).toLowerCase() + text.slice(1) : text
}

function titleCase(text: string): string {
  return text
    .split(' ')
    .map((w) => (w.length > 3 ? capitalize(w) : w))
    .join(' ')
}
