/*
  The Daydream Post Office — letter content.
  Everything here is written by hand, in-house. No API, no generation service.
  Add a new draft to any pool and the post office will start using it.
*/

export const INTENTIONS = [
  {
    id: 'comfort',
    label: 'I could use a little comfort.',
    note: 'For the soft, tired kind of day.',
    motif: 'peony',
    twine: 'No. 01',
  },
  {
    id: 'okay',
    label: "I need a reminder that I'm doing okay.",
    note: 'For when your effort goes unnoticed.',
    motif: 'teacup',
    twine: 'No. 02',
  },
  {
    id: 'mind',
    label: 'I have too much on my mind.',
    note: 'For the thoughts that follow you around.',
    motif: 'knot',
    twine: 'No. 03',
  },
  {
    id: 'missing',
    label: 'I miss something or someone.',
    note: 'For the shape that someone left.',
    motif: 'paperBoat',
    twine: 'No. 04',
  },
  {
    id: 'courage',
    label: 'I need a little courage.',
    note: 'For the thing you keep almost doing.',
    motif: 'lantern',
    twine: 'No. 05',
  },
  {
    id: 'surprise',
    label: 'Surprise me with something lovely.',
    note: 'For no reason at all.',
    motif: 'star',
    twine: 'No. 06',
  },
]

export const MOODS = [
  { id: 'overwhelming', label: 'A little overwhelming' },
  { id: 'good', label: 'Surprisingly good' },
  { id: 'uncertain', label: 'Uncertain' },
  { id: 'lonely', label: 'Quiet and lonely' },
  { id: 'scary', label: 'Exciting but scary' },
  { id: 'ordinary', label: 'Just another day' },
  { id: 'everything', label: 'A little bit of everything' },
]

export const REMINDERS = [
  { id: 'enough', label: "That I'm doing enough" },
  { id: 'better', label: 'That things can get better' },
  { id: 'deserve', label: 'That I deserve good things too' },
  { id: 'slow', label: "That it's okay to slow down" },
  { id: 'behind', label: "That I haven't fallen behind" },
  { id: 'again', label: 'That I can start again' },
  { id: 'unthought', label: "Something I haven't thought of" },
]

/* ---------------------------------------------------------------- voices */

const GREETINGS = {
  named: [
    (n) => `Dear ${n},`,
    (n) => `My dear ${n},`,
    (n) => `Dear ${n},`,
    (n) => `Hello ${n},`,
    (n) => `To ${n}, from across the counter,`,
  ],
  unnamed: [
    () => 'Dear you,',
    () => 'Hello, you,',
    () => 'To whoever is reading this,',
    () => 'Dear person at the counter,',
    () => 'To you, at last,',
  ],
}

const SIGNOFFS = [
  { line: 'With a little warmth,', tail: 'Someone at the Daydream Post Office.' },
  { line: 'With the lamp still on,', tail: 'Someone at the Daydream Post Office.' },
  { line: 'Yours from behind the counter,', tail: 'Someone at the Daydream Post Office.' },
  { line: 'Take care of yourself tonight,', tail: 'Someone at the Daydream Post Office.' },
  { line: 'With a stamp and good wishes,', tail: 'Someone at the Daydream Post Office.' },
  { line: 'Until the next envelope,', tail: 'Someone at the Daydream Post Office.' },
]

const POSTSCRIPTS = [
  'P.S. You are allowed to write back to yourself.',
  'P.S. Drink something. Not a lecture — just water.',
  'P.S. Fold this page in half if you keep it. It fits better.',
  'P.S. If tonight is heavy, leave the letter open on the table. It can keep you company.',
  'P.S. Nothing here expires.',
  'P.S. The stamp is not real. The sentiment is.',
]

