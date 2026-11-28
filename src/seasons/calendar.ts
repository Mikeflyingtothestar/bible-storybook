/** Church seasons on the Asia/Kuala_Lumpur calendar. Scripture is World English Bible, public domain. */

export type SeasonId = 'advent-2026' | 'christmas-2026' | 'lent-2027'

export type SeasonReading = {
  season: SeasonId
  date: string
  dayNumber: number
  week: string
  reference: string
  text: string
  prayer: string
}

const ADVENT_START = '2026-11-29'
const ADVENT_END = '2026-12-24'
const CHRISTMAS = '2026-12-25'
const LENT_START = '2027-02-10'
const EASTER = '2027-03-28'

const ADVENT: { week: string; reference: string; text: string; prayer: string }[] = [
  { week: 'Hope', reference: 'Isaiah 9:2', text: 'The people who walked in darkness have seen a great light. The light has shined on those who lived in the land of the shadow of death.', prayer: 'Give us light for this first day of Advent.' },
  { week: 'Hope', reference: 'Psalm 130:5', text: 'I wait for Yahweh. My soul waits. I hope in his word.', prayer: 'Teach us to wait without fear.' },
  { week: 'Hope', reference: 'Isaiah 40:31', text: 'But those who wait for Yahweh will renew their strength. They will mount up with wings like eagles.', prayer: 'Renew anyone who is tired this week.' },
  { week: 'Hope', reference: 'Isaiah 7:14', text: 'Behold, the virgin will conceive, and bear a son, and shall call his name Immanuel.', prayer: 'Let God-with-us be enough for today.' },
  { week: 'Hope', reference: 'Micah 5:2', text: 'But you, Bethlehem Ephrathah, being small among the clans of Judah, out of you one will come out to me who is to be ruler in Israel; whose goings out are from of old, from ancient times.', prayer: 'Look kindly on small places and small churches.' },
  { week: 'Hope', reference: 'Isaiah 11:1', text: 'A shoot will come out of the stock of Jesse, and a branch out of his roots will bear fruit.', prayer: 'Bring new life where we only see a stump.' },
  { week: 'Hope', reference: 'Romans 15:13', text: 'Now may the God of hope fill you with all joy and peace in believing, that you may abound in hope in the power of the Holy Spirit.', prayer: 'Fill this house with hope.' },
  { week: 'Peace', reference: 'Isaiah 9:6', text: 'For a child is born to us. A son is given to us; and the government will be on his shoulders. His name will be called Wonderful Counselor, Mighty God, Everlasting Father, Prince of Peace.', prayer: 'Let your peace rest on our worries.' },
  { week: 'Peace', reference: 'Luke 2:14', text: 'Glory to God in the highest, on earth peace, good will toward men.', prayer: 'Make peace in the rooms where we live.' },
  { week: 'Peace', reference: 'John 14:27', text: "Peace I leave with you. My peace I give to you; not as the world gives, I give to you. Don't let your heart be troubled, neither let it be fearful.", prayer: 'Quiet the fear that kept us awake.' },
  { week: 'Peace', reference: 'Psalm 46:10', text: 'Be still, and know that I am God.', prayer: 'Give us one still minute.' },
  { week: 'Peace', reference: 'Isaiah 26:3', text: "You will keep whoever's mind is steadfast in perfect peace, because he trusts in you.", prayer: 'Steady our minds.' },
  { week: 'Peace', reference: 'Philippians 4:7', text: 'And the peace of God, which surpasses all understanding, will guard your hearts and your thoughts in Christ Jesus.', prayer: 'Guard our hearts tonight.' },
  { week: 'Peace', reference: 'Numbers 6:24–26', text: 'Yahweh bless you, and keep you. Yahweh make his face to shine on you, and be gracious to you. Yahweh lift up his face toward you, and give you peace.', prayer: 'Bless the people we will see today.' },
  { week: 'Joy', reference: 'Luke 2:10', text: "Don't be afraid, for behold, I bring you good news of great joy which will be to all the people.", prayer: 'Let the good news reach someone who is afraid.' },
  { week: 'Joy', reference: 'Philippians 4:4', text: 'Rejoice in the Lord always! Again I will say, “Rejoice!”', prayer: 'Give us joy that does not depend on a perfect day.' },
  { week: 'Joy', reference: 'Psalm 16:11', text: 'You will show me the path of life. In your presence is fullness of joy.', prayer: 'Keep us near you.' },
  { week: 'Joy', reference: 'Luke 1:46–47', text: 'My soul magnifies the Lord. My spirit has rejoiced in God my Savior.', prayer: 'Give us Mary’s courage to say yes.' },
  { week: 'Joy', reference: 'Isaiah 12:3', text: 'Therefore with joy you will draw water out of the wells of salvation.', prayer: 'Refresh anyone who is running dry.' },
  { week: 'Joy', reference: 'Psalm 100:1–2', text: 'Shout for joy to Yahweh, all you lands! Serve Yahweh with gladness.', prayer: 'Let our work today be glad service.' },
  { week: 'Joy', reference: 'John 15:11', text: 'I have spoken these things to you, that my joy may remain in you, and that your joy may be made full.', prayer: 'Leave your joy with us.' },
  { week: 'Love', reference: 'John 3:16', text: 'For God so loved the world, that he gave his only born Son, that whoever believes in him should not perish, but have eternal life.', prayer: 'Help us love the world the way you do.' },
  { week: 'Love', reference: '1 John 4:19', text: 'We love him, because he first loved us.', prayer: 'Love us first, and teach us to pass it on.' },
  { week: 'Love', reference: 'Matthew 1:21', text: 'She shall give birth to a son. You shall name him Jesus, for it is he who shall save his people from their sins.', prayer: 'Thank you for a Savior, not a performance.' },
  { week: 'Love', reference: 'Luke 1:30–31', text: 'The angel said to her, “Don’t be afraid, Mary, for you have found favor with God. Behold, you will conceive in your womb and give birth to a son, and shall name him ‘Jesus.’', prayer: 'Take away fear from anyone waiting on news.' },
  { week: 'Love', reference: 'Luke 2:7', text: 'She gave birth to her firstborn son. She wrapped him in bands of cloth and laid him in a feeding trough, because there was no room for them in the inn.', prayer: 'Make room in us tonight.' },
]

