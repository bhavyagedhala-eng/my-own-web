import { CardData } from '../types';

/**
 * ==============================================================================
 * FOREVERCARD — SIX-MONTH LONG-DISTANCE EDITION
 * ==============================================================================
 */

export const INITIAL_CARD_DATA: CardData = {
  // 1. PERSONAL DETAILS
  recipientName: 'Mr. Howkins',
  senderName: 'Your Wife',
  senderSignature: 'Forever yours, Your Wife ❤️',
  anniversaryDate: 'Our 6-month anniversary',
  daysTogether: 180,
  anniversaryBadgeText: '6 Months Together ❤️',

  // 2. COVER SCREEN
  coverTitle: 'Six Months, One Love ❤️',
  coverSubtitle:
    'Six months of laughter, late-night conversations, silly arguments, and falling deeper in love across the distance. Let’s celebrate our little world together...',

  // 3. PLAYFUL QUESTION SCREEN
  questionTitle: 'Would you choose me all over again? ❤️',
  questionSubtitleInitial:
    'After six months together, Mr. Howkins... there is only one right answer! 😉',
  questionSubtitleDodge:
    'You already know what your heart wants to say! 💕',
  questionYesText: 'YES, A THOUSAND TIMES! 🥰',
  questionNoTexts: [
    'No 🙈',
    'After six months?! 🥺',
    'Think again! 😜',
    'Too slow! 🏃‍♂️',
    'Nice try! ✨',
    'Oops, the “No” button is unavailable 💫',
    'Not an option, darling! 😂',
    'Just press Yes! 🥰',
  ],

  // 4. MEMORY TIMELINE & GALLERY
  galleryTitle: 'A Few Little Pieces of Us 📸',
  gallerySubtitle:
    'From our first conversations to all the little moments that made these six months special, every memory brings us closer.',
  galleryContinueButtonText: 'Continue to Quiz 💖',

  milestones: [
    {
      id: 1,
      title: 'The Beginning',
      date: 'Six months ago',
      description:
        'A simple conversation became the beginning of a story neither of us expected, but both of us are grateful for. ❤️',
      photoId: 1,
    },
    {
      id: 2,
      title: 'Our Little World',
      date: 'Along the way',
      description:
        'Late-night talks, silly jokes, and conversations that made the distance feel a little smaller.',
      photoId: 2,
    },
    {
      id: 3,
      title: 'Our Special Bond',
      date: 'Every day since',
      description:
        'Somewhere between the laughter, the teasing, and the care, you became my favourite person.',
      photoId: 3,
    },
    {
      id: 4,
      title: 'Across India and Kenya',
      date: 'Miles apart, hearts close',
      description:
        'Different countries, different time zones, but one little world that belongs to us.',
      photoId: 4,
    },
    {
      id: 5,
      title: 'The Little Arguments',
      date: 'A few unforgettable moments',
      description:
        'Even our silly disagreements become stories we laugh about later — especially the August picture argument! 😂',
      photoId: 5,
    },
    {
      id: 6,
      title: 'Six Months of Us',
      date: 'Today',
      description:
        'Six months down, a lifetime of conversations, laughter, and memories still waiting for us.',
      photoId: 6,
    },
  ],

  photos: [
    {
      id: 1,
      imageUrl:
        'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&auto=format&fit=crop&q=80',
      caption: 'The beginning of a story that became so special to me.',
      date: 'Our beginning',
      location: 'Our little world',
      milestoneId: 1,
      rotation: -2.5,
    },
    {
      id: 2,
      imageUrl:
        'https://images.unsplash.com/photo-1642774674065-848b55d4c5c6?w=800&auto=format&fit=crop&q=80',
      caption: 'All those conversations that made ordinary days feel special.',
      date: 'Along the way',
      location: 'Across the distance',
      milestoneId: 2,
      rotation: 3.2,
    },
    {
      id: 3,
      imageUrl:
        'https://images.unsplash.com/photo-1768351487926-a97958803e4a?w=800&auto=format&fit=crop&q=80',
      caption: 'My favourite person, my favourite smile, and my favourite kind of happiness.',
      date: 'Every day',
      location: 'Just us',
      milestoneId: 3,
      rotation: -1.8,
    },
    {
      id: 4,
      imageUrl:
        'https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=800&auto=format&fit=crop&q=80',
      caption: 'India to Kenya: a long distance, but never a reason to love you less.',
      date: 'Every day',
      location: 'India ↔ Kenya',
      milestoneId: 4,
      rotation: 2.1,
    },
    {
      id: 5,
      imageUrl:
        'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&auto=format&fit=crop&q=80',
      caption: 'A few silly arguments, countless laughs, and one very patient wife. 😂',
      date: 'August 2026',
      location: 'Our chat history',
      milestoneId: 5,
      rotation: -3.0,
    },
    {
      id: 6,
      imageUrl:
        'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&auto=format&fit=crop&q=80',
      caption: 'Six months together, and I would still choose you every single time.',
      date: 'Six-month celebration',
      location: 'Two countries, one love',
      milestoneId: 6,
      rotation: 1.5,
    },
  ],

  // 5. SIX-MONTH ANNIVERSARY QUIZ
  quizTitle: 'How Well Do You Know Your Wife? 😂❤️',

  quizQuestions: [
    {
  id: 1,
  question: 'How much do you love me? 💗',
  options: [
    'More than yesterday, less than tomorrow 🥰',
    'Infinity to the power of infinity ♾️',
    'There is no limit to my love for you ❤️',
    'Enough to tolerate all my drama 😂',
  ],
  correctIndex: 2,
  correctExplanation:
    'Exactly! There is no limit to my love for you. Not even infinity can measure it! ♾️❤️',
  wrongExplanation:
    'Cute answer, darling, but my love is beyond numbers! 🥺😂',
  emoji: '♾️',
},
    {
      id: 2,
      question: 'If I say “DON’T TALK TO ME!”, what are you supposed to do?',
      options: [
        'Okay, good night. See you tomorrow 😴',
        'Disappear like a magician 🪄',
        'Say “Okay, but I am still here whenever you need me” and send me a cute message 🥺',
        'Block me to respect my privacy 💀',
      ],
      correctIndex: 2,
      correctExplanation:
        'Awww! You know me! I might say “go away”, but I still want to know you care! 🥹❤️',
      wrongExplanation:
        'WRONG! Who gave you permission to actually leave?! 😭😂',
      emoji: '🥺',
    },
    {
      id: 3,
      question: 'What is 2 + 2 according to our love language? 😂',
      options: [
        'Obviously 4. Maths never lies 🤓',
        '5, because our love always adds a little extra ❤️',
        '100, because we are dramatic 😂',
        'Ask Google. I only know love 🥹',
      ],
      correctIndex: 1,
      correctExplanation:
        'Correct! It is 5. Our love always has that little extra! 😂❤️',
      wrongExplanation:
        'Nooo! Have you forgotten our legendary 2 + 2 = 5 conversation?! 😭',
      emoji: '➕',
    },
    {
      id: 4,
      question:
        'Remember our August 2026 argument about you not sending me your picture? What punishment should you get? 😂',
      options: [
        'Send me 100 pictures immediately 📸',
        'Give me a lifetime subscription to your pictures 😌',
        'Send a picture whenever your wife asks — no excuses! 😂',
        'All of the above. Justice must be served! ⚖️❤️',
      ],
      correctIndex: 3,
      correctExplanation:
        'Exactly! The court has decided: a lifetime supply of pictures for your wife! 😂📸',
      wrongExplanation:
        'Objection overruled, Mr. Howkins! Your wife deserves pictures! 😂',
      emoji: '📸',
    },
    {
      id: 5,
      question: 'What if I turn into a fish? How will you marry me? 🐟',
      options: [
        'Build me the prettiest aquarium and propose there 💍',
        'Turn into a fish too, obviously 🐠',
        'Plan an underwater wedding with tiny fish guests 🌊',
        'All of the above. Love has no species limit! 😂❤️',
      ],
      correctIndex: 3,
      correctExplanation:
        'That’s my man! Even if I become a fish, this wedding is happening! 🐟💍',
      wrongExplanation:
        'Excuse me?! You cannot cancel our wedding just because I became a fish! 😭😂',
      emoji: '🐟',
    },
  ],

  quizResultTitle: 'Six Months Together, A Lifetime to Go! 💕',
  quizResultDescription:
    'Six months of laughter, love, silly arguments, and memories across two countries. No distance can change how special you are to me, Mr. Howkins! 🥰',
  quizResultVerdict: 'Certified Husband Material — No Refunds! 😂❤️',
  quizContinueButtonText: 'Open Your Birthday Letter 💌',

  // 6. BIRTHDAY LETTER
  letterTitle: 'A Letter for My Mr. Howkins ❤️',
  letterGreeting: 'Mr. Howkins,',

  letterParagraphs: [
    'Where on earth did you learn to tell so many lies? 😂',

    'Whenever someone asks you whether you’re married or not, why do you keep saying you’re unmarried? Excuse me, sir! Aren’t you already married to me? Or have you forgotten that you have a wife waiting for you in India? Should I send you a reminder of your marriage certificate? 😂',

    'But jokes apart, here we are, already dreaming of delivering the cutest little package to our families — a package that contains the beautiful result of our favourite combination: my love and your happiness. ❤️',

    'And just so you know, I’ve appointed two personal spies to keep an eye on you and take care of you. They are the Sun and the Moon. No matter what you do without telling me, they’ll report everything to me. So be careful, darling. You cannot escape my surveillance system, even in Kenya! 🌞🌙',

    'Ever since third class, I don’t think I’ve ever understood why you’re the reason behind this coolness I feel. Maybe it’s because whenever December arrives, winter begins, and suddenly I feel these cool breezes everywhere. Darling, are you secretly sending all these lovely breezes to my place every December? If yes, please continue. I quite like your service! 😂',

    'And about our wedding, let’s not invite my brother, darling. He has a special talent for making my mom scold me for absolutely everything! Even when he was clearly the one who poured water on the floor, he somehow managed to convince everyone that I did it. And there I was, getting scolded and crying! Not to mention, he eats more of my chocolates than I do. I simply cannot trust that man. Imagine having such a brother! 😂',

    'You know something? I never really believed in the word love that much. But here I am, wondering how on earth we fell in love. And I still remember that I was the one who first asked you whether you loved me. You didn’t even confess your feelings first, unlike those typical romantic love stories.',

    'Well, I guess our love story is going to be the best bedtime story for our future children. Tell them that their mom was a courageous woman who didn’t wait for love to knock on her door. She went ahead and initiated it herself! Their dad, meanwhile, took his sweet time! 😂❤️',

    'One of the things I love most about you is your smile. Actually, let me correct that — your laugh!',

    'It’s just like a cute little two-year-old baby smiling without a single worry, jealousy, ego, or bad intention. There’s something so pure about it. Your smile feels like heaven to me. Like soft snow falling gently on me. So peaceful, beautiful, and pleasant that I could keep looking at it forever.',

    'And sometimes, I think about how far apart we are. I’m here in India, and you’re there in Kenya, with the vast Indian Ocean between us. But I hope our love will always be deeper than that ocean and stronger than every mile separating us. No matter how many borders or oceans stand between us, I hope our hearts will always find their way to each other.',

    'Someday, I don’t want to count the distance between India and Kenya anymore. I just want to look beside me and find you there. ❤️',

    'There are so many things I want to tell you, darling, but let’s save some words for the future. We have a whole lifetime of conversations waiting for us. And perhaps, when you’re resting with your head in my lap, we’ll continue all these unfinished conversations. I think those will be some of my favourite moments.',

    'Many, many happy returns of the day, darling!',

    'To my sweet, cute little child, my Mr. Howkins!',

    'In these six months of being together, one thing I’ve realised is that you’re going to be an amazing husband and father someday.',

    'You’re such a disciplined and responsible person. Whether it’s work, spending time with your friends, or going to church, you have your own little world and responsibilities. I genuinely admire that about you.',

    'I hope you never lose that beautiful heart of yours or that childish smile that makes everything around you feel a little brighter.',

    'I wish you a life filled with happiness, good health, success, and everything your heart wishes for. And I hope I get to be beside you through all of it — celebrating your victories, supporting you through difficult days, and annoying you for the rest of our lives. That’s a lifetime commitment, darling. No cancellation policy! 😂',

    'Let me end this letter by wishing you once again:',

    'Many more happy returns of the day, my Howkins! ❤️',

    'Live happily with that beautiful, kind heart and that childish smile of yours. Give my wishes to your friends, too. And hey, one day, I’ll cook some proper Indian food for all of them. Let’s see whether they can handle the spices! 😂',

    'Take care of yourself, my sweetheart. Eat well, don’t take too much stress, and never forget to smile.',

    'I love you so, so much.',
  ],

  letterAnniversaryBlessingTitle: 'Happy Birthday, My Mr. Howkins! 🎂❤️',
  letterAnniversaryBlessingSubtitle:
    'May your days be full of happiness, good health, success, and that beautiful smile I love so much.',
  letterSignOffLabel: 'Forever yours, Your Wife ❤️',
};