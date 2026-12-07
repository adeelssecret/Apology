/**
 * ============================================================================
 *  FOR ZOHA — STORY CONTENT & MEDIA CONFIGURATION
 * ============================================================================
 */
export interface PolaroidMemory {
  id: string;
  imageUrl: string | null;
  placeholderLabel: string;
  dateLabel: string;
  frontCaption: string;
  backNote: string;
  tapeTone: "pink" | "mint" | "butter" | "lavender";
  tiltDeg: number;
}
export interface RaindropItem {
  id: string;
  frontTitle: string;
  frontPrompt: string;
  backTitle: string;
  backBody: string;
}
export interface ZohaConfig {
  recipientName: string;
  zohaPetName: string;
  senderName: string;
  senderSignOff: string;
  confessionDate: string;
  relationshipMilestone: string;
  lateNightHabitLabel: string;
  chapter1: {
    navTitle: string;
    badge: string;
    lampButtonOff: string;
    lampButtonOn: string;
    headingStart: string;
    headingHighlight: string;
    headingEnd: string;
    paragraph: string;
    scrollCue: string;
    ctaButton: string;
    moonSideNote: string;
    chaptersPill: string;
    moonSpeechLines: string[];
  };
  chapter2: {
    navTitle: string;
    badge: string;
    headingStart: string;
    headingCircle: string;
    introParagraph: string;
    owlCaption: string;
    owlSpeechLines: string[];
    peelCard: {
      fakeBubbleHeader: string;
      dragCue: string;
      fakeMessageText: string;
      fakeSubtext: string;
      peelPrompt: string;
      peelButton: string;
      truthBadge: string;
      foldBackButton: string;
      truthHeadline: string;
      truthParagraph: string;
      truthCallout: string;
    };
  };
  chapter3: {
    navTitle: string;
    badge: string;
    headingStart: string;
    headingUnderline: string;
    paragraph: string;
    bunnySpeechLines: string[];
    raindrops: RaindropItem[];
    allOpenedMessage: string;
  };
  chapter4: {
    navTitle: string;
    badge: string;
    headingStart: string;
    headingHighlight: string;
    paragraph: string;
    heartPrompt: string;
    heartAllMendedText: string;
    emptySeamPanelPrompt: string;
    pourAllButton: string;
    kintsugiSeams: { id: number; label: string; truth: string }[];
  };
  chapter5: {
    navTitle: string;
    badge: string;
    headingStart: string;
    headingUnderline: string;
    paragraph: string;
    owlSpeechLines: string[];
    honestySwitches: {
      id: string;
      oldHabitTime: string;
      oldHabitText: string;
      oldHabitReality: string;
      newHabitTitle: string;
      newHabitText: string;
    }[];
    waxCommitments: {
      id: string;
      sealText: string;
      title: string;
      promise: string;
    }[];
  };
  chapter6: {
    navTitle: string;
    heading: string;
    paragraph: string;
    bunnySpeechLines: string[];
    memories: PolaroidMemory[];
    voiceNote: {
      audioUrl: string | null;
      durationLabel: string;
      trackTitle: string;
      transcript: string;
      setupHint: string;
    };
    videoMessage: {
      videoUrl: string | null;
      buttonLabel: string;
      caption: string;
      setupHint: string;
    };
  };
  chapter7: {
    navTitle: string;
    badge: string;
    heading: string;
    paragraph: string;
    openLetterButton: string;
    backToStartButton: string;
    duoSpeechLines: string[];
    skyLanternsLabel: string;
    defaultLanterns: string[];
    promiseJarLabel: string;
    pullStarButton: string;
    hugPromptButton: string;
    hugDoneButton: string;
    lanternFormTitle: string;
    lanternFormHint: string;
    lanternPlaceholder: string;
    lanternSubmitButton: string;
    promiseJarNotes: string[];
    closingLetter: {
      badge: string;
      salutation: string;
      paragraphs: string[];
      personalPostscript: string;
      signature: string;
    };
  };
}