const CHRISTMAS_READING = {
  week: 'Christmas',
  reference: 'John 1:14',
  text: 'The Word became flesh and lived among us. We saw his glory, such glory as of the only born Son of the Father, full of grace and truth.',
  prayer: 'Stay with us. This is Christmas.',
}

const LENT_CYCLE: { week: string; reference: string; text: string; prayer: string }[] = [
  { week: 'Return', reference: 'Joel 2:13', text: 'Tear your heart and not your garments, and turn to Yahweh, your God; for he is gracious and merciful, slow to anger, and abundant in loving kindness, and relents from sending calamity.', prayer: 'Bring us back gently.' },
  { week: 'Scripture', reference: 'Psalm 119:105', text: 'Your word is a lamp to my feet, and a light for my path.', prayer: 'Light the next step only.' },
  { week: 'Prayer', reference: 'Matthew 6:6', text: 'But you, when you pray, enter into your inner room, and having shut your door, pray to your Father who is in secret.', prayer: 'Meet us in the quiet.' },
  { week: 'Mercy', reference: 'Micah 6:8', text: 'He has shown you, O man, what is good. What does Yahweh require of you, but to act justly, to love mercy, and to walk humbly with your God?', prayer: 'Make us merciful today.' },
  { week: 'Trust', reference: 'Psalm 23:1', text: 'Yahweh is my shepherd; I shall lack nothing.', prayer: 'Lead us through this day.' },
  { week: 'Courage', reference: 'Isaiah 41:10', text: "Don't you be afraid, for I am with you. Don't be dismayed, for I am your God. I will strengthen you. Yes, I will help you.", prayer: 'Be with whoever is afraid.' },
  { week: 'Rest', reference: 'Matthew 11:28', text: 'Come to me, all you who labor and are heavily burdened, and I will give you rest.', prayer: 'Give rest to the weary.' },
]

const EASTER_READING = {
  week: 'Easter',
  reference: 'Luke 24:6', text: 'He isn’t here, but is risen.',
  prayer: 'We needed this. Thank you.',
}

export function calendarDay(now = new Date(), timeZone = 'Asia/Kuala_Lumpur'): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now)
}

function span(start: string, end: string): number {
  const [ys, ms, ds] = start.split('-').map(Number)
  const [ye, me, de] = end.split('-').map(Number)
  const a = Date.UTC(ys!, (ms ?? 1) - 1, ds)
  const b = Date.UTC(ye!, (me ?? 1) - 1, de)
  return Math.round((b - a) / 86_400_000)
}

export function readingFor(date: string): SeasonReading | null {
  if (date >= ADVENT_START && date <= ADVENT_END) {
    const index = span(ADVENT_START, date)
    const row = ADVENT[index]
    if (!row) return null
    return { season: 'advent-2026', date, dayNumber: index + 1, ...row }
  }
  if (date === CHRISTMAS) return { season: 'christmas-2026', date, dayNumber: 1, ...CHRISTMAS_READING }
  if (date >= LENT_START && date < EASTER) {
    const index = span(LENT_START, date)
    const row = LENT_CYCLE[index % LENT_CYCLE.length]!
    return { season: 'lent-2027', date, dayNumber: index + 1, ...row }
  }
  if (date === EASTER) return { season: 'lent-2027', date, dayNumber: span(LENT_START, date) + 1, ...EASTER_READING }
  return null
}

export function seasonWindow(id: SeasonId): { start: string; end: string; title: string; blurb: string } {
  if (id === 'advent-2026') {
    return { start: ADVENT_START, end: ADVENT_END, title: 'Advent', blurb: 'Hope, peace, joy, and love, one short reading a day until Christmas Eve.' }
  }
  if (id === 'christmas-2026') {
    return { start: CHRISTMAS, end: CHRISTMAS, title: 'Christmas', blurb: 'One reading for Christmas Day.' }
  }
  return { start: LENT_START, end: EASTER, title: 'Lent', blurb: 'From Ash Wednesday, 10 February 2027, through Easter Sunday.' }
}

export function activeSeason(date: string): SeasonId | null {
  return readingFor(date)?.season ?? null
}

export function previewReading(id: SeasonId, today: string): SeasonReading {
  const window = seasonWindow(id)
  if (today >= window.start && today <= window.end) return readingFor(today)!
  return readingFor(window.start)!
}