const MOOD_LINES = {
  overwhelming: [
    'You said today has been a little overwhelming. I believe you, and you do not have to make it smaller to be taken seriously.',
    'Today has been overwhelming, you wrote. Then let this be the part of the day that asks nothing of you.',
    'A little overwhelming — that is already a generous way of saying it. You have been doing a lot of holding on.',
  ],
  good: [
    'You said today has been surprisingly good. I am glad you chose to write on this day, of all days.',
    'Surprisingly good. I like that a good day still made you want a letter. Those are the days worth remembering on purpose.',
    'You wrote surprisingly good, and something in this office perked up. Good days deserve to be marked too.',
  ],
  uncertain: [
    'You said today has felt uncertain. There is a particular tiredness in not knowing yet.',
    'Uncertain, you wrote. Not bad, not good — just weather you cannot read. That is hard in a quiet way.',
    'You said today was uncertain. You do not have to decide how you feel before the day is over.',
  ],
  lonely: [
    'You said today has been quiet and lonely. Quiet is a different thing when there is no one in it.',
    'Quiet and lonely — I read that twice. Please know this corner of the world is aware of you tonight.',
    'You said today has been lonely. This letter is not a person, but it is something that came to sit with you.',
  ],
  scary: [
    'You said today has been exciting and scary, both at once. Those two are often in the same room.',
    'Exciting but scary, you wrote. That is usually what the good things feel like before they settle in.',
    'You said exciting and scary. Bravery and fear share a hallway; you were walking down it today.',
  ],
  ordinary: [
    'You said today was just another day. Ordinary days are the ones that quietly hold everything together.',
    'Just another day — though I suspect the day would disagree. It had you in it for the whole of it.',
    'You wrote: just another day. There is no such thing, really. Just days we did not have the energy to describe.',
  ],
  everything: [
    'You said today has been a little bit of everything. Those days are the hardest to summarise and the hardest to carry.',
    'A little bit of everything — that is a full day in a small phrase. No wonder you are tired.',
    'You wrote a little bit of everything. You are allowed to feel all of those things at once. They can share the room.',
  ],
}

const REMINDER_LINES = {
  enough: [
    'You asked to be reminded that you are doing enough. Not almost enough — enough, today, with the energy you actually had.',
    'You wanted to hear that you are doing enough. So here it is, plainly: enough is a real amount, and you have already given it.',
    'You asked to be reminded that you are doing enough. The standard you are measuring against does not exist. You made it up, on a bad day, and it has been unkind to you since.',
  ],
  better: [
    'You asked to be reminded that things can get better. I will not promise Tuesday. But nothing here is fixed in place forever.',
    'You wanted to hear that things can get better. I cannot promise a date, only a direction — and things do move, even when they move slowly.',
    'You asked whether things can get better. Yes. Not always on schedule, and not always in the shape you expected. But yes.',
  ],
  deserve: [
    'You asked to be reminded that you deserve good things too. Not as a reward, and not once you have finished something. Just because you are here.',
    'You wanted to hear that good things are also for you. They are. There is no queue you have to reach the front of.',
    'You asked to be reminded that you deserve good things. Not the leftover ones, either. The good ones, in the good chair, with the window open.',
  ],
  slow: [
    'You asked to be reminded that it is okay to slow down. Rest is not a delay. It is part of the way there.',
    'You wanted permission to slow down. You have it. Nothing in this building is measured in speed.',
    'You asked to be reminded that slowing down is allowed. The world can move at its own pace for an evening. It is very good at it.',
  ],
  behind: [
    'You asked to be reminded that you have not fallen behind. Behind whom? The people you invented in your head are not real competitors.',
    'You wanted to hear that you are not behind. There is no single road, so there is nothing to be behind on.',
    'You asked to be reminded that you have not fallen behind. You are exactly where a person who has been carrying all of that would be.',
  ],
  again: [
    'You asked to be reminded that you can start again. Not from the beginning — from here. From the middle. From today.',
    'You wanted to hear that you can begin again. You can. The page is not ruined; it is just full.',
    'You asked about starting again. Beginning again is not failure with better manners. It is the most ordinary form of courage there is.',
  ],
  unthought: [
    'You asked for something you had not thought of. So: a letter is allowed to be a small thing. It does not have to fix the day. It only has to be here.',
    'You wanted something you had not thought of. Here is one: you do not owe anyone a tidy version of your life.',
    'You asked for something unexpected. Then let it be this: the parts of you that feel unfinished are not the parts that need fixing. They are the parts still growing.',
  ],
}

const DETAIL_LINES = [
  (d) => `You left a small note for the letter to know: “${d}” I read it twice. It is sitting on the corner of my desk now, where I keep the things people hand me gently.`,
  (d) => `You wrote: “${d}” I do not know the whole of it, and I am not going to pretend I do. But I am glad you put it into words and left them here.`,
  (d) => `Before you go — the line you wrote, “${d}”, is in the margin of this letter. Small things are allowed to take up space.`,
  (d) => `You told the letter about this: “${d}” Thank you for that. It is not a small thing to hand a stranger a real one.`,
]