export const DEFAULT_ZOHA_CONFIG: ZohaConfig = {
  recipientName: "Zoha",
  zohaPetName: "Meri Guriyaa",
  senderName: "Adeel",
  senderSignOff: "Always honestly yours, Adeel",
  confessionDate: "yesterday",
  relationshipMilestone: "Since Jan 2024",
  lateNightHabitLabel: "playing games & watching seasons",
  chapter1: {
    navTitle: "Quiet Threshold",
    badge: "Chapter 01",
    lampButtonOff: "Pull Bedside Lamp 🌙",
    lampButtonOn: "Bedside Lamp Warm 💡",
    headingStart: "Dadda ki Jaan !",
    headingHighlight: "",
    headingEnd: "",
    paragraph:
      'I Know Mera pyara sa sweet little baby dadda sa bht zayada naraz ha in 2 dino ma , and ho bhi q na mana apnay bachay ka dil hi itna zyada dukhaya , ishliya I made this special little apology for you ! I hope ya parh kar meri jaan meray sa raazi hojai gi , and first msg I\'d get would be "it was sooo Cool Daddaa !!".',
    scrollCue: "Scroll sideways, swipe, or press → ",
    ctaButton: "Begin gently",
    moonSideNote: "A cute apology for my pyari si begum",
    chaptersPill: "7 Interactive Chapters · Left to Right →",
    moonSpeechLines: [
      "Take all the time you want mera bacha 🌙",
      "Zero lies left anywhere here ✨",
    ],
  },
  chapter2: {
    navTitle: "Behind Goodnight",
    badge: "Chapter 02 · Unfiltered Confession",
    headingStart: "I know I am really really ",
    headingCircle: "“Wrong”",
    introParagraph:
      "Meri pyari si guriyaaa Mjha pta ha ka mana bht bht zyada ghalat kia , pahla rude baat ki then , apki bat bhi ni maani then wo sab jhoot wali bat. I really know I was wrong everytime",
    owlCaption:
      "Caught red-handed with the controller & late-night episodes 😔",
    owlSpeechLines: [
      "I really messed up meri guriyaa...",
      "Telling you unnecessary lies was unfair.",
      "No excuses — I chose the lazy lies.",
    ],
    peelCard: {
      fakeBubbleHeader: "Adeel · 11:48 PM",
      dragCue: "Drag left or tap ↓",
      fakeMessageText: "“Good Night meri jaan ❤️”",
      fakeSubtext: "Goodnight my cute little husband ♥",
      peelPrompt: "Peel this message away to see behind it →",
      peelButton: "Peel Back the Veil",
      truthBadge: "Straight confession",
      foldBackButton: "Fold back",
      truthHeadline: "Aisa hi aur kitna unnecessary jhoot bolay apsa mana.",
      truthParagraph:
        "Mjha pta ha ya ab kitna fazool lagta , ka kitna unnecessary sa jhoot ha , isi lia zyada ajeeb lagta , mana sab sahi sahi batanay ka bjai easy lies chunay.",
      truthCallout:
        '"Mjha behas nahi karni thi ” , “Choota sa hi to jhoot ha” Ya chutya excuses hain , I lied, and you deserved honesty.',
    },
  },
  chapter3: {
    navTitle: "Why It Hurt",
    badge: "Chapter 03 · Validating Your Heartbreak",
    headingStart: "Small to me. ",
    headingUnderline: "Huge to you.",
    paragraph:
      "I used to excuse it as “just a small harmless thing.” But Jab mana apko yun sad dekha na to I realised why that was selfish of me: Jab agla fazool jhoot bolay, it shakes your trust in everything. and jo mana apsa rude tone ma bat ki ! I really shouldn't have really. I am really sorry baibo.",
    bunnySpeechLines: [
      "It made me feel fooled, not just mad.",
      "Why lie if it was only a game?!",
      "My heart genuinely hurt.",
    ],
    raindrops: [
      {
        id: "drop-1",
        frontTitle: "“Isna meray sa aur kya kya jhoot bolain honay?”",
        frontPrompt: "Tap to flip this raindrop 💧",
        backTitle: "You are right to feel shaken.",
        backBody:
          'Jab agla aisa cheezain chupain to brain khud sochta : "What else isn’t real?" Putting that doubt in your head is 100% on me.',
      },
      {
        id: "drop-2",
        frontTitle: "“Ya mera sa rudely q bat karta ha”",
        frontPrompt: "Tap to flip this raindrop 💧",
        backTitle: "Ap ka is bat par disgust feel karna jaiz ha",
        backBody:
          "Frustate hoka rudeness apko dikhana is my weakness , Ya meri kamzori ha , and mera weak mard hona ka saboot ha",
      },
      {
        id: "drop-3",
        frontTitle: "“Mera dil toot gaya.”",
        frontPrompt: "Tap to flip this raindrop 💧",
        backTitle: "You didn’t deserve to feel this way.",
        backBody:
          "Apko aisa sad dekh kar my heart aches to my baby , mera chota sa janu baby itna sad raha , it made me really sad too",
      },
    ],
    allOpenedMessage:
      "Every single hurt you felt matters to me, {recipientName}. Not one piece minimized. ✨",
  },
  chapter4: {
    navTitle: "Kintsugi Trust",
    badge: "Chapter 04 · Honoring “Trust Ab Kabhi Nahi Jurh Sakta”",
    headingStart: "Not erasing the cracks — filling them with ",
    headingHighlight: "visible gold",
    paragraph:
      "You Told me Kaisa Apka dil toot gya , Your trust in me shattered , I really don't expect ka meri 1 website sa ma apka dil poora ka poora sahi kar dun ga , I know its a hard grind , and slowly and steadily by each day , ma apka dil ko jorhon ga , I'll fill gold in those cracks !! Q ka apka dil already sonay ka ha naww",
    heartPrompt: "Tap or trace seams 1–5",
    heartAllMendedText:
      "Every crack stays visible — now held together in gold ✨",
    emptySeamPanelPrompt:
      "Tap each numbered crack on the porcelain heart (or the gold buttons above) to pour gold into each honest commitment.",
    pourAllButton: "Patch all 5 cracks gently ✨",
    kintsugiSeams: [
      {
        id: 1,
        label: "Patch 01 · Owning It",
        truth:
          'I own every lie completely , mana jaisa jaisa apsa rude bat ki —zero excuses about mood, tiredness, or "it was harmless."',
      },
      {
        id: 2,
        label: "Patch 02 · Validating Hurt",
        truth:
          "Jab Ap aglay ka sath 100% honest ho and agla aisa karo , to obv betrayal feel karna absolutely jaiz ha",
      },
      {
        id: 3,
        label: "Patch 03 · Patience",
        truth:
          "You said broken trust feels like it can never join back together. I will not rush you—I will prove it slowly.",
      },
      {
        id: 4,
        label: "Patch 04 · Transparency",
        truth:
          "Absa 1 bhi jhoot aur ni , open plans, honest words—even over tiny ordinary things.",
      },
      {
        id: 5,
        label: "Patch 05 · Visible Gold",
        truth:
          "I don't expect these cracks to fill in . by looking at them I'd remember exactly what hurt you so I never carelessly repeat it. (rizzzzzzzzzzzzzz)",
      },
    ],
  },
  chapter5: {
    navTitle: "Real Promises",
    badge: "Chapter 05 · Concrete Changes",
    headingStart: "How nights look from ",
    headingUnderline: "tonight onward",
    paragraph:
      "Flip the old white-lie switches and crack each wax seal to see the exact everyday habits replacing them.",
    owlSpeechLines: [
      "I'll never talk rudely ever again 🌸",
      "No lies ever again.",
    ],
    honestySwitches: [
      {
        id: "sw-goodnight",
        oldHabitTime: "11:48 PM · Old lie",
        oldHabitText: '"Meko bht neend Agai meri jaan"',
        oldHabitReality:
          "(Actually booting up a game & starting another episode)",
        newHabitTitle: "From Tonight Onward · Real Truth",
        newHabitText:
          '"Babyyy !!, I am going to play 1–2 games / watching an episode first — I will text you a proper goodnight when I actually lie down to sleep okay ???."',
      },
      {
        id: "sw-small-lies",
        oldHabitTime: "Lazy shortcut",
        oldHabitText: '"It is small, no point mentioning it"',
        oldHabitReality: "(Making you feel fooled when you later find out)",
        newHabitTitle: "Zero Small Lies · Plain Honesty",
        newHabitText:
          '"Beshak jitni hi choti bat ho , I\'ll tell you straight up. Your peace of mind matters more than my convenience."',
      },
    ],
    waxCommitments: [
      {
        id: "wax-1",
        sealText: "I",
        title: "Honesty Only",
        promise:
          "Absa beshak jitni choti bat ho minor sa minor I'll tell you okay !!",
      },
      {
        id: "wax-2",
        sealText: "II",
        title: "Zero Gaslighting When You Doubt",
        promise:
          "Agar apko mera par shak hua , to ap mera sa beshak bar bar poocho I'll tell everytime , cuz I am the one who shaked your trust !",
      },
      {
        id: "wax-3",
        sealText: "III",
        title: "No Rude Tone",
        promise:
          "Dekho meri paaari shi jaaan , I know apko mera rude tone ma bat karna kitna bura laga , meko smjh agai ainda aisa kabhi ni hoga ottay !",
      },
    ],
  },
  chapter6: {
    navTitle: "Us & My Voice",
    heading: "Cute little moments",
    paragraph:
      "Tap any taped Polaroid to read the memory on the back, and hit play on the vinyl below.",
    bunnySpeechLines: ["Every memory with you matters ♥"],
    memories: [
      {
        id: "mem-1",
        imageUrl: "/personal/1.jpg",
        placeholderLabel: "Photo Slot 01 · A moment she smiled effortlessly",
        dateLabel: "A beutiful day",
        frontCaption: "A cute little girl with her dadda",
        backNote:
          "This was the first ever time ma khin bahr gya hun unhi kapron ma jinma soya tha , Cuz I was just soo comfortable",
        tapeTone: "pink",
        tiltDeg: -2.5,
      },
      {
        id: "mem-2",
        imageUrl: "/personal/2.jpeg",
        placeholderLabel: "Photo Slot 02 · An inside joke only you two get",
        dateLabel: "Parhaian likhaiyan",
        frontCaption: "My parhaku baby !!",
        backNote:
          "Apki ya photo meko bht cute lagti , Cuz you feel just like a baby jo 5th class ma gya and naya naya ink pen use kar ra",
        tapeTone: "mint",
        tiltDeg: 2.2,
      },
      {
        id: "mem-3",
        imageUrl: "/personal/3.jpg",
        placeholderLabel: "Photo Slot 03 · Your favorite photo of Zoha",
        dateLabel: "Real Baby",
        frontCaption: "The Cutest baby in the Whole universe",
        backNote: "The Photo speaks for itself !!",
        tapeTone: "butter",
        tiltDeg: -1.6,
      },
      {
        id: "mem-4",
        imageUrl: "/personal/4.jpeg",
        placeholderLabel: "Photo Slot 04 · What I want more of with you",
        dateLabel: "Killer Eyes",
        frontCaption: "Aaaaah These Eyes",
        backNote:
          "No Wonder why Sab apka peechay parhay wa hain 🙄 with these hot eyes of yours I don't blame them , apka lia ankhon wala bhurka lana parhay ga",
        tapeTone: "lavender",
        tiltDeg: 2.8,
      },
    ],
    voiceNote: {
      audioUrl: "/personal/vn.m4a",
      durationLabel: "Voice Note",
      trackTitle: "Dadda ka paar apni jan ka lia",
      transcript: "A voice note Just for you !!!",
      setupHint: "Linked to public/personal/vn.m4a",
    },
    videoMessage: {
      videoUrl: "/personal/vid.mp4",
      buttonLabel: "Video Apology",
      caption: "A cute little Apology.",
      setupHint: "Linked to public/personal/vid.mp4",
    },
  },
  chapter7: {
    navTitle: "Whenever Ready",
    badge: "Chapter 07 · No Rush, Always Honest",
    heading: "Whenever your heart is ready Meri jaan !",
    paragraph:
      "You don’t owe me forgiveness tonight. Watch my actions from tonight forward — and whenever you want, open the full letter below.",
    openLetterButton: "Open Sealed Letter 💌",
    backToStartButton: "Back to Chapter 1 ↺",
    duoSpeechLines: [
      "No more fake goodnights — ever.",
      "Always honestly yours ♥",
    ],
    skyLanternsLabel: "🏮 Sky Lanterns:",
    defaultLanterns: ["No more fake goodnights", "Truth over easy lies"],
    promiseJarLabel: "✨ Open Promise Jar",
    pullStarButton: "Pull a Star Note ⭐",
    hugPromptButton: "Press & hold 1s if you want a quiet hug 🤗",
    hugDoneButton: "Warmest virtual hug delivered (zero rush attached) 🤗♥",
    lanternFormTitle: "🏮 Release a Lantern Rule or Wish",
    lanternFormHint:
      "Write one rule you want me to remember or a wish for tonight — it lights up right into the twilight sky above.",
    lanternPlaceholder:
      "e.g. Never say you're sleeping unless you actually are...",
    lanternSubmitButton: "Light & Release Lantern 🏮✨",
    promiseJarNotes: [
      "When I say goodnight from tonight on, my head is actually on the pillow.",
      'If I want one more match or episode, I tell you—not hide behind "sleep."',
      "I will earn back every millimeter of your trust through quiet consistency, not just one cute website.",
      "Even when something feels tiny to me, if it touches your trust, it is sacred to me.",
      "You never have to feel silly for believing my words again, Zoha.",
      "[Add 1 more personal promise only you & Zoha know about here!]",
    ],
    closingLetter: {
      badge: "Sealed Letter · Zero Lies Left",
      salutation: "Meri pyari shi nanni munni shi jaan",
      paragraphs: [
        "I know mana apna bachay ko bht zyada dukh dia ha , mera paala sha kaka abhi bht zyada sad ha , mera sa bht zyada khafa ha bht zyada naraz ha , bht zyada ghussa ha and meray kakay ka dil kar ra ka mera sar pharh da abhi.",
        "Apka ghussa karna blkl jaiz ha meri jaan , Abhi meko maar hi parhni chahya for what I did to my little baby , My baby did'nt deserved this at all , and dadda na apnay bachay ka sath bht zyada kutta pan kia",
        "Meri paali shi nanni munni shi jaan , I am shooo shooo shooo veli shorry , meto maaf kal do na mela paala sha nanna munna sha shehzada, meli apology accept kal lain meli paali shi begum ainda ka bad ma kabhi bhi aisha kuch bhi nahi kalun ga Plomish ! ",
      ],
      personalPostscript:
        "I know abhi dadda ki jaan ka face par smile hodi , I really wanted that , all my efforts were for this !! Abhi jaldi sha dadda ka pash ajao and dhail shala paal lo apnay dadda sa",
      signature: "Always honestly your cute little husband",
    },
  },
};

