export const demoPosts = [
  {
    $id: 'the-art-of-slow-thinking',
    title: 'The quiet case for making space to think',
    excerpt:
      'A small argument for slower mornings, longer walks, and the kind of attention that turns noise into an idea worth keeping.',
    category: 'Perspectives',
    tags: ['Creativity', 'Mindfulness'],
    date: '2026-06-18',
    readTime: '6 min read',
    author: 'Maya Chen',
    authorRole: 'Writer & editor',
    authorImage:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=85',
    image:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1800&q=88',
    imageAlt: 'Sunlight falling across a quiet forest path',
    featured: true,
    sections: [
      {
        id: 'room-to-notice',
        title: 'Room to notice',
        paragraphs: [
          'We have become very good at filling the gaps. A spare minute becomes a quick scroll; a quiet walk becomes a podcast at one-and-a-half speed. The little pauses that once let a thought take shape now feel like empty space we ought to fix.',
          'But attention is not a switch we can flip on demand. It is closer to a garden: what we make room for is what gets the chance to grow. A slower morning or an unhurried conversation can give an idea enough quiet to become visible.',
        ],
      },
      {
        id: 'a-different-rhythm',
        title: 'A different rhythm',
        paragraphs: [
          'Slowing down does not mean doing less of what matters. It means giving the important things enough of your mind to be done well. Try leaving one small stretch of the day unscheduled. Let a question follow you on a walk without asking it to produce an answer by the time you get home.',
          'The first few minutes might feel unproductive. That feeling is not a verdict; it is simply a habit looking for its usual distraction.',
        ],
        quote:
          'The mind needs a little unclaimed time to connect what it already knows.',
        quoteAttribution: 'A note from my reading journal',
      },
      {
        id: 'make-the-space',
        title: 'Make the space',
        paragraphs: [
          'A useful place to begin is with a ritual small enough to keep. Leave your phone in another room while you make coffee. Take the long way home once this week. Keep a notebook nearby, not because every walk needs to end in a revelation, but because you might want to remember what you noticed.',
          'If you are building software, writing, or simply trying to make a thoughtful decision, the same principle applies: clarity often arrives after we stop crowding it out.',
        ],
        code:
          "const makeRoom = (day) => {\n  const pause = day.add('a little quiet');\n  return pause.then(() => 'notice what matters');\n};",
      },
      {
        id: 'an-open-ending',
        title: 'An open ending',
        paragraphs: [
          'There is no perfect routine hiding at the end of this essay. Just an invitation to notice where your attention goes when it is not being pulled somewhere else—and to make a little room for it to come back.',
        ],
      },
    ],
  },
  {
    $id: 'building-a-gentler-internet',
    title: 'Building a gentler corner of the internet',
    excerpt:
      'The best online spaces are not the loudest ones. They are the places that make it easier to be curious, kind, and fully human.',
    category: 'Design',
    tags: ['Community', 'Design'],
    date: '2026-06-12',
    readTime: '5 min read',
    author: 'Maya Chen',
    authorRole: 'Writer & editor',
    authorImage:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=85',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'A warm, sunlit desk with a laptop and notebook',
    sections: [
      {
        id: 'the-space-between-us',
        title: 'The space between us',
        paragraphs: [
          'Every interface makes a quiet promise about how people should treat one another. A comment box with no room to pause invites a different kind of conversation than one designed for thoughtful replies.',
          'Design cannot make kindness automatic. It can, however, make the considerate choice easier to find.',
        ],
      },
      {
        id: 'small-decisions-add-up',
        title: 'Small decisions add up',
        paragraphs: [
          'A calmer notification policy, a little context before a response, and a way to leave a conversation gracefully all signal that a person matters more than a session metric.',
          'These details rarely make a product demo. They are still some of the most important things a team can build.',
        ],
      },
      {
        id: 'leave-the-door-open',
        title: 'Leave the door open',
        paragraphs: [
          'A gentler internet is not a finished destination. It is a habit of asking who a space welcomes, whose time it respects, and whether people can leave feeling a little more connected than when they arrived.',
        ],
      },
    ],
  },
  {
    $id: 'notes-from-a-small-garden',
    title: 'Notes from a very small garden',
    excerpt:
      'A windowsill, a few stubborn herbs, and a reminder that good things rarely hurry just because we do.',
    category: 'Life',
    tags: ['Slow living', 'Wellbeing'],
    date: '2026-06-06',
    readTime: '4 min read',
    author: 'Maya Chen',
    authorRole: 'Writer & editor',
    authorImage:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=85',
    image:
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'A small green plant catching the afternoon light',
    sections: [
      {
        id: 'a-small-beginning',
        title: 'A small beginning',
        paragraphs: [
          'My garden takes up less space than a carry-on suitcase. It has never once cared about my calendar. Basil wilts when the afternoon gets too warm; mint returns when it is ready.',
          'Keeping it alive has become a daily lesson in paying attention without trying to control every outcome.',
        ],
      },
      {
        id: 'the-practice-of-returning',
        title: 'The practice of returning',
        paragraphs: [
          'Some mornings I remember to water everything before the leaves droop. Other mornings I do not. The plants are surprisingly forgiving, and so is the practice: show up again, notice what needs care, start there.',
        ],
      },
      {
        id: 'enough-for-today',
        title: 'Enough for today',
        paragraphs: [
          'There is always another seed to plant and another little corner to tend. For now, the new leaves are enough.',
        ],
      },
    ],
  },
  {
    $id: 'the-case-for-an-open-tab',
    title: 'The case for an open tab',
    excerpt:
      'Not every half-formed thought needs to become a task. Sometimes curiosity is a perfectly good place to spend an afternoon.',
    category: 'Creativity',
    tags: ['Learning', 'Curiosity'],
    date: '2026-05-29',
    readTime: '7 min read',
    author: 'Maya Chen',
    authorRole: 'Writer & editor',
    authorImage:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=85',
    image:
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'A well-used notebook and pen on a wooden desk',
    sections: [
      {
        id: 'curiosity-without-a-plan',
        title: 'Curiosity without a plan',
        paragraphs: [
          'There is a particular kind of joy in following a question before you know what it is for. One link leads to a footnote, a footnote to an old map, and suddenly you are learning the story of a place you did not know existed.',
          'We are often asked to justify that kind of wandering. What will you do with it? The honest answer may be nothing—and that can still be worthwhile.',
        ],
      },
      {
        id: 'collecting-small-surprises',
        title: 'Collecting small surprises',
        paragraphs: [
          'A notebook of passing observations can become a surprisingly useful archive. Not every note will connect. Some will simply remind you that the world contains more interesting details than your to-do list has room for.',
        ],
      },
      {
        id: 'keep-following',
        title: 'Keep following',
        paragraphs: [
          'Leave one tab open. Save one question for later. Give yourself the generous possibility that learning something without an immediate outcome is still time well spent.',
        ],
      },
    ],
  },
  {
    $id: 'designing-for-the-in-between',
    title: 'Designing for the in-between moments',
    excerpt:
      'A product often earns our trust in the little moments between the big ones: loading, waiting, returning, and finding our place again.',
    category: 'Design',
    tags: ['Product', 'UX'],
    date: '2026-05-21',
    readTime: '6 min read',
    author: 'Maya Chen',
    authorRole: 'Writer & editor',
    authorImage:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=85',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'A quiet, thoughtfully arranged workspace',
    sections: [
      {
        id: 'between-the-milestones',
        title: 'Between the milestones',
        paragraphs: [
          'We tend to design around the dramatic moments: the first launch, the completed checkout, the saved document. Yet people spend most of their time in the quieter transitions between those milestones.',
          'A clear loading state, a useful empty page, or a remembered place can turn a product from technically functional into genuinely considerate.',
        ],
      },
      {
        id: 'respecting-attention',
        title: 'Respecting attention',
        paragraphs: [
          'The details that help someone continue without thinking about the interface are often the details that took the most thought to create.',
        ],
      },
      {
        id: 'the-smallest-promise',
        title: 'The smallest promise',
        paragraphs: [
          'Every quiet moment is a chance to keep a small promise: your work is safe, your next step is clear, and your time is worth respecting.',
        ],
      },
    ],
  },
]

export const categories = [
  'All stories',
  'Perspectives',
  'Design',
  'Life',
  'Creativity',
]