/* ---------------------------------------------------------------- drafts */

export const LETTER_POOLS = {
  comfort: [
    {
      id: 'comfort-window',
      open: 'I keep a window at the back of this post office that looks out onto nothing in particular. Today I left it open for you.',
      body: [
        'You may not feel like someone who needs gentleness — most people who need it do not. But you are allowed to be handled carefully, even by yourself. Especially by yourself.',
        'Nothing about the day has to be solved before you can rest. You can put the whole untidy bundle on the counter, and I will watch it while you breathe.',
      ],
      close: 'Come back for it whenever you like. Or do not. It will keep.',
    },
    {
      id: 'comfort-shawl',
      open: 'I do not know what your day looked like before this letter found you. Perhaps it was made of small things that added up, the way small things do.',
      body: [
        'Whatever it was, you are here now, and here is allowed to be a soft place. You do not have to be productive or interesting in this moment. You can sit down and be a person who is tired, without explaining it to anyone.',
        'There is a particular tiredness that comes from holding yourself together politely all day. It deserves something warm to drink and a door that closes properly.',
      ],
      close: 'The kettle is on, in the imaginary way that kettles are. Stay as long as you like.',
    },
    {
      id: 'comfort-small',
      open: 'This is a very small letter, because very small letters are easier to hold.',
      body: [
        'I want to say the simple thing: it sounds like today has been a lot, and you have been carrying it. I am sorry. Not in a large, dramatic way — just a quiet, sitting-beside-you sorry.',
        'You do not need to turn this into a lesson or a story with a moral at the end. Some days are only days. They are allowed to end without teaching you anything.',
      ],
      close: 'Put it down for tonight. The world will still be here in the morning, and so, most likely, will you.',
    },
  ],
  okay: [
    {
      id: 'okay-ledger',
      open: 'I have a ledger in the back room. It is full of things people did today that no one noticed.',
      body: [
        'Someone got out of bed. Someone answered a difficult message. Someone drank water and meant it. Yours would be in there too, if I looked closely. Probably more than one line.',
        'You are not behind on being a person. There is no schedule for it. The ones who look finished are just further along in a different book.',
      ],
      close: 'You are doing better than you think. I would stamp that on the envelope and send it twice, if I could.',
    },
    {
      id: 'okay-tuesday',
      open: 'Some letters arrive on remarkable days. This one was written for a Tuesday.',
      body: [
        'The quiet effort of you — showing up, being kind when it was inconvenient, trying again after something went sideways — is not invisible. It is simply not the sort of thing that gets applause. So let a little post office applaud it.',
        'You do not have to be impressive to be doing well. Most of the good in the world is made by people who are simply still going. Today, that was you.',
      ],
      close: 'Whatever you did today, it counted. I have written it down.',
    },
    {
      id: 'okay-halfstep',
      open: 'I will not tell you that you are doing wonderfully. You would know I was guessing.',
      body: [
        'But I can tell you this: you are doing something. You are still opening doors — even small ones, even imaginary ones, like this letter. That is not nothing. That is most of what being alive asks for.',
        'If today was only a half-step, it was still a half-step in some direction. Let that be enough. Enough is a real amount.',
      ],
      close: 'Take tomorrow at whatever speed it comes.',
    },
  ],
  mind: [
    {
      id: 'mind-drawer',
      open: 'There is a drawer in the desk behind me full of things people could not hold all at once. It is a very ordinary drawer. It opens easily.',
      body: [
        'You do not have to sort everything tonight. In fact, sorting is often how the pile gets bigger. Choose one thing — the smallest, most boring thing — and let the rest wait in the drawer with the door shut.',
        'Thoughts are not instructions. They arrive loudly and act as though they are urgent. Most of them can be asked, politely, to be quiet until morning.',
      ],
      close: 'The drawer will keep them. It has done this for a long time.',
    },
    {
      id: 'mind-weather',
      open: 'A busy mind is a bit like weather. It is not a character flaw, and you cannot argue with it.',
      body: [
        'You can notice it, though, and that is different from fighting it. Notice: here comes the thought again, the one that circles. No need to answer it. Thoughts hate being left unanswered, which is exactly why leaving is allowed.',
        'You are the sky, and the weather is only passing through. I know that sounds like something on a tea towel. It is still true.',
      ],
      close: 'Nothing has to be figured out before you sleep. Let the weather do what weather does.',
    },
    {
      id: 'mind-counter',
      open: 'You arrived carrying more than your hands could hold. I saw it, and I have cleared a little space on the counter.',
      body: [
        'Here is everything you do not have to do this week: finish it, understand it, explain it to anyone, feel calm about it, or be fine. You may simply be a person with a lot on their mind. That is a complete sentence.',
        'If you write one thing down and cross it off tomorrow, the whole pile does not need to follow. Piles are mostly paper. Paper is light.',
      ],
      close: 'Go home lighter than you came. Or at least no heavier.',
    },
  ],
  missing: [
    {
      id: 'missing-map',
      open: 'There is a map in this office with pins in it, and each pin is somewhere someone wishes they were instead.',
      body: [
        'Missing is a strange kind of love. It has nowhere to go, so it circles. You can let it circle. It only means that something mattered enough to leave a shape behind.',
        'Whatever distance is in your day — miles, or years, or something harder to name — you are allowed to feel the size of it. Keep the shape of the person or place gently. You do not have to file it away yet.',
      ],
      close: 'Some letters are for reaching. This one is just for remembering.',
    },
    {
      id: 'missing-shelf',
      open: 'I have a shelf of things people have left behind here. A glove. A ticket. A particular evening. It is not a sad shelf; it is where things that mattered are kept.',
      body: [
        'Missing something is not a weakness in you. It is evidence that it was real. If you could, you would call it, and that wanting is the most ordinary, human thing there is.',
        'You can carry it without carrying it all day. Set it down for an hour. It will wait at the edge of the room, patient and a little warm.',
      ],
      close: 'If it could write to you, I think it would say: I am glad I existed.',
    },
    {
      id: 'missing-stone',
      open: 'I wrote this on the quiet side of the desk, where the light is worse and the thinking is better.',
      body: [
        'Some missing sits in the chest like a small stone. Not painful exactly, just there, and you notice it most when the room is still. If the room in your day is still, then this letter was meant for that hour.',
        'You are not being silly, and you are not too much. You are a person with an open place in them, and open places are how we keep things.',
      ],
      close: 'Take care of the shape of what you miss. It is part of your own shape too.',
    },
  ],
  courage: [
    {
      id: 'courage-first',
      open: 'Courage is a very long word for something that usually happens in a single moment, very quietly, without anyone watching.',
      body: [
        'It almost never feels brave at the time. It feels like a dry throat, an awkward pause, a hand that shakes slightly. Then you do the thing anyway, and later someone calls you brave, and you are surprised.',
        'You do not need to be ready. Ready is a rumour made up by people who have already done the thing. You only need to be slightly more interested in the next step than in the fear of it.',
      ],
      close: 'If you are about to do something difficult: I am already proud of you, and I have been for a while.',
    },
    {
      id: 'courage-door',
      open: 'At the end of this corridor there is a door that no one uses. On the other side is a version of your week that goes well.',
      body: [
        'I cannot promise it goes exactly like that. But a door is useful mostly because it is a door, not because of what is behind it. You can open one before you feel ready. The feeling tends to catch up somewhere on the other side.',
        'If today only asks for a small courage, take that. Sending the message. Saying no. Asking for help. Small doors lead to the same morning.',
      ],
      close: 'You have done hard things before without a letter telling you to. That is the point.',
    },
    {
      id: 'courage-still',
      open: 'I want to tell you about the bravest thing I ever saw here, which was mostly someone standing still and breathing.',
      body: [
        'It is not always the charge forward. Sometimes it is the staying. The saying of the true thing in a small voice. The getting up the second time, when the first time was enough of a disappointment for anyone.',
        'You are allowed to be frightened and go anyway. You are allowed to go slowly. Frightened and going is still going, and half the world runs on it.',
      ],
      close: 'Whatever you are facing, you do not have to face it beautifully. Facing it is impressive enough.',
    },
  ],
  surprise: [
    {
      id: 'surprise-drawer',
      open: 'I am supposed to deliver letters for the serious things. Today I am making an exception.',
      body: [
        'Somewhere in this building is a drawer of small, unnecessary pleasures, and I am sending you one: the first sip of something warm, a song that arrives at the right turn, a stranger’s dog that chooses you to say hello to.',
        'Nothing about this is useful. That is the design. A day does not need to earn its nice moments. They can just appear, like this letter, slightly out of nowhere.',
      ],
      close: 'Keep an eye out this week. I have been known to be right about these things.',
    },
    {
      id: 'surprise-light',
      open: 'This letter has no purpose except to be a small event in an ordinary day.',
      body: [
        'Here is something I noticed: late afternoon light makes even the most boring room look a little loved. Ordinary things keep doing that, quietly, whether or not anyone is looking.',
        'You are one of the things I mean. Not in a flattering way. In an accurate way. The light does that for free, and so do you.',
      ],
      close: 'That is all. Go outside for six minutes, if the weather allows.',
    },
    {
      id: 'surprise-lamp',
      open: 'Someone left a lamp on at the back of this office, years ago, and no one has ever turned it off. It is the warmest corner in the building.',
      body: [
        'I think everyone keeps a lamp like that inside them, for the people they love and for the days that turn out difficult. I mention it because you are allowed to be lit by your own kindness. Not only give it away. Not only for other people.',
        'So: one small good thing today, chosen by you, for no reason. That is the whole letter. It is a better letter for being short.',
      ],
      close: 'The lamp stays on. So does the post office.',
    },
  ],
}