export function fillTokens(text: string, cfg: ZohaConfig): string {
  const confDate = cfg.confessionDate || "yesterday";
  const confDateCap = confDate.charAt(0).toUpperCase() + confDate.slice(1);
  return text
    .replaceAll("{recipientName}", cfg.recipientName)
    .replaceAll("{zohaPetName}", cfg.zohaPetName)
    .replaceAll("{senderName}", cfg.senderName)
    .replaceAll("{confessionDate}", confDate)
    .replaceAll("{confessionDateCap}", confDateCap)
    .replaceAll("{lateNightHabitLabel}", cfg.lateNightHabitLabel);
}

export function getConfigFingerprint(cfg: ZohaConfig): string {
  const str = JSON.stringify(cfg);
  let hash = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

export function resolveZohaConfig(cfg: ZohaConfig): ZohaConfig {
  const sender = cfg.senderName;
  const defaultSender = DEFAULT_ZOHA_CONFIG.senderName;
  const mapArr = (arr: string[]) => arr.map((s) => fillTokens(s, cfg));
  return {
    ...cfg,
    senderSignOff:
      cfg.senderSignOff === DEFAULT_ZOHA_CONFIG.senderSignOff &&
      sender !== defaultSender
        ? `Always honestly yours, ${sender}`
        : cfg.senderSignOff,
    chapter1: {
      ...cfg.chapter1,
      badge: fillTokens(cfg.chapter1.badge, cfg),
      headingStart: fillTokens(cfg.chapter1.headingStart, cfg),
      headingHighlight: fillTokens(cfg.chapter1.headingHighlight, cfg),
      headingEnd: fillTokens(cfg.chapter1.headingEnd, cfg),
      paragraph: fillTokens(cfg.chapter1.paragraph, cfg),
      moonSideNote: fillTokens(cfg.chapter1.moonSideNote, cfg),
      moonSpeechLines: mapArr(cfg.chapter1.moonSpeechLines),
    },
    chapter2: {
      ...cfg.chapter2,
      owlSpeechLines: mapArr(cfg.chapter2.owlSpeechLines),
      peelCard: {
        ...cfg.chapter2.peelCard,
        truthBadge: fillTokens(cfg.chapter2.peelCard.truthBadge, cfg),
        truthHeadline: fillTokens(cfg.chapter2.peelCard.truthHeadline, cfg),
      },
    },
    chapter3: {
      ...cfg.chapter3,
      bunnySpeechLines: mapArr(cfg.chapter3.bunnySpeechLines),
      allOpenedMessage: fillTokens(cfg.chapter3.allOpenedMessage, cfg),
    },
    chapter5: {
      ...cfg.chapter5,
      owlSpeechLines: mapArr(cfg.chapter5.owlSpeechLines),
    },
    chapter6: {
      ...cfg.chapter6,
      bunnySpeechLines: mapArr(cfg.chapter6.bunnySpeechLines),
    },
    chapter7: {
      ...cfg.chapter7,
      heading: fillTokens(cfg.chapter7.heading, cfg),
      paragraph: fillTokens(cfg.chapter7.paragraph, cfg),
      duoSpeechLines: mapArr(cfg.chapter7.duoSpeechLines),
      closingLetter: {
        ...cfg.chapter7.closingLetter,
        signature: cfg.chapter7.closingLetter.signature.includes("[Your Name]")
          ? cfg.chapter7.closingLetter.signature.replaceAll(
              "[Your Name]",
              sender,
            )
          : cfg.chapter7.closingLetter.signature,
      },
    },
  };
}
