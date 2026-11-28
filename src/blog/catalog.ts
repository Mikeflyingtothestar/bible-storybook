export type BlogPost = {
  slug: string
  title: string
  description: string
  date: string
  readingTime: string
  category: string
  paragraphs: string[]
}

export const POSTS: BlogPost[] = [
  {
    slug: 'advent-for-busy-people',
    title: 'Advent for Busy People: A Gentle Four-Week Practice of Waiting and Hope',
    description: 'Advent begins on 29 November 2026. A simple four-week practice of Scripture, a short prayer, and one small act.',
    date: '2026-11-29',
    readingTime: '6 min',
    category: 'Seasons',
    paragraphs: [
      'December can feel like the loudest month of the year. Advent, which begins on Sunday 29 November 2026 and leads to Christmas Day on 25 December, asks for about five minutes a day.',
      'The psalmist wrote, "I wait for the LORD, my soul doth wait, and in his word do I hope" (Psalm 130:5, KJV). Isaiah said, "The people that walked in darkness have seen a great light: they that dwell in the land of the shadow of death, upon them hath the light shined" (Isaiah 9:2, KJV).',
      'Week 1, Hope. "Now the God of hope fill you with all joy and peace in believing, that ye may abound in hope, through the power of the Holy Ghost" (Romans 15:13, KJV).',
      'Week 2, Peace. "For unto us a child is born, unto us a son is given: and the government shall be upon his shoulder: and his name shall be called Wonderful, Counsellor, The mighty God, The everlasting Father, The Prince of Peace" (Isaiah 9:6, KJV).',
      'Week 3, Joy. "And the angel said unto them, Fear not: for, behold, I bring you good tidings of great joy, which shall be to all people. For unto you is born this day in the city of David a Saviour, which is Christ the Lord" (Luke 2:10-11, KJV).',
      'Week 4, Love. "We love him, because he first loved us" (1 John 4:19, KJV).',
      'Miss a day and simply continue. Advent is a season of grace, not a streak to protect. This is spiritual encouragement, not medical advice.',
    ],
  },
  {
    slug: 'christian-approaches-to-anxiety',
    title: 'Anxious Thoughts and Scripture: A Gentle Christian Approach to Worry',
    description: 'Five gentle ways to bring worry to God, with Scripture and a clear word about professional help.',
    date: '2026-12-02',
    readingTime: '6 min',
    category: 'Wellbeing',
    paragraphs: [
      'Anxiety is not a failure of faith. "In the multitude of my thoughts within me thy comforts delight my soul" (Psalm 94:19, KJV).',
      '"Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus" (Philippians 4:6-7, KJV).',
      '"Casting all your care upon him; for he careth for you" (1 Peter 5:7, KJV).',
      '"Take therefore no thought for the morrow: for the morrow shall take thought for the things of itself. Sufficient unto the day is the evil thereof" (Matthew 6:34, KJV).',
      '"The LORD is my shepherd; I shall not want. He maketh me to lie down in green pastures: he leadeth me beside the still waters. He restoreth my soul" (Psalm 23:1-3, KJV).',
      '"Bear ye one another\'s burdens, and so fulfil the law of Christ" (Galatians 6:2, KJV).',
      'Prayer is not a substitute for a doctor or counsellor. If you are in danger, call your local emergency number. findahelpline.com lists services by country. In Malaysia, Befrienders Kuala Lumpur is at befrienders.org.my. This article is not medical or crisis advice.',
    ],
  },
  {
    slug: 'sleep-and-evening-prayer',
    title: 'Lie Down in Peace: An Evening Prayer Routine for Better Rest (Psalm 4:8)',
    description: 'A ten-minute evening routine with Psalm 4:8, a worry list, and thanks.',
    date: '2026-12-05',
    readingTime: '6 min',
    category: 'Wellbeing',
    paragraphs: [
      '"I will both lay me down in peace, and sleep: for thou, LORD, only makest me dwell in safety" (Psalm 4:8, KJV).',
      '"It is vain for you to rise up early, to sit up late, to eat the bread of sorrows: for so he giveth his beloved sleep" (Psalm 127:2, KJV).',
      '"I laid me down and slept; I awaked; for the LORD sustained me" (Psalm 3:5, KJV).',
      '"When thou liest down, thou shalt not be afraid: yea, thou shalt lie down, and thy sleep shall be sweet" (Proverbs 3:24, KJV).',
      '"In every thing give thanks: for this is the will of God in Christ Jesus concerning you" (1 Thessalonians 5:18, KJV).',
      '"He maketh me to lie down in green pastures: he leadeth me beside the still waters" (Psalm 23:2, KJV).',
      'This is a spiritual practice beside ordinary sleep habits. It does not diagnose or treat a sleep disorder.',
    ],
  },
  {
    slug: 'gratitude-journaling-for-christians',
    title: 'Three Lines of Thanks: A Simple Guide to Gratitude Journaling for Christians',
    description: 'Three lines a day: one gift, one person, and one way you noticed God.',
    date: '2026-12-08',
    readingTime: '6 min',
    category: 'Prayer',
    paragraphs: [
      '"Bless the LORD, O my soul, and forget not all his benefits" (Psalm 103:2, KJV).',
      '"Enter into his gates with thanksgiving, and into his courts with praise: be thankful unto him, and bless his name" (Psalm 100:4, KJV).',
      '"In every thing give thanks: for this is the will of God in Christ Jesus concerning you" (1 Thessalonians 5:18, KJV). Paul says in everything, not for everything.',
      '"It is of the LORD’s mercies that we are not consumed, because his compassions fail not. They are new every morning: great is thy faithfulness" (Lamentations 3:22-23, KJV).',
      'Write one thing, one person, and one way you noticed good. A missed day does not spoil the journal. This is not treatment for depression or anxiety.',
    ],
  },
  {
    slug: 'praying-together-in-small-groups',
    title: 'Praying Together: How to Start and Sustain a Small Prayer Group',
    description: 'How to start a small prayer group, keep confidence, and finish on time.',
    date: '2026-12-11',
    readingTime: '6 min',
    category: 'Church',
    paragraphs: [
      '"And they continued stedfastly in the apostles\' doctrine and fellowship, and in breaking of bread, and in prayers" (Acts 2:42, KJV).',
      '"For where two or three are gathered together in my name, there am I in the midst of them" (Matthew 18:20, KJV).',
      '"Two are better than one; because they have a good reward for their labour. For if they fall, the one will lift up his fellow: but woe to him that is alone when he falleth; for he hath not another to help him up" (Ecclesiastes 4:9-10, KJV).',
      '"Confess your faults one to another, and pray one for another, that ye may be healed. The effectual fervent prayer of a righteous man availeth much" (James 5:16, KJV).',
      '"And let us consider one another to provoke unto love and to good works: Not forsaking the assembling of ourselves together, as the manner of some is; but exhorting one another" (Hebrews 10:24-25, KJV).',
      'Agree that what is shared stays in the group. This is not legal, medical, or safeguarding advice. Follow your church\'s own policy.',
    ],
  },
  {
    slug: 'family-devotion-night-guide',
    title: 'A Family Devotion Night Guide: 30 Minutes, One Story, No Pressure',
    description: 'A weekly family night: one story, three questions, a short prayer.',
    date: '2026-12-14',
    readingTime: '6 min',
    category: 'Family',
    paragraphs: [
      '"And these words, which I command thee this day, shall be in thine heart: And thou shalt teach them diligently unto thy children, and shalt talk of them when thou sittest in thine house, and when thou walkest by the way, and when thou liest down, and when thou risest up" (Deuteronomy 6:6-7, KJV).',
      '"We will not hide them from their children, shewing to the generation to come the praises of the LORD, and his strength, and his wonderful works that he hath done" (Psalm 78:4, KJV).',
      'A blessing you can shorten for bedtime comes from Numbers 6:24: "The LORD bless thee, and keep thee" (Numbers 6:24, KJV).',
      'Keep it under half an hour. There is no streak to lose if you miss a week. This is encouragement for families, not professional parenting advice.',
    ],
  },
  {
    slug: 'sabbath-rest-and-burnout',
    title: 'Sabbath Rest and Burnout: Why God Built a Day Off Into the Week',
    description: 'Sabbath as a gift, and when tiredness needs more than a day off.',
    date: '2026-12-17',
    readingTime: '6 min',
    category: 'Wellbeing',
    paragraphs: [
      '"Remember the sabbath day, to keep it holy. Six days shalt thou labour, and do all thy work: But the seventh day is the sabbath of the LORD thy God" (Exodus 20:8-10, KJV).',
      '"The sabbath was made for man, and not man for the sabbath" (Mark 2:27, KJV).',
      '"Come unto me, all ye that labour and are heavy laden, and I will give you rest. Take my yoke upon you, and learn of me; for I am meek and lowly in heart: and ye shall find rest unto your souls. For my yoke is easy, and my burden is light" (Matthew 11:28-30, KJV).',
      '"For thus saith the Lord GOD, the Holy One of Israel; In returning and rest shall ye be saved; in quietness and in confidence shall be your strength: and ye would not" (Isaiah 30:15, KJV).',
      'An angel tells Elijah, "Arise and eat" (1 Kings 19:5, KJV). "Be still, and know that I am God" (Psalm 46:10, KJV).',
      'The World Health Organization describes burnout as an occupational phenomenon, not a medical condition. Sabbath is not a treatment. If you feel unsafe, contact local emergency services or a helpline. This is not medical advice.',
    ],
  },
  {
    slug: 'lectio-divina-beginners-guide',
    title: "Lectio Divina: A Beginner's Guide to Meditating on Scripture",
    description: 'Read, reflect, respond, and rest. A ten-minute way to pray a short passage.',
    date: '2026-12-20',
    readingTime: '6 min',
    category: 'Prayer',
    paragraphs: [
      '"But his delight is in the law of the LORD; and in his law doth he meditate day and night" (Psalm 1:2, KJV).',
      '"Thy word is a lamp unto my feet, and a light unto my path" (Psalm 119:105, KJV).',
      '"Thy word have I hid in mine heart, that I might not sin against thee" (Psalm 119:11, KJV).',
      '"Mary kept all these things, and pondered them in her heart" (Luke 2:19, KJV).',
      '"Surely I have behaved and quieted myself, as a child that is weaned of his mother: my soul is even as a weaned child" (Psalm 131:2, KJV).',
      '"And after the earthquake a fire; but the LORD was not in the fire: and after the fire a still small voice" (1 Kings 19:12, KJV).',
      'Read once, notice a word, say it back to God, then sit quietly. A wandering mind is part of the practice. This is not medical or psychological advice.',
    ],
  },
  {
    slug: 'forgiveness-and-mental-health',
    title: "Forgiveness and Mental Health: Letting Go Without Pretending It Didn't Hurt",
    description: 'What forgiveness is, what it is not, and when to ask for trained help.',
    date: '2026-12-23',
    readingTime: '6 min',
    category: 'Wellbeing',
    paragraphs: [
      '"And be ye kind one to another, tenderhearted, forgiving one another, even as God for Christ\'s sake hath forgiven you" (Ephesians 4:32, KJV).',
      '"Forbearing one another, and forgiving one another, if any man have a quarrel against any: even as Christ forgave you, so also do ye" (Colossians 3:13, KJV).',
      '"The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit" (Psalm 34:18, KJV).',
      '"He healeth the broken in heart, and bindeth up their wounds" (Psalm 147:3, KJV).',
      '"Take heed to yourselves: If thy brother trespass against thee, rebuke him; and if he repent, forgive him" (Luke 17:3, KJV).',
      '"If it be possible, as much as lieth in you, live peaceably with all men" (Romans 12:18, KJV).',
      '"If we confess our sins, he is faithful and just to forgive us our sins, and to cleanse us from all unrighteousness" (1 John 1:9, KJV).',
      'Forgiveness is not staying in harm, and it is not pretending the hurt was small. If the hurt involved abuse or you feel unsafe, contact emergency services or a crisis line and a qualified professional. This is not medical, legal, or crisis advice.',
    ],
  },
  {
    slug: 'daily-habit-in-five-minutes',
    title: 'Five Minutes a Day: How to Build a Daily Scripture and Prayer Habit That Lasts',
    description: 'A five-minute Scripture and prayer habit, with room to miss a day.',
    date: '2026-12-26',
    readingTime: '6 min',
    category: 'Prayer',
    paragraphs: [
      '"For who hath despised the day of small things?" (Zechariah 4:10, KJV).',
      'A 2010 study by Phillippa Lally and colleagues, published in the European Journal of Social Psychology, followed volunteers forming a daily habit. The median time to a plateau was 66 days, and missing one day did not undo the process. That study was not about prayer, so it is only a gentle hint: start small and do not panic over one miss.',
      '"Thy word is a lamp unto my feet, and a light unto my path" (Psalm 119:105, KJV).',
      '"I will both lay me down in peace, and sleep: for thou, LORD, only makest me dwell in safety" (Psalm 4:8, KJV).',
      '"It is of the LORD’s mercies that we are not consumed, because his compassions fail not. They are new every morning: great is thy faithfulness" (Lamentations 3:22-23, KJV).',
      'The streak in the app allows two missed days. A faith habit can support wellbeing. It is not treatment for depression or anxiety.',
    ],
  },
]

export function postBySlug(slug: string): BlogPost | undefined {
  return POSTS.find((post) => post.slug === slug)
}