/* ---------------------------------------------------------------- helpers */

const pick = (arr, rand) => arr[Math.floor(rand() * arr.length)]
const chance = (p, rand) => rand() < p

// Small deterministic-ish generator so a letter feels picked, not shuffled twice.
function makeRandom(seed) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

export function composeLetter({
  intentionId,
  moodId,
  reminderId,
  detail,
  name,
  usedDraftIds = [],
  seed = Date.now(),
}) {
  const pool = LETTER_POOLS[intentionId] || LETTER_POOLS.comfort
  const rand = makeRandom(seed)

  const unused = pool.filter((d) => !usedDraftIds.includes(d.id))
  const draft = pick(unused.length ? unused : pool, rand)

  const cleanName = (name || '').trim().replace(/\s+/g, ' ').slice(0, 24)
  const greeting = cleanName
    ? pick(GREETINGS.named, rand)(cleanName)
    : pick(GREETINGS.unnamed, rand)()

  const cleanDetail = (detail || '')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[.!?]+$/, '')
    .slice(0, 120)
  const moodLine = moodId && MOOD_LINES[moodId] ? pick(MOOD_LINES[moodId], rand) : null
  const reminderLine =
    reminderId && REMINDER_LINES[reminderId] ? pick(REMINDER_LINES[reminderId], rand) : null

  const paragraphs = []
  paragraphs.push(draft.open)
  paragraphs.push(draft.body[0])
  if (moodLine) paragraphs.push(moodLine)
  // A note from the reader takes the place of one body paragraph, so the
  // letter stays a comfortable length on one page.
  if (draft.body[1] && !cleanDetail) paragraphs.push(draft.body[1])
  if (reminderLine) paragraphs.push(reminderLine)
  if (cleanDetail) paragraphs.push(pick(DETAIL_LINES, rand)(cleanDetail))
  paragraphs.push(draft.close)

  const signoff = pick(SIGNOFFS, rand)

  return {
    id: `${draft.id}-${seed}`,
    draftId: draft.id,
    intentionId,
    moodId: moodId || null,
    reminderId: reminderId || null,
    name: cleanName,
    greeting,
    paragraphs,
    signoff: signoff.line,
    signature: signoff.tail,
    postscript: chance(0.4, rand) ? pick(POSTSCRIPTS, rand) : null,
    date: new Date(),
    stamp: STAMP_VARIANTS[Math.floor(rand() * STAMP_VARIANTS.length)],
    postmark: POSTMARKS[Math.floor(rand() * POSTMARKS.length)],
    detail: cleanDetail,
  }
}

const STAMP_VARIANTS = ['tulip', 'moon', 'swallow', 'fern']
const POSTMARKS = ['DAYDREAM / 11', 'BETWEEN / 4 & 5', 'SLOW POST / 03', 'ALMOST / MORNING']

export const STAMP_LABELS = {
  tulip: 'PAR AVION',
  moon: 'NIGHT POST',
  swallow: 'BY HAND',
  fern: 'SECOND CLASS',
}

export function letterToText(letter) {
  const lines = [
    'THE DAYDREAM POST OFFICE',
    '',
    letter.greeting,
    '',
    ...letter.paragraphs,
    '',
    letter.signoff,
    letter.signature,
  ]
  if (letter.postscript) lines.push('', letter.postscript)
  return lines.join('\n')
}
