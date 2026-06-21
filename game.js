(() => {
  "use strict";

  const SAVE_KEY = "vortexCountyOrange1996Save";

  const ITEMS = {
    crackedPager: { name: "Cracked Pager", desc: "A scratched beeper that vibrates with the confidence of a man who owns three lava lamps.", trade: 0, quest: true },
    bootlegZine: { name: "Bootleg Breeder Zine", desc: "A stapled black-and-white rumor bible. Half strain lore, half garage-band flyer.", trade: 0, quest: true },
    tacoToken: { name: "Taco Token", desc: "A brass token from El Oraculo del Taco. It smells like cilantro and consequences.", trade: 1 },
    cardFragment: { name: "Resin Library Card Fragment", desc: "One glittery corner of a card that should not exist in a normal wallet.", trade: 0, quest: true },
    suspiciousVhs: { name: "Suspicious VHS Tape", desc: "The label says APOLLO 13 DOCS but the case smells like pineapple, static, and lies.", trade: 0, quest: true },
    flannel: { name: "Flannel of Confidence", desc: "Plaid armor for social combat in garages, parking lots, and awkward taco lines.", trade: 1 },
    luckyLighter: { name: "Lucky Lighter", desc: "A novelty lighter that sparks only when the scene needs dramatic lighting.", trade: 0, quest: true },
    mysteryJar: { name: "Mystery Jar", desc: "A sealed jar of fictional funk. It smells like a secret somebody forgot to keep.", trade: 0, quest: true },
    thomasGuide: { name: "Orange County Thomas Guide", desc: "A holy map brick. Every page contains a wrong turn and a memory.", trade: 0, quest: true },
    payphoneQuarter: { name: "Payphone Quarter", desc: "One call left. Maybe two if destiny is feeling cheap.", trade: 0, quest: true },
    brokenBongStem: { name: "Broken Bong Stem", desc: "A harmless ceremonial glass relic piece wrapped in paper towels and regret.", trade: 0, quest: true },
    hydroReceipt: { name: "Hydro Shop Receipt", desc: "A receipt from Fluorescent Roots dated tomorrow and emotionally signed by yesterday.", trade: 0, quest: true },
    swapSunglasses: { name: "Swap Meet Sunglasses", desc: "Dark lenses. Brighter judgment. Smells faintly like kettle corn.", trade: 1 },
    mallPretzel: { name: "Mall Pretzel", desc: "Warm, salty, and wiser than most elected officials.", trade: 1 },
    velvetGarageKey: { name: "Velvet Garage Key", desc: "A fuzzy key that unlocks a room where every amp has trust issues.", trade: 0, quest: true },
    weirdStickers: { name: "Bag of Weird Stickers", desc: "A sandwich bag of harmless decals: skull oranges, crying pagers, one tiny blimp.", trade: 1 },
    cloneLabel: { name: "Clone Label With No Name", desc: "A label so badly handwritten it has become a philosophical hazard.", trade: 1 },
    cursedCoupon: { name: "Cursed Coupon", desc: "Good for one impossible discount and three hours of paperwork dread.", trade: 0, quest: true },
    plasticSkeletonHand: { name: "Plastic Skeleton Hand", desc: "A fake hand pointing accusingly at your next bad decision.", trade: 1 },
    staticMixtape: { name: "Static Mixtape", desc: "A cassette of garage riffs, radio ghosts, and one very sincere cough.", trade: 0, quest: true },
    fictionalFunk: { name: "Jar of Fictional Funk", desc: "Purely imaginary aroma energy. No instructions, only mythology.", trade: 2 },
    truthPager: { name: "Pager of Destiny", desc: "Big Sal's lost pager. It beeps only when someone lies or says a band is about to make it.", trade: 0, quest: true },
    salsaCipher: { name: "Salsa Cipher", desc: "A napkin marked with prophetic salsa dots and one stern jalapeno fingerprint.", trade: 0, quest: true },
    blimpCode: { name: "Blimp Pager Code", desc: "Numbers broadcast by the hangar at midnight. Probably not a phone number. Definitely a mood.", trade: 0, quest: true },
    libraryCard: { name: "Resin Library Card", desc: "A full card stitched from fragments, rumor, patience, and glitter.", trade: 0, quest: true },
    vhsReceipt: { name: "Rental Receipt from the Future", desc: "A late fee for a tape you have not rented yet.", trade: 1 },
    pretzelBlessing: { name: "Pretzel Blessing", desc: "A twist of salt that makes your aura look organized.", trade: 1 },
    orangeCassette: { name: "Orange Cassette", desc: "A bright tape labeled DO NOT PLAY NEAR FOUNTAINS.", trade: 1 },
    oldSkateKey: { name: "Old Skate Key", desc: "Nobody has seen the skates. The key remains smug.", trade: 1 },
    beachParkingPermit: { name: "Beach Parking Permit", desc: "Expired in 1994. Still radiates coastal entitlement.", trade: 1 },
    pagerBattery: { name: "Pager Battery", desc: "A tiny brick of 1996 urgency.", trade: 1 },
    lavaLampBulb: { name: "Lava Lamp Bulb", desc: "Warm glass, fake mysticism, excellent lighting.", trade: 1 },
    zineStapler: { name: "Zine Stapler", desc: "Binds paper, rumors, and friendships that pretend to be casual.", trade: 1 },
    fountainPenny: { name: "Fountain Penny", desc: "A coin that has heard too many wishes and developed taste.", trade: 1 },
    velvetSetlist: { name: "Velvet Garage Setlist", desc: "Three songs, two arguments, one bass solo nobody requested.", trade: 1 },
    fakeVipBracelet: { name: "Fake VIP Bracelet", desc: "Printed on paper, powered by confidence.", trade: 1 },
    pineappleAirFreshener: { name: "Pineapple Air Freshener", desc: "Makes any car smell like vacation and bad decisions.", trade: 1 },
    motelMatchbook: { name: "Motel Matchbook", desc: "The address is smudged. The matchheads look nervous.", trade: 1 },
    ocThomasPage: { name: "Loose Thomas Guide Page", desc: "Page 714. It contains a street that refuses to stay put.", trade: 1 },
    mallSecurityCitation: { name: "Mall Security Citation", desc: "Violation: aura without receipt.", trade: 1 },
    citrusSticker: { name: "Citrus Goblin Sticker", desc: "A sticker of an orange with too many opinions.", trade: 1 },
    blimpPostcard: { name: "Blimp Hangar Postcard", desc: "Wish you were weird. The hangar hums in the photo.", trade: 1 },
    resinBookmark: { name: "Resin Bookmark", desc: "Always opens to the page about hype being a costume.", trade: 1 },
    tacoNapkinMap: { name: "Taco Napkin Map", desc: "A map drawn in salsa. North is wherever the beans point.", trade: 1 },
    garageDemoTape: { name: "Garage Demo Tape", desc: "Loud, sincere, possibly haunted by a drummer's ambition.", trade: 1 },
    brokenSunglasses: { name: "Broken Sunglasses", desc: "Only one lens. Twice the mystery.", trade: 1 },
    glitterReceipt: { name: "Glitter Receipt", desc: "Proof of purchase for something fabulous and unrecoverable.", trade: 1 },
    ceremonialBong: { name: "GBS Ceremonial Bong", desc: "A benevolent, fictional glass relic from a GBS Member. In-game only: it clears bad vibes with cartoon sparkle and makes the room tell better jokes.", trade: 0, quest: true },
    sonicScrewdriver: { name: "Sonic Screwdriver", desc: "A blue-tipped miracle prop from a GBS Member. It fixes stuck plot doors, VHS tracking, and occasionally your posture.", trade: 0, quest: true },
    abstractGardenCharm: { name: "Abstract Garden Charm", desc: "A tiny halo-shaped charm for your imaginary vibe garden. It provides no real grow advice, only sparkle, patience, and laughter.", trade: 0, quest: true },
    headRightTea: { name: "Head-Right Tea", desc: "A GBS kindness brew. It helps your character breathe, laugh, and stop arguing with parking meters.", trade: 1 },
    gbsHaloSticker: { name: "GBS Halo Sticker", desc: "A glowing sticker that says GOOD BUDDY SYSTEM. NPCs smile when they notice it.", trade: 1 },
    laughTrackCassette: { name: "Laugh Track Cassette", desc: "A cassette that plays supportive laughter exactly when Orange County gets too serious.", trade: 1 },
    kindnessSocketSet: { name: "Kindness Socket Set", desc: "A GBS toolkit for tightening loose vibes and repairing metaphorical courage.", trade: 1 },
    vortex: { name: "VORTEX", desc: "The legendary jar. It smells like electricity, oranges, patience, and a childhood memory that might not be yours.", trade: 0, quest: true }
  };

  const LOCATIONS = {
    orangePlaza: {
      name: "The Orange Plaza of Questionable Decisions",
      aliases: ["orange plaza", "plaza", "orange"],
      first: "You stand in the Orange Plaza of Questionable Decisions, where a fountain shaped like a civic orange spits water into a tiled basin full of rumors. Payphones line one wall. Every one of them looks like it knows your pager code.",
      repeat: "The Orange Plaza buzzes with mall-warm air, payphone static, and kids pretending not to wait for someone important.",
      desc: "A strip-mall crossroads full of flyers, payphones, mall pretzels, and people using the word 'legendary' too early.",
      exits: { west: "costaMirage", north: "anaheimSwap", east: "santaAnaMarket", south: "fountainValley" },
      npcs: ["bigSal", "mallPretzelMystic", "gbsGabe"],
      items: ["weirdStickers", "mallPretzel"],
      secrets: "The payphones blink as if they are waiting for the right quarter."
    },
    costaMirage: {
      name: "Costa Mirage",
      aliases: ["costa", "costa mirage", "mirage"],
      first: "Costa Mirage smells like sunscreen, car wax, and a beach party that got lost in a bank parking lot.",
      repeat: "Costa Mirage glitters in the distance like money pretending to be sunshine.",
      desc: "A coastal mirage of gated lawns, leased convertibles, and one cousin who claims he invented indoor sunglasses.",
      exits: { east: "orangePlaza", south: "newportLot", west: "lagunaFog" },
      npcs: ["catalinaCloneWitch"],
      items: ["beachParkingPermit", "pineappleAirFreshener"],
      secrets: "A clone label flutters against a hedge trimmed like a nervous dolphin."
    },
    anaheimSwap: {
      name: "Anaheim-ish Swap Kingdom",
      aliases: ["anaheim", "swap", "swap meet", "swap kingdom", "anaheim swap"],
      first: "Anaheim-ish Swap Kingdom spreads before you in tarp-covered rows. It is a republic of socks, stereos, sunglasses, and deeply confusing coupons.",
      repeat: "The swap meet breathes kettle corn and bargaining energy.",
      desc: "A bargain labyrinth where every booth contains either treasure, nonsense, or a man explaining both.",
      exits: { south: "orangePlaza", east: "fluorescentRoots", north: "missionSecrets" },
      npcs: ["rita", "swapMeetWizard"],
      items: ["swapSunglasses", "cursedCoupon", "plasticSkeletonHand", "oldSkateKey"],
      secrets: "Somewhere under the tarps, a coupon is trying to become law."
    },
    huntingtonWeirds: {
      name: "Huntington Weirds",
      aliases: ["huntington", "weirds", "huntington weirds"],
      first: "Huntington Weirds is a beach parking lot where surfboards, ska stickers, and bad omens bake on asphalt.",
      repeat: "Huntington Weirds keeps being sunny in a way that feels personally targeted.",
      desc: "A sunburned coast zone full of parking-lot philosophers, surf myths, and ceremonial repair problems.",
      exits: { east: "newportLot", north: "fullertonCatacombs", south: "lagunaFog" },
      npcs: ["brenda"],
      items: ["brokenSunglasses", "motelMatchbook"],
      secrets: "The tide sounds like a crowd muttering, 'Ask Brenda.'"
    },
    lagunaFog: {
      name: "Laguna Fog",
      aliases: ["laguna", "fog", "laguna fog"],
      first: "Laguna Fog rolls in with gallery lights, cliffside whispers, and the smell of expensive candles losing an argument.",
      repeat: "Laguna Fog keeps the horizon hidden like it owes somebody money.",
      desc: "A coastal art haze where every mural looks at you like you just called hype wisdom.",
      exits: { east: "costaMirage", north: "huntingtonWeirds" },
      npcs: ["oldManResinbeard"],
      items: ["brokenBongStem", "resinBookmark"],
      secrets: "Old Man Resinbeard's lawn chair creaks somewhere beyond the fog."
    },
    missionSecrets: {
      name: "Mission Viejo But Everyone Has Secrets",
      aliases: ["mission", "mission viejo", "secrets"],
      first: "Mission Viejo But Everyone Has Secrets is quiet, planned, and intensely suspicious of emotion.",
      repeat: "The cul-de-sacs of Mission Viejo continue pretending they are not full of side quests.",
      desc: "A planned suburb with perfect lawns, hidden zines, and family sedans full of lore.",
      exits: { south: "anaheimSwap", east: "tustinHangar", west: "fullertonCatacombs" },
      npcs: ["gbsMarta"],
      items: ["flannel", "ocThomasPage", "zineStapler"],
      secrets: "A garage door opens two inches, then remembers it has secrets."
    },
    tustinHangar: {
      name: "The Tustin Blimp Hangar of Paranoia",
      aliases: ["tustin", "hangar", "blimp", "blimp hangar"],
      first: "The Tustin Blimp Hangar rises like a wooden whale that learned everyone's beeper code and regretted it.",
      repeat: "The hangar hums low enough to rearrange your confidence.",
      desc: "A massive hangar broadcasting numbers, old weather, and possibly your name.",
      exits: { west: "missionSecrets", south: "fluorescentRoots", east: "resinLibrary" },
      npcs: ["blimpHermit"],
      items: ["luckyLighter", "blimpPostcard"],
      secrets: "At midnight, hidden writing appears only when the light is cheap and lucky."
    },
    santaAnaMarket: {
      name: "Santa Ana Static Market",
      aliases: ["santa ana", "static market", "market"],
      first: "Santa Ana Static Market crackles with radio booths, snack carts, and a guy selling universal remotes that control nothing but mood.",
      repeat: "Static Market keeps buzzing. The air smells like dust, lime soda, and overheard plans.",
      desc: "A dense market of bootleg electronics, zines, and mysterious jars with no practical purpose.",
      exits: { west: "orangePlaza", north: "fluorescentRoots", south: "rewindOrDie" },
      npcs: ["gbsSunny"],
      items: ["mysteryJar", "pagerBattery", "orangeCassette", "fictionalFunk"],
      secrets: "A radio booth repeats: 'Vortex is not a product. Vortex is a test.'"
    },
    fullertonCatacombs: {
      name: "Fullerton Garage Catacombs",
      aliases: ["fullerton", "garage catacombs", "catacombs"],
      first: "Fullerton Garage Catacombs sprawl under practice spaces and rehearsal rooms. Every door leaks bass and poor decisions.",
      repeat: "The catacombs rumble with drums, amps, and somebody explaining why their band is different.",
      desc: "A maze of garage bands, carpet remnants, and rehearsed sincerity.",
      exits: { east: "missionSecrets", south: "huntingtonWeirds", west: "velvetGarage" },
      npcs: ["uncleStatic"],
      items: ["staticMixtape", "garageDemoTape", "velvetSetlist"],
      secrets: "A hallway poster says THE VELVET GARAGE WANTS A STORY, NOT A CUSTOMER."
    },
    fountainValley: {
      name: "The Fountain Valley Fountain That Whispers",
      aliases: ["fountain", "fountain valley", "whispering fountain"],
      first: "The Fountain Valley fountain whispers, 'Not all gas is fuel, traveler.' Then it goes back to sounding municipal.",
      repeat: "The fountain whispers in chlorinated poetry and mall-adjacent dread.",
      desc: "A fountain beside a payphone, a pretzel cart, and three teens debating whether Vortex is real or just excellent handwriting.",
      exits: { north: "orangePlaza", east: "tacoStand", south: "newportLot" },
      npcs: ["beeperProphet", "fountainWhisperer"],
      items: ["fountainPenny"],
      secrets: "The payphone seems wired directly into the fountain's bad poetry."
    },
    newportLot: {
      name: "The Newport Parking Lot of Destiny",
      aliases: ["newport", "parking lot", "lot", "destiny lot"],
      first: "The Newport Parking Lot of Destiny gleams with convertibles, gulls, and one guy named Chad who thinks scarcity is a personality.",
      repeat: "The lot shines like a catalog for people who say 'exclusive' too often.",
      desc: "A coastal parking lot where hype men pace between cars and every jar has a backstory longer than a lease agreement.",
      exits: { north: "fountainValley", west: "costaMirage", east: "huntingtonWeirds" },
      npcs: ["officerMildlyConcerned", "newportChad"],
      items: ["truthPager", "fakeVipBracelet", "mallSecurityCitation"],
      secrets: "A pager chirps from inside a cracked cassette case under a bench."
    },
    rewindOrDie: {
      name: "Rewind or Die",
      aliases: ["rewind", "vhs", "rental", "video store", "rewind or die"],
      first: "Rewind or Die is a VHS rental store with carpet older than shame. The horror section watches you browse.",
      repeat: "The VHS shelves lean in. Somewhere, a Blockbuster employee gets nervous.",
      desc: "A rental store where tapes rewind themselves and every late fee sounds like a curse.",
      exits: { north: "santaAnaMarket", east: "tacoStand" },
      npcs: ["vhsRandy"],
      items: ["suspiciousVhs", "vhsReceipt", "lavaLampBulb"],
      secrets: "A staff pick reads: VORTEX COUNTY: DO NOT WATCH AFTER TACO PROPHECY."
    },
    fluorescentRoots: {
      name: "Fluorescent Roots",
      aliases: ["fluorescent", "roots", "hydro shop", "fluorescent roots"],
      first: "Fluorescent Roots is a hydro shop lit like an alien dentist office. No real advice here, only fantasy coupons and haunted receipts.",
      repeat: "The shop buzzes under fluorescent tubes. Dave looks like he has personally lost an argument with a receipt.",
      desc: "A fictional supply shop where all plant talk is abstract, decorative, and aggressively non-instructional.",
      exits: { south: "santaAnaMarket", west: "anaheimSwap", north: "tustinHangar" },
      npcs: ["dave"],
      items: ["hydroReceipt", "cloneLabel", "glitterReceipt"],
      secrets: "A sign says: WE SELL PROPS, METAPHORS, AND EXTENSION CORDS OF DOOM."
    },
    tacoStand: {
      name: "El Oraculo del Taco",
      aliases: ["taco", "taco stand", "oracle", "el oraculo"],
      first: "El Oraculo del Taco glows beneath a hand-painted sign. The Taco Oracle says nothing. The salsa says everything.",
      repeat: "The taco stand steams with prophecy, onions, and a quiet sense that lunch is watching.",
      desc: "A sacred taco stand where napkins behave like maps and salsa offers commentary in dots.",
      exits: { west: "fountainValley", south: "rewindOrDie" },
      npcs: ["tacoOracle"],
      items: ["tacoToken", "tacoNapkinMap"],
      secrets: "The menu has a special called THREE THINGS AND A TRUTH."
    },
    velvetGarage: {
      name: "The Velvet Garage",
      aliases: ["velvet", "garage", "velvet garage"],
      first: "The Velvet Garage is hidden behind a rehearsal-room vending machine. It smells like amp dust, cola, and people trying to sound casual about destiny.",
      repeat: "The Velvet Garage throbs with bass, couch wisdom, and a door that respects good stories.",
      desc: "A hidden lounge for zine kids, garage bands, and strain mythologists who distrust easy answers.",
      exits: { east: "fullertonCatacombs", north: "resinLibrary" },
      npcs: ["tammy", "djResinScratch", "gbsLumen"],
      items: ["fakeVipBracelet"],
      secrets: "A velvet curtain has a card-shaped outline sewn into its hem."
    },
    resinLibrary: {
      name: "The Resin Library",
      aliases: ["resin", "library", "resin library", "strain room"],
      first: "The Resin Library is real. Shelves of fictional jars glow like captured rumors. Every label is a tiny argument about memory.",
      repeat: "The Resin Library waits in quiet amber light. The room smells like oranges, patience, and unsold hype collapsing.",
      desc: "The legendary strain room where Vortex is kept behind taste, patience, and one final question.",
      exits: { west: "velvetGarage", south: "tustinHangar" },
      npcs: ["profSkunkleton", "vortexKeeper"],
      items: ["resinBookmark"],
      secrets: "Behind the counter, a jar labeled VORTEX rotates half an inch when nobody brags."
    }
  };

  const NPCS = {
    bigSal: {
      name: "Big Sal Pagerpants",
      aliases: ["sal", "big sal", "pagerpants"],
      location: "orangePlaza",
      personality: "Huge laugh, tiny pager screws, a heart like a payphone at sunset.",
      funny: "If it beeps, it weeps.",
      clue: "His lost pager points toward Newport hype territory.",
      topics: {
        vortex: "Sal lowers his voice. 'Vortex ain't about having the loudest jar. It is about knowing when the room goes quiet.'",
        pager: "He pats six empty belt clips. 'My Destiny Pager chirps when somebody lies. Last beep came from Newport.'"
      }
    },
    gbsGabe: {
      name: "GBS Member Gabe Goodsignal",
      aliases: ["gabe", "gbs gabe", "goodsignal", "gbs member"],
      location: "orangePlaza",
      gbs: true,
      gift: "ceremonialBong",
      personality: "An angelic parking-lot helper with a halo made of pager light and zero interest in seeing you spiral.",
      funny: "Good buddies do not gatekeep the good laugh.",
      clue: "Gabe says the GBS code is simple: help the player get their head right, never make the world meaner.",
      topics: {
        gbs: "Gabe grins. 'GBS means Good Buddy System. We only do good things. We hand out helpful artifacts, terrible jokes, and emergency perspective.'",
        bong: "Gabe says, 'The bong is ceremonial and fictional. Use SMOKE BONG when your Vibe needs a reset and the story needs a giggle.'",
        vortex: "Gabe taps your pager. 'Vortex likes people who can laugh without turning the room into a competition.'"
      }
    },
    gbsSunny: {
      name: "GBS Member Sunny Screwdrive",
      aliases: ["sunny", "gbs sunny", "screwdrive", "sonic screwdriver"],
      location: "santaAnaMarket",
      gbs: true,
      gift: "sonicScrewdriver",
      personality: "A radiant swap-meet tinkerer who fixes jammed plot doors and refuses to let VHS tracking errors win.",
      funny: "If it buzzes, hum back kindly.",
      clue: "Sunny's sonic screwdriver can stabilize weirdness, tune a VHS tracking error, and make impossible locks feel listened to.",
      topics: {
        gbs: "Sunny salutes with the Sonic Screwdriver. 'GBS Members are the scene's helper angels. No scams, no pressure, just better jokes and brighter exits.'",
        screwdriver: "Sunny says, 'Point it at stuck story energy. It is not a real tool, it is a narrative permission slip.'",
        vortex: "Sunny says, 'The Vortex signal is cleanest after the static admits it was lonely.'"
      }
    },
    gbsMarta: {
      name: "GBS Member Marta Moonlaugh",
      aliases: ["marta", "gbs marta", "moonlaugh", "garden angel"],
      location: "missionSecrets",
      gbs: true,
      gift: "abstractGardenCharm",
      personality: "A cul-de-sac guardian angel with a laugh like wind chimes and a clipboard labeled KINDNESS ONLY.",
      funny: "Your imaginary garden needs jokes, not instructions.",
      clue: "Marta helps your abstract vibe garden sparkle. She gives no real growing advice; just patience, music, and emotional mulch.",
      topics: {
        gbs: "Marta says, 'Good Buddy System. We help your head, your heart, and your purely fictional garden project.'",
        garden: "Marta points at a lawn that may be a metaphor. 'Use TEND GARDEN. Feed it laughter. Let it teach you patience.'",
        vortex: "Marta says, 'A legend grows best in people who do not yank on it every five minutes.'"
      }
    },
    gbsLumen: {
      name: "GBS Member Lumen Laughtrack",
      aliases: ["lumen", "gbs lumen", "laughtrack", "laugh track"],
      location: "velvetGarage",
      gbs: true,
      gift: "laughTrackCassette",
      personality: "A garage-lounge angel who arrives exactly when the room starts taking itself too seriously.",
      funny: "The universe has timing. So should your bit.",
      clue: "Lumen can turn awkward silence into Vibe, but only if you are brave enough to be sincere.",
      topics: {
        gbs: "Lumen says, 'GBS Members do good, give gifts, and remind legends to stay generous.'",
        laugh: "Lumen holds up the cassette. 'When the screen flickers, laugh with it. That is how you know the weirdness engine is alive.'",
        vortex: "Lumen says, 'Vortex is funnier when shared. So are most miracles.'"
      }
    },
    mallPretzelMystic: {
      name: "The Mall Pretzel Mystic",
      aliases: ["pretzel mystic", "mystic", "pretzel"],
      location: "orangePlaza",
      personality: "Salt-dusted, serene, and impossible to surprise.",
      funny: "A pretzel is just a knot that found meaning.",
      clue: "Give a pretzel to someone who has forgotten lunch and the map opens.",
      topics: {
        vortex: "The Mystic twists dough into a spiral. 'Everybody wants the center. Few respect the twist.'",
        fountain: "He points south with tongs. 'The fountain speaks in wet riddles. Bring it a map, not an ego.'"
      }
    },
    rita: {
      name: "Rita Receipt Queen",
      aliases: ["rita", "receipt queen", "queen"],
      location: "anaheimSwap",
      personality: "Mathematical, merciless, and secretly fair.",
      funny: "Itemize your destiny.",
      clue: "A cursed coupon can beat her bargain duel if you treat it like a poem, not a discount.",
      topics: {
        coupon: "Rita smiles without mercy. 'A coupon is a tiny contract with chaos.'",
        vortex: "She taps a calculator. 'Hype has a markup. Quality has a memory.'"
      }
    },
    swapMeetWizard: {
      name: "The Swap Meet Wizard",
      aliases: ["wizard", "swap wizard", "meet wizard"],
      location: "anaheimSwap",
      personality: "Wears a cape made of old band shirts and speaks only in almost-useful advice.",
      funny: "All bargains are spells with lint on them.",
      clue: "He knows the Thomas Guide page is not missing. It is hiding from boring drivers.",
      topics: {
        map: "The Wizard whispers, 'A Thomas Guide does not show where roads are. It shows where stories got lost.'",
        resin: "He points east, then north, then at your shoes. 'The Library appears after your route stops being practical.'"
      }
    },
    dave: {
      name: "Dave from Fluorescent Roots",
      aliases: ["dave", "fluorescent dave"],
      location: "fluorescentRoots",
      personality: "Helpful, exhausted, and spiritually pinned under paperwork.",
      funny: "Please do not make the receipt louder.",
      clue: "The receipt feud is solved by matching a future receipt with a cursed coupon.",
      topics: {
        receipt: "Dave whispers, 'It is dated tomorrow. I am afraid to close the register.'",
        vortex: "Dave looks at the ceiling lights. 'Vortex is what people say when they run out of adjectives and start being honest.'"
      }
    },
    vhsRandy: {
      name: "VHS Randy",
      aliases: ["randy", "vhs randy"],
      location: "rewindOrDie",
      personality: "Nervous, sincere, and pursued by late fees from other timelines.",
      funny: "Rewind, repent, repeat.",
      clue: "Play the suspicious tape here, where the tracking lines can be supervised.",
      topics: {
        tape: "Randy points at the horror shelf. 'That tape recorded a strain review over an Apollo 13 documentary. That is not normal retail behavior.'",
        vortex: "He swallows. 'The tape says Vortex is not rare because it is hidden. It is hidden because people keep asking the wrong question.'"
      }
    },
    tacoOracle: {
      name: "The Taco Oracle",
      aliases: ["oracle", "taco oracle", "taco"],
      location: "tacoStand",
      personality: "Silent, cosmic, and very strict about napkin folding.",
      funny: "The salsa has spoken sideways.",
      clue: "Three strange offerings unlock the salsa cipher: token, pretzel, skeleton hand.",
      topics: {
        prophecy: "The Oracle slides over a napkin: THREE THINGS, THEN THE FOUNTAIN.",
        vortex: "The salsa forms a spiral, then a question mark, then what might be a tiny minivan."
      }
    },
    brenda: {
      name: "Brenda of the Broken Bong",
      aliases: ["brenda", "broken bong brenda"],
      location: "huntingtonWeirds",
      personality: "Deadpan repair poet with a thousand-yard stare from retail.",
      funny: "Everything breaks. Some stuff gets funnier.",
      clue: "Her missing ceremonial glass piece is lost in Laguna Fog.",
      topics: {
        glass: "Brenda says, 'It is ceremonial. Decorative. Emotionally load-bearing. Find the stem and I will open a door for you.'",
        vortex: "She shrugs. 'Legend is repair. Somebody broke a memory and everyone keeps passing the shiny pieces around.'"
      }
    },
    oldManResinbeard: {
      name: "Old Man Resinbeard",
      aliases: ["resinbeard", "old man", "old man resinbeard"],
      location: "lagunaFog",
      personality: "Cranky, tender, and allergic to empty hype.",
      funny: "I have forgotten better jars than Chad has photographed.",
      clue: "He tests whether you know taste from marketing noise.",
      topics: {
        hype: "Resinbeard squints at you like you just called mids exotic. 'When I ask, answer with the thing hype cannot fake.'",
        vortex: "He points into the fog. 'Vortex is not the loudest. It is the one that leaves a clean signal after the room stops bragging.'"
      }
    },
    fountainWhisperer: {
      name: "The Fountain Valley Whisperer",
      aliases: ["whisperer", "fountain whisperer"],
      location: "fountainValley",
      personality: "Listens to municipal water like it is jazz.",
      funny: "The fountain does not mumble. You lack chlorine fluency.",
      clue: "Use the Thomas Guide here after receiving the salsa cipher.",
      topics: {
        fountain: "The Whisperer nods. 'It says, Not all gas is fuel, traveler. Classic fountain. Very mid-period.'",
        vortex: "He cups a hand to the water. 'It says Vortex is north of wanting and east of showing off. Also the filter needs service.'"
      }
    },
    beeperProphet: {
      name: "The Beeper Prophet",
      aliases: ["prophet", "beeper prophet"],
      location: "fountainValley",
      personality: "Numbers monk, callback mystic, terrifyingly gentle.",
      funny: "143 means beware the beanbag.",
      clue: "Checking your pager after meeting him may reveal the hangar code.",
      topics: {
        pager: "The Prophet holds up a decoder wheel. 'A beep is a knock from a tiny future.'",
        blimp: "He chants, '7-1-4. 9-6. V-T-X. The hangar hums for those who listen cheap.'"
      }
    },
    blimpHermit: {
      name: "The Blimp Hangar Hermit",
      aliases: ["hermit", "blimp hermit", "hangar hermit"],
      location: "tustinHangar",
      personality: "Lives in echoes and considers plywood a spiritual teacher.",
      funny: "The hangar is not empty. It is dramatically available.",
      clue: "A lucky lighter reveals writing in the hangar shadows.",
      topics: {
        code: "The Hermit taps the wall. 'The numbers are not coordinates. They are permission to stop pretending you are not curious.'",
        vortex: "He smiles. 'Every legend needs a room. Every room needs a door. Every door hates tourists.'"
      }
    },
    uncleStatic: {
      name: "Uncle Static",
      aliases: ["static", "uncle static", "uncle"],
      location: "fullertonCatacombs",
      personality: "Boombox uncle, garage philosopher, patron saint of hiss.",
      funny: "The hiss is where the truth lives.",
      clue: "His mixtape opens more doors than a fake VIP bracelet.",
      topics: {
        mixtape: "Uncle Static says, 'A good tape has a beginning, a middle, and one track that makes a couch levitate emotionally.'",
        velvet: "He points west. 'The Velvet Garage wants a mixtape, a flannel, and a story that does not smell like marketing.'"
      }
    },
    tammy: {
      name: "Tammy Two-Terps",
      aliases: ["tammy", "two terps", "tammy two terps"],
      location: "velvetGarage",
      personality: "Theatrical, exacting, and incapable of under-describing a smell.",
      funny: "I smell plot development.",
      clue: "She says the Vortex Keeper respects patience more than volume.",
      topics: {
        vortex: "Tammy inhales the room. 'Vortex smells like electricity, orange peel, and somebody finally telling the truth.'",
        garage: "She says, 'People come here to be seen. The good ones learn to listen first.'"
      }
    },
    djResinScratch: {
      name: "DJ Resin Scratch",
      aliases: ["dj", "resin scratch", "dj resin"],
      location: "velvetGarage",
      personality: "Turntable cryptid with an ear for sincerity.",
      funny: "No story, no setlist.",
      clue: "Velvet entry requires the Static Mixtape, Flannel of Confidence, and a non-boring reason.",
      topics: {
        audition: "DJ Resin Scratch taps the deck. 'Play me static. Wear something honest. Tell me why the legend matters after the hype dies.'",
        vortex: "The DJ says, 'The beat drops when you stop trying to own the song.'"
      }
    },
    officerMildlyConcerned: {
      name: "Officer Mildly Concerned",
      aliases: ["officer", "mildly concerned", "concerned"],
      location: "newportLot",
      personality: "Cartoonishly polite safety officer who mostly wants everyone hydrated.",
      funny: "Everybody stop sprinting indoors, even outdoors.",
      clue: "He saw a pager case skitter under a Newport bench.",
      topics: {
        pager: "He points at a bench. 'A device chirped under there. I asked if it needed assistance. It lied.'",
        vortex: "He adjusts a reflective sticker. 'Legends should have emergency exits and responsible hydration.'"
      }
    },
    newportChad: {
      name: "Newport Chad the Third",
      aliases: ["chad", "newport chad"],
      location: "newportLot",
      personality: "A hype man in boat shoes, selling exclusivity as a weather pattern.",
      funny: "My aura is invite-only.",
      clue: "He is a walking warning about mistaking scarcity for quality.",
      topics: {
        hype: "Chad says, 'If fewer people can have it, it is automatically better.' Somewhere, Resinbeard sneezes angrily.",
        vortex: "Chad claims his cousin smelled Vortex once and got sponsored by a watch brand. This is almost certainly false."
      }
    },
    catalinaCloneWitch: {
      name: "Catalina Clone Witch",
      aliases: ["clone witch", "catalina", "witch"],
      location: "costaMirage",
      personality: "Beachy, cryptic, ruthless about bad labels.",
      funny: "Names have consequences, babe.",
      clue: "A nameless label is a warning: do not trust loud claims with weak handwriting.",
      topics: {
        label: "She says, 'A label without a name is not mysterious. It is unemployed.'",
        vortex: "She draws a spiral in sunscreen. 'Vortex keeps its name because it earned it.'"
      }
    },
    profSkunkleton: {
      name: "Professor Skunkleton",
      aliases: ["professor", "skunkleton", "prof"],
      location: "resinLibrary",
      personality: "Scholarly skeleton energy, chalk dust, kind eyes, impossible cardigan.",
      funny: "Class, please sniff metaphorically.",
      clue: "He insists that Vortex is an archive of choices, not a trophy.",
      topics: {
        library: "The professor says, 'Every jar here is a story preserved in amber and argument.'",
        vortex: "He points to the Keeper. 'The final question has no market answer.'"
      }
    },
    vortexKeeper: {
      name: "The Vortex Keeper",
      aliases: ["keeper", "vortex keeper"],
      location: "resinLibrary",
      personality: "Quiet, amused, and older than everyone's best rumor.",
      funny: "If you came for bragging rights, the door is behind you.",
      clue: "The final answer is about signal, patience, taste, intent, or friendship. Not ownership.",
      topics: {
        question: "The Keeper asks, 'What remains when the hype burns off?'",
        vortex: "The Keeper rests one hand near the jar. 'Vortex does not complete the legend. It reveals what you brought with you.'"
      }
    }
  };

  const QUESTS = {
    missingPager: {
      title: "The Missing Pager of Destiny",
      npc: "Big Sal Pagerpants",
      objective: "Recover Big Sal's pager from the Newport Parking Lot of Destiny.",
      reward: { rep: 2, cred: 1, vibe: 1, items: ["cardFragment"] },
      complete: "Big Sal clips the pager to his belt. It beeps once at Newport Chad and everyone nods like justice happened."
    },
    skunkTape: {
      title: "The VHS Tape That Smells Like Skunk",
      npc: "VHS Randy",
      objective: "Use the suspicious VHS at Rewind or Die.",
      reward: { rep: 2, cred: 1, vibe: 1, items: ["cardFragment", "vhsReceipt"] },
      complete: "The VHS rewinds itself. Somewhere, a rental clerk gets nervous. Randy writes down the tracking-line clue with shaking hands."
    },
    tacoProphecy: {
      title: "Taco Oracle's Three-Part Prophecy",
      npc: "The Taco Oracle",
      objective: "Bring the Taco Token, Mall Pretzel, and Plastic Skeleton Hand to the Taco Oracle.",
      reward: { rep: 2, cred: 2, vibe: 1, items: ["salsaCipher"] },
      complete: "The Oracle arranges the offerings. The salsa forms a spiral, then the word FOUNTAIN, then a tiny disappointed face."
    },
    receiptWar: {
      title: "The Hydro Shop Receipt War",
      npc: "Dave from Fluorescent Roots",
      objective: "Settle the future receipt feud with the Hydro Shop Receipt and Cursed Coupon.",
      reward: { rep: 2, cred: 1, items: ["cardFragment"] },
      complete: "Dave staples the future to the coupon. Time exhales under fluorescent lighting."
    },
    brendaBlues: {
      title: "Brenda's Broken Bong Blues",
      npc: "Brenda of the Broken Bong",
      objective: "Return the Broken Bong Stem from Laguna Fog to Brenda.",
      reward: { rep: 1, cred: 1, vibe: 1, items: ["velvetGarageKey"] },
      complete: "Brenda repairs the harmless ceremonial relic, stares at it, and says, 'That'll open a door.'"
    },
    swapDuel: {
      title: "The Swap Meet Bargain Duel",
      npc: "Rita Receipt Queen",
      objective: "Trade the Cursed Coupon to Rita and survive her arithmetic.",
      reward: { rep: 2, cred: 2, items: ["thomasGuide"] },
      complete: "Rita studies the coupon, laughs once, and awards you the Thomas Guide like a judge granting custody of a freeway."
    },
    fountainVortex: {
      title: "The Fountain That Whispers Vortex",
      npc: "The Fountain Valley Whisperer",
      objective: "Use the Thomas Guide at the whispering fountain after gaining the Salsa Cipher.",
      reward: { rep: 2, cred: 1, vibe: 1, items: ["cardFragment"] },
      complete: "The fountain whispers, 'Not all gas is fuel, traveler.' The map folds itself to reveal a library-shaped absence."
    },
    blimpSecret: {
      title: "The Blimp Hangar Secret",
      npc: "The Blimp Hangar Hermit",
      objective: "Use the Lucky Lighter inside the Tustin Blimp Hangar.",
      reward: { rep: 2, cred: 1, vibe: 1, items: ["blimpCode"] },
      complete: "Cheap flame reveals hidden writing: VORTEX OPENS FOR THE PATIENT, NOT THE LOUD."
    },
    velvetAudition: {
      title: "The Velvet Garage Audition",
      npc: "DJ Resin Scratch",
      objective: "Use the Static Mixtape at the Velvet Garage while carrying the Flannel of Confidence.",
      reward: { rep: 2, cred: 2, vibe: 1, items: ["resinBookmark"] },
      complete: "The mixtape hisses, the flannel glows with social courage, and the couch accepts you as scene-adjacent family."
    },
    libraryCard: {
      title: "The Resin Library Card",
      npc: "Professor Skunkleton",
      objective: "Combine three Resin Library Card Fragments.",
      reward: { rep: 1, cred: 1, items: ["libraryCard"] },
      complete: "The fragments click together with a tiny librarian cough. You now hold a card that smells like old zines and impossible citrus."
    },
    hypeTrial: {
      title: "The Great Hype Trial",
      npc: "Old Man Resinbeard",
      objective: "Bring the Mystery Jar, read the zine, and answer Resinbeard's question about hype.",
      reward: { rep: 3, cred: 1, vibe: 2 },
      complete: "Resinbeard nods. 'You heard the signal under the sales pitch. Maybe you are not hopeless.'"
    },
    finalQuestion: {
      title: "The Vortex Keeper's Final Question",
      npc: "The Vortex Keeper",
      objective: "Enter the Resin Library and answer what remains when hype burns off.",
      reward: { rep: 5, cred: 5, vibe: 5, items: ["vortex"] },
      complete: "The Keeper smiles. The jar opens. VORTEX does not shout. It hums."
    }
  };

  const CLUES = {
    zineSignal: "The zine says the final answer is not loud: signal, taste, patience, intent, friendship.",
    pagerNewport: "Big Sal's pager clue points to Newport: bench, Chad, lies.",
    tacoFountain: "The Taco Oracle's salsa says the fountain needs map plus sauce.",
    fountainLibrary: "The Fountain Valley fountain reveals a library-shaped absence on the Thomas Guide.",
    blimpPatience: "The blimp hangar writing says Vortex opens for the patient, not the loud.",
    velvetStory: "The Velvet Garage wants a mixtape, honest flannel, and a story instead of a customer.",
    resinHype: "Old Man Resinbeard says hype burns off; what remains is the signal.",
    gbsGood: "GBS Members are helper angels: they only do good, give gifts, and keep the scene kind.",
    bongVibe: "The GBS Ceremonial Bong is a fictional vibe reset. It makes jokes better and pressure smaller.",
    sonicStatic: "The Sonic Screwdriver can stabilize stuck story weirdness and VHS tracking errors.",
    gardenPatience: "The abstract garden is pure metaphor: laughter, patience, sparkle, no real grow instructions.",
    finalChoice: "The final Vortex choice is not about possession. Keep, share, preserve, or chase the next myth."
  };

  const ENDINGS = {
    trueVortex: {
      title: "TRUE VORTEX ENDING",
      text: "You share VORTEX. Not as a flex, not as a transaction, not as a trophy, but as a story passed hand to hand with care. The room gets quieter, then warmer. Everyone smells something different: oranges, electricity, a garage show they almost forgot, a friend who stayed late. The Keeper nods. You finally understand the clean signal: legends are best when they make people more generous."
    },
    hypeVictim: {
      title: "HYPE VICTIM ENDING",
      text: "You keep VORTEX like a crown and immediately start describing it too loudly. Newport Chad appears from nowhere with a velvet rope and a terrible grin. The jar smells less electric. Your pager flashes: YOU FOUND THE MYTH AND MISSED THE POINT. Still, endings are not prisons. Reset, reload, or carry the lesson into another run."
    },
    tacoOracle: {
      title: "TACO ORACLE ENDING",
      text: "You trust the taco. The Oracle wraps VORTEX in foil, cuts it in half, and the salsa draws a spiral so beautiful the fountain starts crying municipal tears. You do not own the legend; you eat lunch beside it. The final truth arrives warm: sometimes enlightenment has onions."
    },
    resinHermit: {
      title: "RESIN LIBRARY HERMIT ENDING",
      text: "You preserve VORTEX in the Resin Library. Years pass in amber light. You become the person who dusts the labels, protects the stories, and tells impatient seekers to sit down and listen first. The jar remains unopened some days, and somehow that makes it stronger."
    },
    pagerGhost: {
      title: "PAGER GHOST ENDING",
      text: "You chase the next myth before the first one finishes echoing. Your pager rings from inside your own pocket, then from a payphone, then from a VHS case, then from 1996 itself. You become a rumor with a belt clip: not dead, exactly, but always almost arriving. The next myth beeps. You follow."
    }
  };

  const WEIRDNESS_LINES = {
    low: [
      "The screen steadies. Orange County briefly behaves like a place with zoning laws.",
      "Your Vibe is low enough that even the payphones speak in indoor voices.",
      "A VHS tracking line crawls across your thoughts, then apologizes."
    ],
    mid: [
      "The terminal phosphor shivers like a garage amp before the first chord.",
      "Somewhere nearby, a Thomas Guide page turns itself to grid 714.",
      "Your pager coughs up a tiny burst of static that smells like lime soda."
    ],
    high: [
      "Reality gets extra saturated. Every strip mall sign looks like it knows a secret handshake.",
      "A payphone cord curls into a halo, then pretends it was stretching.",
      "The VHS tracking errors align into the words YOU ARE GETTING WARM."
    ],
    cosmic: [
      "The CRT glow bends around you like Orange County is being rendered by a haunted lava lamp.",
      "Every pager in a three-mile radius beeps one syllable of your name.",
      "For one second, the Thomas Guide shows not roads, but emotional shortcuts."
    ]
  };

  const RANDOM_EVENTS = [
    { text: "A raccoon wearing Oakleys challenges you to a staring contest. You blink first, but respectfully.", vibe: 1 },
    { text: "A pager beeps from inside a sealed VHS case. The case refuses to elaborate.", cred: 1 },
    { text: "A guy in JNCO jeans offers you a trade involving a cursed coupon, a ska flyer, and a moral lesson. You escape with your pockets intact.", vibe: -1 },
    { text: "A mall security guard asks if your aura has a receipt. You produce confidence. It scans as store credit.", rep: 1 },
    { text: "The Taco Oracle appears in a rearview mirror. You are not in a car.", vibe: 1 },
    { text: "A mystery jar smells like pineapple, lime cleaner, carpeted van seats, and bad decisions. You learn nothing, but with style.", cred: 1 },
    { text: "A lowrider full of philosophers asks you to define 'legendary.' You say, 'the story that survives the parking lot.' They applaud softly.", rep: 1 },
    { text: "A clone label blows across the parking lot like a prophecy and sticks to your shoe.", item: "cloneLabel" },
    { text: "The Blimp Hangar hums your name from several miles away. Your pager gets jealous.", vibe: -1 },
    { text: "A rival hype man tries to convince everyone his oregano is 'pre-legendary.' Nobody is impressed. Even the curb seems tired.", rep: 1 },
    { text: "A payphone rings. When you answer, it whispers, 'Not every route is a road.' Then it charges you emotionally.", vibe: 1 },
    { text: "A bootleg zine page slaps against your face and reviews your posture. Three stars.", item: "zineStapler" },
    { text: "A beach parking meter prints a fortune: YOU WILL SOON CONFUSE VALUE WITH VOLUME. Rude, but useful.", cred: 1 },
    { text: "A cassette tape unspools across the sidewalk spelling LISTEN FIRST.", vibe: 1 },
    { text: "A man in a No Fear shirt asks if you are 'Vortex-ready.' You ask if anyone ever is. He walks away changed.", rep: 1 },
    { text: "A fountain penny lands heads-up in your path, then flips itself to tails for drama.", item: "fountainPenny" },
    { text: "A coupon troll appears, reads fine print at you, and disappears before the verb arrives.", vibe: -1 },
    { text: "A garage band practices one chord so sincerely that nearby pigeons learn regret.", cred: 1 },
    { text: "A laminated flyer says THE RESIN LIBRARY IS CLOSED TO CUSTOMERS, OPEN TO WITNESSES.", rep: 1 },
    { text: "Your pager vibrates in Morse-adjacent nonsense. It translates to: DRINK WATER, TRUST LESS HYPE.", vibe: 1 },
    { text: "Newport Chad drives by and says the word 'exclusive' seven times. Your Vibe takes psychic sun damage.", vibe: -1 },
    { text: "A woman at a taco table ranks clouds by mouthfeel. She is not wrong.", cred: 1 },
    { text: "Static from a car stereo briefly becomes your grandmother's advice: 'Do not let loud people price your joy.'", vibe: 1 },
    { text: "A cracked lava lamp in a shop window forms a spiral, then a thumbs-up, then what appears to be tax advice.", item: "lavaLampBulb" },
    { text: "Two cousins argue whether Vortex is uplifting, electric, euphoric, or just good lighting. You leave before consensus harms anyone.", rep: 1 },
    { text: "A mall pretzel cart squeaks past with no operator. It smells like destiny and butter.", item: "pretzelBlessing" },
    { text: "A flyer for The Velvet Garage sticks to your shirt. The flyer has standards.", cred: 1 },
    { text: "A payphone cord curls into a question mark. You answer by not bragging. The cord approves.", vibe: 1 },
    { text: "A clone witch on a bicycle shouts, 'Bad labels make bad legends!' and vanishes into fog.", rep: 1 },
    { text: "Someone has written VORTEX? on the sidewalk in chalk. Beneath it: MAYBE ASK WHY.", cred: 1 },
    { text: "A citrus sticker appears on your sleeve. It says I SAW THE HYPE AND SURVIVED.", item: "citrusSticker" },
    { text: "A rental tape falls from the sky, lands in a bush, rewinds itself, and refuses comment.", vibe: 1 }
  ];

  const HELP_TEXT = `Commands:
LOOK / LOOK AROUND - describe your location.
GO NORTH / GO TACO / TRAVEL REWIND - move by direction or place name.
MAP - show discovered places and exits.
TALK [NPC] - speak with someone nearby.
ASK [NPC] ABOUT [TOPIC] - dig for clues.
TAKE [ITEM] - pick up a strange object.
USE [ITEM] - try an item in the current scene.
SMOKE BONG - use the fictional GBS Ceremonial Bong for a surreal vibe reset.
TEND GARDEN - nurture your abstract vibe garden with laughter and patience.
GIVE [ITEM] / TRADE [ITEM] - barter safe fictional artifacts.
READ ZINE / CHECK PAGER / SMELL JAR - special story commands.
CLUES / JOURNAL - review discovered clues.
RELATIONSHIPS - see who you helped, impressed, confused, or annoyed.
ENDINGS - show endings discovered this browser run.
INVENTORY or INV - show your pockets.
STATUS / OBJECTIVE - show current progress.
SAVE / LOAD / RESET - local browser save commands.
Secret commands exist. Some are ridiculous. Some are doors.

Examples:
go north
talk sal
ask resinbeard about hype
take suspicious vhs
use static mixtape
trade cursed coupon
combine fragments
answer signal
choose share`;

  let state;
  let history = [];
  let historyIndex = 0;
  let els = {};

  function createState() {
    const locationItems = {};
    Object.entries(LOCATIONS).forEach(([id, loc]) => {
      locationItems[id] = [...loc.items];
    });
    return {
      location: "orangePlaza",
      inventory: { crackedPager: 1, bootlegZine: 1, payphoneQuarter: 1 },
      reputation: 0,
      cred: 0,
      vibe: 7,
      completed: [],
      flags: {
        zineRead: false,
        missingPagerStarted: false,
        vhsStarted: false,
        tacoStarted: false,
        receiptStarted: false,
        brendaStarted: false,
        swapStarted: false,
        fountainStarted: false,
        blimpStarted: false,
        velvetStarted: false,
        hypeQuestion: false,
        finalQuestion: false,
        finalChoicePending: false,
        hypeVictimWarned: false,
        resinRevealed: false
      },
      clues: [],
      relationships: {},
      garden: { sparkle: 0, laughter: 0, patience: 0 },
      endingsSeen: [],
      ending: null,
      discovered: ["orangePlaza"],
      visited: {},
      locationItems,
      traded: [],
      log: [],
      turn: 0,
      won: false
    };
  }

  function init() {
    els = {
      log: document.getElementById("gameLog"),
      form: document.getElementById("commandForm"),
      input: document.getElementById("commandInput"),
      sideLocation: document.getElementById("sideLocation"),
      sideReputation: document.getElementById("sideReputation"),
      sideCred: document.getElementById("sideCred"),
      sideVibe: document.getElementById("sideVibe"),
      sideObjective: document.getElementById("sideObjective"),
      sideInventory: document.getElementById("sideInventory"),
      sideNotes: document.getElementById("sideNotes")
    };

    state = createState();
    bindEvents();
    startIntro();
    updateUI();
  }

  function bindEvents() {
    els.form.addEventListener("submit", (event) => {
      event.preventDefault();
      const raw = els.input.value.trim();
      els.input.value = "";
      runCommand(raw);
    });

    els.input.addEventListener("keydown", (event) => {
      if (event.key === "ArrowUp") {
        event.preventDefault();
        if (history.length) {
          historyIndex = Math.max(0, historyIndex - 1);
          els.input.value = history[historyIndex] || "";
        }
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        if (history.length) {
          historyIndex = Math.min(history.length, historyIndex + 1);
          els.input.value = history[historyIndex] || "";
        }
      }
    });

    document.querySelectorAll("[data-command]").forEach((button) => {
      button.addEventListener("click", () => {
        const command = button.getAttribute("data-command");
        if (command === "talk") {
          const locals = getLocalNpcs();
          runCommand(locals.length ? `talk ${NPCS[locals[0]].name}` : "talk");
        } else if (command === "travel") {
          runCommand("map");
        } else if (command === "use") {
          runCommand("use");
        } else {
          runCommand(command);
        }
        els.input.focus();
      });
    });
  }

  function startIntro() {
    clearLog();
    write("VORTEX COUNTY: ORANGE COUNTY 1996", "system");
    write("A retro text adventure about rumor, taste, friendship, fake strain mythology, and one legendary jar.");
    write("Safety note: this is fictional comedy. The game uses abstract reputation, cred tokens, and weird artifacts. It gives no real-world buying, selling, growing, transporting, hiding, distribution, legal evasion, or operational advice.");
    write("You begin broke, odd, and pager-equipped. Somewhere in Orange County, the legendary strain VORTEX waits in the Resin Library. People say it smells so electric that strangers remember dreams from other people's childhoods.");
    write("Your mission: earn enough reputation, cred tokens, clues, and actual character to reach it. Helpful GBS Members are out there too: weird little scene angels who give gifts, make you laugh, and help your head get right.");
    write("Type HELP if the terminal starts acting like a haunted mall kiosk.");
    look(true);
  }

  function runCommand(raw) {
    if (!raw) {
      write("The cursor blinks with judgment. Type something, even if it is a terrible idea.");
      return;
    }

    history.push(raw);
    history = history.slice(-50);
    historyIndex = history.length;
    write(`> ${raw}`, "command");

    const result = handleCommand(raw);
    if (result) write(result, isDramatic(result) ? "effect" : "");
    state.turn += 1;
    updateUI();
  }

  function handleCommand(raw) {
    const text = normalize(raw);
    const directionAliases = { n: "north", s: "south", e: "east", w: "west", north: "north", south: "south", east: "east", west: "west" };

    if (text === "help" || text === "?") return HELP_TEXT;
    if (text === "save") return saveGame();
    if (text === "load") return loadGame();
    if (text === "reset") return "Type RESET CONFIRM to wipe this browser save and begin again. The terminal believes in consent.";
    if (text === "reset confirm") return resetGame();
    if (["status", "stats", "scene status", "how am i"].includes(text)) return statusText();
    if (text === "objective" || text === "goal") return objectiveText();
    if (["map", "routes", "where can i go", "show map"].includes(text)) return mapText();
    if (["journal", "clue journal", "clues", "clue", "notes"].includes(text)) return clueJournalText();
    if (["relationships", "relationship", "friends", "npc status"].includes(text)) return relationshipsText();
    if (["endings", "ending", "ending list"].includes(text)) return endingsText();
    if (["inventory", "inv", "i", "pockets", "show inventory", "check pockets"].includes(text)) return inventoryText();
    if (["look", "l", "look around", "where am i", "inspect room", "examine room"].includes(text)) return look(false);
    if (["exits", "travel", "go", "drive", "walk", "directions"].includes(text)) return exitsText();
    if (directionAliases[text]) return travel(directionAliases[text]);
    if (["explore", "search", "snoop", "investigate", "poke around", "wander"].includes(text)) return explore();
    if (text === "check pager" || text === "use pager" || text === "check cracked pager" || text === "beep pager") return checkPager();
    if (text === "read zine" || text === "read bootleg zine" || text === "use zine") return readZine();
    if (text === "smell jar" || text === "smell mystery jar" || text === "smell mystery") return smellJar();
    if (text === "smell vortex" || text === "sniff vortex") return smellVortex();
    if (text === "smoke bong" || text === "smoke from bong" || text === "use bong" || text === "hit bong") return smokeBong();
    if (text === "tend garden" || text === "help grow" || text === "bless grow" || text === "garden" || text === "tend grow") return tendGarden();
    if (text === "trust the taco") return trustTheTaco();
    if (text === "ask pager why") return askPagerWhy();
    if (text === "become legend") return becomeLegend();
    if (text === "lick coupon") return lickCoupon();
    if (text === "stare at fountain") return stareAtFountain();
    if (text === "combine fragments" || text === "combine card fragments" || text === "use fragments") return combineFragments();
    if (text === "choose keep" || text === "keep vortex" || text === "keep it" || text === "keep") return finalChoice("keep");
    if (text === "choose share" || text === "share vortex" || text === "share it" || text === "share") return finalChoice("share");
    if (text === "choose preserve" || text === "preserve vortex" || text === "preserve it" || text === "preserve") return finalChoice("preserve");
    if (text === "choose chase" || text === "chase next myth" || text === "chase myth" || text === "chase") return finalChoice("chase");

    if (text.startsWith("go ") || text.startsWith("travel ") || text.startsWith("drive ") || text.startsWith("walk ") || text.startsWith("head ")) {
      return travel(text.replace(/^(go|travel|drive|walk|head)\s+(to\s+)?/, ""));
    }

    if (text.startsWith("take ") || text.startsWith("get ") || text.startsWith("grab ") || text.startsWith("pick up ")) {
      return takeItem(text.replace(/^(take|get|grab|pick up)\s+/, ""));
    }

    if (text.startsWith("look at ") || text.startsWith("inspect ") || text.startsWith("examine ")) {
      return inspectThing(text.replace(/^(look at|inspect|examine)\s+/, ""));
    }

    if (text === "talk") return talkList();
    if (text.startsWith("talk ") || text.startsWith("speak ") || text.startsWith("chat ")) {
      return talkTo(text.replace(/^(talk|speak|chat)\s+(to\s+|with\s+)?/, ""));
    }

    if (text.startsWith("ask ")) {
      return askNpc(text);
    }

    if (text === "use") return "Use what? Your pockets contain: " + compactInventory() + ". Try USE STATIC MIXTAPE, USE LUCKY LIGHTER, SMOKE BONG, TEND GARDEN, READ ZINE, CHECK PAGER, or SMELL JAR.";
    if (text.startsWith("use ")) {
      return useItem(text.replace(/^use\s+/, "").replace(/\s+on\s+.+$/, ""));
    }

    if (text.startsWith("trade ") || text.startsWith("give ")) {
      return tradeItem(text.replace(/^(trade|give)\s+/, ""));
    }

    if (text.startsWith("sell ")) {
      return "Around here, nobody gets real-world market instructions. The scene runs on safe fictional artifact barter. Try TRADE [weird item] at Anaheim-ish Swap Kingdom.";
    }

    if (text.startsWith("answer ")) {
      return answerQuestion(text.replace(/^answer\s+/, ""));
    }

    return unknownCommand(text);
  }

  function look(silentVisit) {
    const loc = LOCATIONS[state.location];
    const first = !state.visited[state.location];
    state.visited[state.location] = true;
    const lines = [];
    lines.push(first ? loc.first : loc.repeat);
    lines.push(loc.desc);
    const weird = weirdnessLine("look");
    if (weird) lines.push(weird);
    const items = (state.locationItems[state.location] || []).filter(Boolean);
    if (items.length) lines.push("Visible items: " + items.map((id) => ITEMS[id].name).join(", ") + ".");
    const locals = getLocalNpcs();
    if (locals.length) lines.push("People here: " + locals.map((id) => NPCS[id].name).join(", ") + ".");
    lines.push("Exits: " + formatExits(loc) + ".");
    lines.push("Secret texture: " + loc.secrets);
    if (!silentVisit && Math.random() < weirdChance(0.18)) lines.push(applyRandomEncounter());
    return lines.join("\n\n");
  }

  function exitsText() {
    return "Available exits from " + LOCATIONS[state.location].name + ": " + formatExits(LOCATIONS[state.location]) + ".";
  }

  function travel(destinationText) {
    const current = LOCATIONS[state.location];
    let targetId = current.exits[destinationText];
    if (!targetId) {
      targetId = findLocationId(destinationText);
    }
    if (!targetId) {
      return "You attempt this with heroic confidence. Orange County refuses to cooperate. Try MAP for discovered routes.";
    }
    if (!Object.values(current.exits).includes(targetId) && targetId !== state.location) {
      return "That place is not connected from here. The Thomas Guide sighs from another timeline.\n\n" + exitsText();
    }
    if (targetId === "resinLibrary") {
      const gate = resinGateText();
      if (gate) return gate;
    }
    if (targetId === state.location) {
      return "You are already here. This is called commitment, or possibly loitering.";
    }

    state.location = targetId;
    discover(targetId);
    const lines = ["You travel to " + LOCATIONS[targetId].name + "."];
    if (Math.random() < weirdChance(0.38)) lines.push(applyRandomEncounter());
    lines.push(look(true));
    return lines.join("\n\n");
  }

  function resinGateText() {
    if (!state.flags.resinRevealed) {
      return "You head toward the Resin Library, but the road folds into ordinary Orange County. The Library is not on the map yet. The Blimp Hangar and the fountain know more.";
    }
    const missing = [];
    if (!hasItem("libraryCard")) missing.push("a complete Resin Library Card");
    if (!isComplete("fountainVortex")) missing.push("the Fountain Valley Vortex clue");
    if (!isComplete("blimpSecret")) missing.push("the Blimp Hangar secret");
    if (!isComplete("velvetAudition")) missing.push("the Velvet Garage audition");
    if (!isComplete("hypeTrial")) missing.push("Old Man Resinbeard's approval");
    if (state.reputation < 12) missing.push("12 Reputation");
    if (state.cred < 8) missing.push("8 Cred Tokens");
    if (missing.length) {
      return "The route to the Resin Library appears, then rejects your vibe at the velvet threshold. Still needed: " + missing.join(", ") + ".";
    }
    return "";
  }

  function takeItem(itemText) {
    const itemsHere = state.locationItems[state.location] || [];
    const itemId = findItemId(itemText, itemsHere);
    if (!itemId) {
      return "You pat your pockets, check your socks, and interrogate your pager. No such item is waiting here.";
    }
    addItem(itemId, 1);
    state.locationItems[state.location] = itemsHere.filter((id) => id !== itemId);
    return "Taken: " + ITEMS[itemId].name + ".\n" + ITEMS[itemId].desc;
  }

  function talkList() {
    const locals = getLocalNpcs();
    if (!locals.length) return "You address the room. The room considers unionizing.";
    return "People nearby: " + locals.map((id) => NPCS[id].name).join(", ") + ". Try TALK [NAME] or ASK [NAME] ABOUT VORTEX.";
  }

  function talkTo(npcText) {
    const npcId = findNpcId(npcText, getLocalNpcs());
    if (!npcId) {
      return "You start a conversation with the air. The air has no quest hook, but strong boundaries.";
    }
    const npc = NPCS[npcId];
    adjustRelationship(npcId, "curious", 1);
    const lines = [
      npc.name + " - " + npc.personality,
      '"' + npc.funny + '"',
      relationshipLine(npcId),
      npc.clue
    ];
    if (npc.gbs) lines.push(gbsGift(npcId));
    const weird = weirdnessLine("npc");
    if (weird) lines.push(weird);

    const questText = npcQuestInteraction(npcId);
    if (questText) lines.push(questText);
    return lines.join("\n\n");
  }

  function askNpc(rawText) {
    const match = rawText.match(/^ask\s+(.+?)\s+about\s+(.+)$/);
    if (!match) return "Try ASK [NPC] ABOUT [TOPIC]. Example: ASK RESINBEARD ABOUT HYPE.";
    const npcId = findNpcId(match[1], getLocalNpcs());
    if (!npcId) return "That person is not here. Rumor is portable. People less so.";
    const topic = match[2];
    const npc = NPCS[npcId];
    const key = Object.keys(npc.topics).find((k) => topic.includes(k));
    if (!key) {
      adjustRelationship(npcId, "confused", -1);
      return npc.name + " considers the topic and says, 'That is not the useful weird question yet.'\n\n" + relationshipLine(npcId);
    }
    adjustRelationship(npcId, "impressed", 1);
    if (npcId === "oldManResinbeard" && key === "hype") state.flags.hypeQuestion = true;
    if (npcId === "vortexKeeper" && key === "question") state.flags.finalQuestion = true;
    if (npcId === "bigSal" && key === "pager") addClue("pagerNewport");
    if (npcId === "tacoOracle" && key === "prophecy") addClue("tacoFountain");
    if (npcId === "oldManResinbeard" && key === "hype") addClue("resinHype");
    if (npcId === "djResinScratch" && key === "audition") addClue("velvetStory");
    if (npc.gbs) addClue("gbsGood");
    return npc.name + " says:\n\n" + npc.topics[key] + "\n\n" + relationshipLine(npcId);
  }

  function npcQuestInteraction(npcId) {
    if (npcId === "bigSal") {
      state.flags.missingPagerStarted = true;
      if (!isComplete("missingPager") && hasItem("truthPager")) return completeQuest("missingPager", ["truthPager"]);
      if (!isComplete("missingPager")) return "Quest started: " + questLine("missingPager");
    }
    if (npcId === "vhsRandy") {
      state.flags.vhsStarted = true;
      if (!isComplete("skunkTape") && hasItem("suspiciousVhs")) return "Randy points at the player under the counter. Use the Suspicious VHS here before it reviews you back.";
      if (!isComplete("skunkTape")) return "Quest started: " + questLine("skunkTape");
    }
    if (npcId === "tacoOracle") {
      state.flags.tacoStarted = true;
      if (!isComplete("tacoProphecy") && hasItem("tacoToken") && hasItem("mallPretzel") && hasItem("plasticSkeletonHand")) {
        return completeQuest("tacoProphecy", ["tacoToken", "mallPretzel", "plasticSkeletonHand"]);
      }
      if (!isComplete("tacoProphecy")) return "Quest started: " + questLine("tacoProphecy");
    }
    if (npcId === "dave") {
      state.flags.receiptStarted = true;
      if (!isComplete("receiptWar") && hasItem("hydroReceipt") && hasItem("cursedCoupon")) return completeQuest("receiptWar", []);
      if (!isComplete("receiptWar")) return "Quest started: " + questLine("receiptWar");
    }
    if (npcId === "brenda") {
      state.flags.brendaStarted = true;
      if (!isComplete("brendaBlues") && hasItem("brokenBongStem")) return completeQuest("brendaBlues", ["brokenBongStem"]);
      if (!isComplete("brendaBlues")) return "Quest started: " + questLine("brendaBlues");
    }
    if (npcId === "rita") {
      state.flags.swapStarted = true;
      if (!isComplete("swapDuel")) return "Quest started: " + questLine("swapDuel") + "\nTry TRADE CURSED COUPON when you are ready to duel the fine print.";
    }
    if (npcId === "fountainWhisperer") {
      state.flags.fountainStarted = true;
      if (!isComplete("fountainVortex")) return "Quest started: " + questLine("fountainVortex");
    }
    if (npcId === "blimpHermit") {
      state.flags.blimpStarted = true;
      if (!isComplete("blimpSecret")) return "Quest started: " + questLine("blimpSecret");
    }
    if (npcId === "djResinScratch") {
      state.flags.velvetStarted = true;
      if (!isComplete("velvetAudition")) return "Quest started: " + questLine("velvetAudition");
    }
    if (npcId === "oldManResinbeard") {
      if (!isComplete("hypeTrial")) {
        state.flags.hypeQuestion = true;
        return "Quest started: " + questLine("hypeTrial") + "\nHe asks: 'What remains when the hype burns off?' Try ANSWER SIGNAL, ANSWER TASTE, or another honest answer after reading the zine and carrying the Mystery Jar.";
      }
    }
    if (npcId === "profSkunkleton") {
      if (!hasItem("libraryCard")) return "Professor Skunkleton taps the desk. 'Fragments first, legend later. Combine three card fragments.'";
      return "Professor Skunkleton stamps your card with invisible ink and says, 'The Keeper grades intent, not volume.'";
    }
    if (npcId === "vortexKeeper") {
      state.flags.finalQuestion = true;
      if (state.won) return "The Keeper nods toward VORTEX. The prize is yours, but the lesson keeps opening.";
      return "The Vortex Keeper asks: 'What remains when the hype burns off?'";
    }
    return "";
  }

  function useItem(itemText) {
    const itemId = findItemId(itemText, Object.keys(state.inventory).filter((id) => state.inventory[id] > 0));
    if (!itemId) return "You reach for that item and find only lint, courage, and maybe a tortilla chip. No such item.";

    if (itemId === "bootlegZine") return readZine();
    if (itemId === "crackedPager") return checkPager();
    if (itemId === "mysteryJar") return smellJar();
    if (itemId === "cardFragment") return combineFragments();
    if (itemId === "ceremonialBong") return smokeBong();
    if (itemId === "abstractGardenCharm") return tendGarden();
    if (itemId === "sonicScrewdriver") return useSonicScrewdriver();
    if (itemId === "headRightTea") {
      removeItem("headRightTea", 1);
      state.vibe += 2;
      addClue("gbsGood");
      return "You sip Head-Right Tea. The world does not become easier, but it becomes less pointy. +2 Vibe.";
    }
    if (itemId === "laughTrackCassette") {
      state.vibe += 1;
      adjustRelationship("gbsLumen", "helped", 1);
      return "You play the Laugh Track Cassette. A supportive studio audience chuckles from inside 1996. +1 Vibe.";
    }

    if (itemId === "suspiciousVhs" && state.location === "rewindOrDie") {
      if (isComplete("skunkTape")) return "The tape has already confessed. Rewinding it again would be rude to causality.";
      return completeQuest("skunkTape", ["suspiciousVhs"]);
    }

    if (itemId === "luckyLighter" && state.location === "tustinHangar") {
      if (isComplete("blimpSecret")) return "The hidden writing is already visible in your memory: patience beats volume.";
      state.flags.resinRevealed = true;
      addClue("blimpPatience");
      discover("resinLibrary");
      return completeQuest("blimpSecret", []);
    }

    if (itemId === "thomasGuide" && state.location === "fountainValley") {
      if (!hasItem("salsaCipher")) return "You open the Thomas Guide at the fountain. The pages say: NICE MAP, WRONG SAUCE.";
      if (isComplete("fountainVortex")) return "The fountain has already given up its library-shaped secret.";
      state.flags.resinRevealed = true;
      addClue("fountainLibrary");
      discover("resinLibrary");
      return completeQuest("fountainVortex", []);
    }

    if (itemId === "staticMixtape" && state.location === "velvetGarage") {
      if (!hasItem("flannel")) return "The mixtape hisses beautifully, but the door wants a little vulnerable fabric. Bring the Flannel of Confidence.";
      if (isComplete("velvetAudition")) return "The Velvet Garage already accepts you. The couch even saved your dent.";
      addClue("velvetStory");
      return completeQuest("velvetAudition", []);
    }

    if (itemId === "velvetGarageKey" && state.location === "fullertonCatacombs") {
      discover("velvetGarage");
      return "The key opens a vending-machine panel. Behind it: the Velvet Garage, humming like a secret with bass.";
    }

    if ((itemId === "hydroReceipt" || itemId === "cursedCoupon") && state.location === "fluorescentRoots") {
      if (!hasItem("hydroReceipt") || !hasItem("cursedCoupon")) return "Dave needs both the future receipt and the cursed coupon. Paperwork is a two-headed beast.";
      if (isComplete("receiptWar")) return "The receipt war is over. Dave still flinches at printers.";
      return completeQuest("receiptWar", []);
    }

    if (itemId === "brokenBongStem" && state.location === "huntingtonWeirds") {
      if (isComplete("brendaBlues")) return "Brenda already repaired the ceremonial relic. It looks emotionally expensive.";
      return completeQuest("brendaBlues", ["brokenBongStem"]);
    }

    if (itemId === "payphoneQuarter" && state.location === "fountainValley") {
      state.flags.fountainStarted = true;
      return "You drop the quarter into the fountain payphone. It rings itself. A voice says, 'Map plus salsa. Hype minus ego. North of wanting.' Then the line becomes water.";
    }

    return "You use " + ITEMS[itemId].name + ". Orange County observes politely, then declines to transform. Maybe try it somewhere stranger.";
  }

  function tradeItem(tradeText) {
    const cleaned = tradeText.replace(/\s+(to|with)\s+.+$/, "");
    const itemId = findItemId(cleaned, Object.keys(state.inventory).filter((id) => state.inventory[id] > 0));
    if (!itemId) return "You attempt a trade with an item you do not possess. The swap meet applauds the ambition and rejects the math.";

    if (itemId === "cursedCoupon" && state.location === "anaheimSwap") {
      if (isComplete("swapDuel")) return "Rita has already accepted the cursed coupon. It is now in a little frame labeled DO NOT WAKE.";
      return completeQuest("swapDuel", []);
    }

    if (state.location !== "anaheimSwap" && state.location !== "santaAnaMarket") {
      return "This is not the right kind of scene for artifact barter. Try Anaheim-ish Swap Kingdom or Santa Ana Static Market.";
    }
    if (ITEMS[itemId].quest || ITEMS[itemId].trade <= 0) {
      return ITEMS[itemId].name + " feels plot-important. Trading it now would make the story glare at you.";
    }
    const tradeKey = state.location + ":" + itemId;
    if (state.traded.includes(tradeKey)) return "You already traded one of those here. The booth remembers. The booth is petty.";
    state.traded.push(tradeKey);
    removeItem(itemId, 1);
    const gained = ITEMS[itemId].trade;
    state.cred += gained;
    state.reputation += 1;
    return "You barter " + ITEMS[itemId].name + " in a safe, fictional artifact trade. +" + gained + " Cred Token, +1 Reputation. No realistic market knowledge changes hands.";
  }

  function explore() {
    const loc = LOCATIONS[state.location];
    const lines = ["You explore " + loc.name + " with the cautious confidence of someone carrying a zine and one good quarter."];
    if (state.location === "orangePlaza" && !state.flags.payphoneClue) {
      state.flags.payphoneClue = true;
      lines.push("A payphone displays 714-VTX-1996, then clears itself. Your pager vibrates like it just witnessed theater.");
    } else if (state.location === "newportLot" && state.flags.missingPagerStarted && hasItem("truthPager") === false && (state.locationItems.newportLot || []).includes("truthPager")) {
      lines.push("Under a bench, something beeps whenever Newport Chad says 'curated.'");
    } else if (state.location === "resinLibrary") {
      lines.push("The shelves are full of jars labeled with jokes, grief, and handwriting that outlived the people who wrote it.");
    } else {
      lines.push(applyRandomEncounter());
    }
    return lines.join("\n\n");
  }

  function checkPager() {
    const lines = ["The pager vibrates with the confidence of a man who owns three lava lamps."];
    if (state.flags.missingPagerStarted && !isComplete("missingPager")) {
      addClue("pagerNewport");
      lines.push("It flashes: NEWPORT. BENCH. CHAD LIES EVERY 4.6 SECONDS.");
    } else if (state.relationships.beeperProphet && !hasItem("blimpCode")) {
      addClue("blimpPatience");
      lines.push("It flashes: 714 96 VTX. The Beeper Prophet was right. The Tustin hangar is humming in pager numbers.");
      state.flags.blimpStarted = true;
    } else if (state.flags.resinRevealed) {
      lines.push("It flashes: LIBRARY ROUTE ACCEPTED. TRY NOT TO BRAG.");
    } else {
      lines.push("It flashes: READ THE ZINE. LISTEN TO WATER. DISTRUST BOAT SHOES.");
    }
    return lines.join("\n\n");
  }

  function readZine() {
    state.flags.zineRead = true;
    addClue("zineSignal");
    addClue("velvetStory");
    return "You read the Bootleg Breeder Zine.\n\nA centerfold article titled VORTEX: STRAIN OR MIRROR? argues that every legendary jar is half plant, half campfire story. A margin note says: 'The final answer is not loud. Signal. Taste. Patience. Intent. Friendship.'\n\nAnother page says: 'Fountain plus salsa. Hangar plus cheap flame. Three fragments become a card.'";
  }

  function smellJar() {
    if (!hasItem("mysteryJar")) return "You inhale the air with literary seriousness. No Mystery Jar, no revelation.";
    const lines = ["The jar smells like pineapple, lime cleaner, carpeted van seats, and a secret somebody forgot to keep."];
    if (state.location === "lagunaFog" && state.flags.hypeQuestion && state.flags.zineRead && !isComplete("hypeTrial")) {
      addClue("resinHype");
      lines.push("Old Man Resinbeard watches you smell, not brag. That seems important. Try ANSWER SIGNAL, ANSWER TASTE, or another honest answer.");
    } else {
      lines.push("For a second you remember a birthday party that belonged to someone else. Vibe +1.");
      state.vibe += 1;
    }
    return lines.join("\n\n");
  }

  function combineFragments() {
    if (isComplete("libraryCard")) return "Your Resin Library Card is already whole. It hums whenever somebody says 'exclusive.'";
    const count = itemCount("cardFragment");
    if (count < 3) return "You arrange " + count + " card fragment" + (count === 1 ? "" : "s") + ". The pieces judge your optimism. You need three.";
    removeItem("cardFragment", 3);
    return completeQuest("libraryCard", []);
  }

  function answerQuestion(answer) {
    const goodWords = ["signal", "taste", "patience", "intent", "friendship", "character", "memory", "truth", "listen", "quality", "care"];
    const good = goodWords.some((word) => answer.includes(word));

    if (state.flags.finalQuestion && state.location === "resinLibrary") {
      if (!good) {
        state.vibe = Math.max(1, state.vibe - 1);
        return "The Vortex Keeper listens. The room does not punish you, but it does become very quiet. Vibe -1. Try an answer hype cannot fake.";
      }
      if (state.won) return "You already answered. VORTEX rests in your inventory like a small, electric sunrise.";
      const result = completeQuest("finalQuestion", []);
      state.flags.finalChoicePending = true;
      addClue("finalChoice");
      return result + "\n\nThe Keeper opens the jar. VORTEX does not perform. It does not sell itself. It smells like citrus electricity, old carpet, clean laughter, and the exact second you stop needing everyone to know you found it.\n\nNow the real choice arrives.\n\nDo you KEEP VORTEX, SHARE VORTEX, PRESERVE VORTEX, or CHASE THE NEXT MYTH?";
    }

    if (state.flags.hypeQuestion && state.location === "lagunaFog") {
      if (!hasItem("mysteryJar") || !state.flags.zineRead) return "Resinbeard squints. 'Read the zine. Carry the jar. Then answer like you mean it.'";
      if (!good) {
        state.reputation = Math.max(0, state.reputation - 1);
        return "Resinbeard hears your answer and winces. 'That is a bumper sticker wearing sunglasses.' Reputation -1, but he lets you try again.";
      }
      return completeQuest("hypeTrial", []);
    }

    return "You answer the air. The air says, 'Save it for someone with a quest flag.'";
  }

  function finalChoice(choice) {
    if (!state.flags.finalChoicePending && !hasItem("vortex")) {
      return "You make a grand final choice with no VORTEX present. Orange County admires the confidence and files it under foreshadowing.";
    }
    if (state.won) return "That ending has already landed: " + ENDINGS[state.ending]?.title + ". Use RESET CONFIRM or LOAD to chase a different myth.";
    if (choice === "share") return finishEnding("trueVortex");
    if (choice === "keep") return finishEnding("hypeVictim");
    if (choice === "preserve") return finishEnding("resinHermit");
    if (choice === "chase") return finishEnding("pagerGhost");
    return "The Keeper waits. Choose KEEP, SHARE, PRESERVE, or CHASE.";
  }

  function finishEnding(endingId) {
    const ending = ENDINGS[endingId];
    if (!ending) return "The ending slips behind a strip mall and refuses to be categorized.";
    if (state.won) return "That ending has already landed: " + (ENDINGS[state.ending]?.title || "VORTEX COUNTY STATIC") + ". Use RESET CONFIRM or LOAD to chase a different myth.";
    state.won = true;
    state.ending = endingId;
    state.flags.finalChoicePending = false;
    if (!hasItem("vortex")) addItem("vortex", 1);
    if (!state.endingsSeen.includes(endingId)) state.endingsSeen.push(endingId);
    return ending.title + "\n" + ending.text + "\n\nVORTEX COUNTY remembers this ending. Other endings still exist in the static.";
  }

  function completeQuest(questId, removeItems) {
    if (isComplete(questId)) return "Quest already complete: " + QUESTS[questId].title + ". The story remembers.";
    const quest = QUESTS[questId];
    state.completed.push(questId);
    (removeItems || []).forEach((id) => removeItem(id, 1));
    const rewards = quest.reward || {};
    if (rewards.rep) state.reputation += rewards.rep;
    if (rewards.cred) state.cred += rewards.cred;
    if (rewards.vibe) state.vibe += rewards.vibe;
    (rewards.items || []).forEach((id) => addItem(id, 1));
    const npcId = questNpcId(questId);
    if (npcId) adjustRelationship(npcId, "helped", 2);
    addQuestClues(questId);

    const rewardText = [];
    if (rewards.rep) rewardText.push("+" + rewards.rep + " Reputation");
    if (rewards.cred) rewardText.push("+" + rewards.cred + " Cred Token" + (rewards.cred === 1 ? "" : "s"));
    if (rewards.vibe) rewardText.push("+" + rewards.vibe + " Vibe");
    if (rewards.items && rewards.items.length) rewardText.push("item: " + rewards.items.map((id) => ITEMS[id].name).join(", "));

    return "QUEST COMPLETE: " + quest.title + "\n" + quest.complete + "\nReward: " + (rewardText.join(", ") || "a wiser silence") + ".";
  }

  function applyRandomEncounter() {
    const event = RANDOM_EVENTS[Math.floor(Math.random() * RANDOM_EVENTS.length)];
    const lines = [event.text];
    const weird = weirdnessLine("event");
    if (weird) lines.push(weird);
    if (event.rep) {
      state.reputation = Math.max(0, state.reputation + event.rep);
      lines.push((event.rep > 0 ? "+" : "") + event.rep + " Reputation.");
    }
    if (event.cred) {
      state.cred = Math.max(0, state.cred + event.cred);
      lines.push((event.cred > 0 ? "+" : "") + event.cred + " Cred Token.");
    }
    if (event.vibe) {
      state.vibe = Math.max(1, state.vibe + event.vibe);
      lines.push((event.vibe > 0 ? "+" : "") + event.vibe + " Vibe.");
    }
    if (event.item && !hasItem(event.item)) {
      addItem(event.item, 1);
      lines.push("You gain: " + ITEMS[event.item].name + ".");
    }
    return lines.join("\n");
  }

  function gbsGift(npcId) {
    const npc = NPCS[npcId];
    if (!npc?.gbs) return "";
    addClue("gbsGood");
    const giftId = npc.gift;
    if (giftId && !hasItem(giftId)) {
      addItem(giftId, 1);
      adjustRelationship(npcId, "helped", 2);
      return "Known as: GBS Member.\nThey glow with benevolent parking-lot angel energy and give you: " + ITEMS[giftId].name + ".\n" + ITEMS[giftId].desc;
    }
    adjustRelationship(npcId, "impressed", 1);
    state.vibe += 1;
    return "Known as: GBS Member.\nThey already gave you their gift, so they offer a laugh, a grounding breath, and one point of emotional road flare. +1 Vibe.";
  }

  function smokeBong() {
    if (!hasItem("ceremonialBong")) return "You do not have the GBS Ceremonial Bong. Somewhere, Gabe Goodsignal polishes a halo and waits to help.";
    addClue("bongVibe");
    state.vibe += 2;
    state.garden.laughter += 1;
    const lines = [
      "You smoke from the GBS Ceremonial Bong in pure adventure-game abstraction.",
      "No technique, no real-world advice: the screen simply fills with cartoon sparkle, the garage-band flyers flutter, and your bad thoughts lose their laminate.",
      "Your head gets right enough to laugh at a payphone. +2 Vibe. Abstract Garden Laughter +1."
    ];
    if (Math.random() < 0.5) lines.push("The bong bubbles in subtitles: GLUB. GLUB. STOP CHASING CHAD'S OPINIONS.");
    return lines.join("\n\n");
  }

  function tendGarden() {
    addClue("gardenPatience");
    const hasCharm = hasItem("abstractGardenCharm");
    const gain = hasCharm ? 2 : 1;
    state.garden.sparkle += gain;
    state.garden.patience += 1;
    state.vibe += hasCharm ? 2 : 1;
    const lines = [
      "You tend your abstract vibe garden.",
      "This is not real growing advice. It is a metaphorical patch of Orange County moonlight where patience, jokes, and good intentions become pretend sparkle.",
      "Sparkle +" + gain + ", Patience +1, Vibe +" + (hasCharm ? 2 : 1) + "."
    ];
    if (state.garden.sparkle + state.garden.laughter + state.garden.patience >= 8 && !hasItem("headRightTea")) {
      addItem("headRightTea", 1);
      lines.push("A GBS breeze leaves Head-Right Tea by the imaginary gate.");
    }
    return lines.join("\n\n");
  }

  function useSonicScrewdriver() {
    if (!hasItem("sonicScrewdriver")) return "You make screwdriver noises with your mouth. The plot appreciates the effort but remains unscrewed.";
    addClue("sonicStatic");
    state.vibe += 1;
    const lines = ["The Sonic Screwdriver emits a friendly blue whirr. VHS tracking errors flee into the baseboards. +1 Vibe."];
    if (state.location === "rewindOrDie" && hasItem("suspiciousVhs") && !isComplete("skunkTape")) {
      lines.push("The suspicious VHS stabilizes long enough to confess. Use the tape here to complete Randy's quest.");
    }
    if (state.location === "resinLibrary" && state.flags.finalChoicePending) {
      lines.push("The Vortex jar hums in the same key. The Keeper smiles like a locked door becoming a friend.");
    }
    return lines.join("\n\n");
  }

  function trustTheTaco() {
    if (state.flags.finalChoicePending || hasItem("vortex")) return finishEnding("tacoOracle");
    if (state.location !== "tacoStand") return "You trust the taco from afar. Somewhere, salsa nods but asks for commitment.";
    state.vibe += 1;
    addClue("tacoFountain");
    return "You trust the taco. The Oracle says nothing; the salsa says, 'GOOD.' +1 Vibe. Maybe one day this trust becomes an ending.";
  }

  function askPagerWhy() {
    if (state.flags.finalChoicePending || hasItem("vortex")) return finishEnding("pagerGhost");
    addClue("pagerNewport");
    state.vibe += 1;
    return "You ask the pager why. It flashes: BECAUSE EVERY MYTH IS A CALL YOU DECIDE WHETHER TO RETURN. +1 Vibe.";
  }

  function becomeLegend() {
    if (state.flags.finalChoicePending || hasItem("vortex")) return finishEnding("hypeVictim");
    if (!state.flags.hypeVictimWarned) {
      state.flags.hypeVictimWarned = true;
      state.vibe = Math.max(1, state.vibe - 1);
      return "You declare yourself a legend in a strip-mall reflection. The reflection says, 'Earn it quieter.' Vibe -1.";
    }
    return "You try to become legend by announcing it again. A garage flyer peels off the wall and covers your mouth. Try doing something kind instead.";
  }

  function lickCoupon() {
    if (!hasItem("cursedCoupon")) return "You cannot lick a coupon you do not have. This is probably for the best.";
    state.vibe = Math.max(1, state.vibe - 1);
    adjustRelationship("rita", "annoyed", -1);
    return "You lick the Cursed Coupon. It tastes like toner, regret, and a tiny accountant yelling. Rita becomes annoyed from several miles away. Vibe -1.";
  }

  function stareAtFountain() {
    if (state.location !== "fountainValley") return "You stare intensely at the nearest non-fountain. It refuses to become municipal prophecy.";
    addClue("fountainLibrary");
    state.vibe += 1;
    return "You stare at the fountain until the water gives up and whispers, 'Not all gas is fuel, traveler.' VHS tracking lines ripple across the surface. +1 Vibe.";
  }

  function smellVortex() {
    if (!hasItem("vortex") && !state.flags.finalChoicePending) return "You smell for VORTEX, but only catch mall pretzel, payphone metal, and ambition.";
    addClue("finalChoice");
    return "VORTEX smells like electricity, oranges, patient friendship, and a memory you are finally mature enough not to exaggerate.";
  }

  function inspectThing(thingText) {
    const itemId = findItemId(thingText, Object.keys(state.inventory).filter((id) => state.inventory[id] > 0));
    if (itemId) return ITEMS[itemId].name + ": " + ITEMS[itemId].desc;
    const npcId = findNpcId(thingText, getLocalNpcs());
    if (npcId) return NPCS[npcId].name + ": " + NPCS[npcId].personality + "\n" + relationshipLine(npcId);
    const locId = findLocationId(thingText);
    if (locId) return LOCATIONS[locId].name + ": " + LOCATIONS[locId].desc;
    return "You inspect " + thingText + " with scholarly intensity. It either is not here or has disguised itself as mall tile.";
  }

  function clueJournalText() {
    if (!state.clues.length) return "Your clue journal is blank except for a doodle of a pager wearing a halo. Read the zine, ask NPCs, and follow weird signals.";
    return "Clue Journal:\n" + state.clues.map((id) => "- " + CLUES[id]).join("\n");
  }

  function relationshipsText() {
    const ids = Object.keys(state.relationships);
    if (!ids.length) return "No relationship notes yet. Talk to people. Ask better questions. Do not lick coupons in front of Rita.";
    return "Relationships:\n" + ids.map((id) => "- " + NPCS[id].name + ": " + relationshipLine(id).replace(/^They /, "")).join("\n");
  }

  function endingsText() {
    const seen = state.endingsSeen || [];
    if (!seen.length) return "No endings discovered yet. The static contains five: True Vortex, Hype Victim, Taco Oracle, Resin Library Hermit, and Pager Ghost.";
    return "Endings discovered:\n" + seen.map((id) => "- " + ENDINGS[id].title).join("\n");
  }

  function addClue(clueId) {
    if (!CLUES[clueId]) return;
    if (!state.clues.includes(clueId)) state.clues.push(clueId);
  }

  function addQuestClues(questId) {
    const map = {
      missingPager: ["pagerNewport"],
      skunkTape: ["sonicStatic"],
      tacoProphecy: ["tacoFountain"],
      fountainVortex: ["fountainLibrary"],
      blimpSecret: ["blimpPatience"],
      velvetAudition: ["velvetStory"],
      hypeTrial: ["resinHype"],
      finalQuestion: ["finalChoice"]
    };
    (map[questId] || []).forEach(addClue);
  }

  function questNpcId(questId) {
    const map = {
      missingPager: "bigSal",
      skunkTape: "vhsRandy",
      tacoProphecy: "tacoOracle",
      receiptWar: "dave",
      brendaBlues: "brenda",
      swapDuel: "rita",
      fountainVortex: "fountainWhisperer",
      blimpSecret: "blimpHermit",
      velvetAudition: "djResinScratch",
      libraryCard: "profSkunkleton",
      hypeTrial: "oldManResinbeard",
      finalQuestion: "vortexKeeper"
    };
    return map[questId];
  }

  function adjustRelationship(npcId, mood, delta = 0) {
    if (!NPCS[npcId]) return;
    const current = state.relationships[npcId] || { score: 0, mood: "curious" };
    const score = Math.max(-3, Math.min(6, (current.score || 0) + delta));
    state.relationships[npcId] = { score, mood };
  }

  function relationshipLine(npcId) {
    const rel = state.relationships[npcId] || { score: 0, mood: "curious" };
    const mood = rel.mood || "curious";
    const score = rel.score || 0;
    const memory = {
      helped: "They remember that you helped.",
      impressed: "They seem impressed by your signal.",
      confused: "They are confused, but still willing to hear the next weird sentence.",
      annoyed: "They are annoyed. Repair may require humility or snacks.",
      curious: "They are curious about your whole parking-lot situation."
    }[mood] || "They are keeping emotional receipts.";
    return memory + " Relationship " + (score >= 0 ? "+" : "") + score + ".";
  }

  function weirdTier() {
    if (state.vibe >= 18) return "cosmic";
    if (state.vibe >= 11) return "high";
    if (state.vibe >= 5) return "mid";
    return "low";
  }

  function weirdChance(base) {
    const bonus = { low: -0.07, mid: 0, high: 0.12, cosmic: 0.24 }[weirdTier()];
    return Math.max(0.03, Math.min(0.82, base + bonus));
  }

  function weirdnessLine() {
    if (Math.random() > weirdChance(0.28)) return "";
    const tier = weirdTier();
    const list = WEIRDNESS_LINES[tier] || WEIRDNESS_LINES.mid;
    return "Weirdness engine: " + list[Math.floor(Math.random() * list.length)];
  }

  function isDramatic(text) {
    return /ENDING|VORTEX|QUEST COMPLETE: The Vortex Keeper|TRACKING|~~~|Do you KEEP/i.test(text);
  }

  function statusText() {
    return [
      "Status:",
      "Location: " + LOCATIONS[state.location].name,
      "Reputation: " + state.reputation,
      "Cred Tokens: " + state.cred,
      "Vibe: " + state.vibe,
      "Weirdness tier: " + weirdTier(),
      "Inventory count: " + inventoryCount(),
      "Completed quests: " + state.completed.length + " / " + Object.keys(QUESTS).length,
      "Clues found: " + clueCount(),
      "Endings seen: " + (state.endingsSeen || []).length + " / " + Object.keys(ENDINGS).length,
      "Current objective: " + objectiveText()
    ].join("\n");
  }

  function objectiveText() {
    if (state.won) return "Ending reached: " + (ENDINGS[state.ending]?.title || "VORTEX COUNTY STATIC") + ".";
    if (state.flags.finalChoicePending) return "Choose what VORTEX means now: KEEP, SHARE, PRESERVE, or CHASE.";
    if (!isComplete("missingPager")) return "Talk to Big Sal, recover the Pager of Destiny in Newport, and begin earning scene trust.";
    if (!state.flags.zineRead) return "Read the Bootleg Breeder Zine. It knows more than its staples should allow.";
    if (!isComplete("tacoProphecy")) return "Bring the Taco Token, Mall Pretzel, and Plastic Skeleton Hand to the Taco Oracle.";
    if (!isComplete("swapDuel")) return "Win Rita's Swap Meet Bargain Duel by trading the Cursed Coupon.";
    if (!isComplete("receiptWar")) return "Settle Dave's Hydro Shop Receipt War with the receipt and coupon logic.";
    if (!isComplete("brendaBlues")) return "Find Brenda's missing ceremonial glass piece in Laguna Fog.";
    if (!isComplete("blimpSecret")) return "Use the Lucky Lighter in the Tustin Blimp Hangar.";
    if (!isComplete("fountainVortex")) return "Use the Thomas Guide at the Fountain Valley fountain after receiving the Salsa Cipher.";
    if (!isComplete("velvetAudition")) return "Use the Static Mixtape at the Velvet Garage while carrying the Flannel of Confidence.";
    if (!isComplete("libraryCard")) return "Combine three Resin Library Card Fragments.";
    if (!isComplete("hypeTrial")) return "Ask Old Man Resinbeard about hype, carry the Mystery Jar, read the zine, and answer honestly.";
    if (state.reputation < 12 || state.cred < 8) return "Build enough Reputation and Cred Tokens through quests, social wins, and safe artifact trades.";
    if (state.location !== "resinLibrary") return "Travel to the Resin Library from the Tustin Hangar or Velvet Garage.";
    return "Talk to the Vortex Keeper and answer the final question.";
  }

  function mapText() {
    const lines = ["Discovered map:"];
    state.discovered.forEach((id) => {
      const marker = id === state.location ? " <== YOU" : "";
      lines.push("- " + LOCATIONS[id].name + marker + " | exits: " + formatExits(LOCATIONS[id]));
    });
    if (!state.flags.resinRevealed) lines.push("A blank space in the map smells faintly of amber and patience.");
    return lines.join("\n");
  }

  function inventoryText() {
    const entries = Object.entries(state.inventory).filter(([, count]) => count > 0);
    if (!entries.length) return "Your inventory is empty except for lint with narrative potential.";
    return "Inventory:\n" + entries.map(([id, count]) => "- " + ITEMS[id].name + (count > 1 ? " x" + count : "") + ": " + ITEMS[id].desc).join("\n");
  }

  function compactInventory() {
    const entries = Object.entries(state.inventory).filter(([, count]) => count > 0);
    if (!entries.length) return "lint and emotional weather";
    return entries.slice(0, 8).map(([id, count]) => ITEMS[id].name + (count > 1 ? " x" + count : "")).join(", ") + (entries.length > 8 ? ", ..." : "");
  }

  function unknownCommand(text) {
    const nudges = [
      "The command falls into a mall fountain and comes back as a coupon.",
      "You attempt this with heroic confidence. Orange County refuses to cooperate.",
      "The parser squints like Old Man Resinbeard hearing the word 'exclusive.'",
      "Your pager beeps: TRY HELP, LOOK, MAP, TALK, TAKE, USE, TRADE, STATUS.",
      "A nearby payphone rings once, which means 'no' in 1996."
    ];
    if (text.includes("vortex")) return "VORTEX is the mission, not a shortcut. Find the Library, earn the card, answer the question.";
    return nudges[Math.floor(Math.random() * nudges.length)];
  }

  function saveGame() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
      return "Game saved to this browser. The floppy disk of destiny makes a tiny satisfied click.";
    } catch (error) {
      return "Save failed. The browser refused the floppy disk. " + error.message;
    }
  }

  function loadGame() {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return "No save found. The floppy drive contains only dust and one judgmental sticker.";
    try {
      const loaded = JSON.parse(raw);
      state = mergeState(createState(), loaded);
      renderFullLog();
      write("Game loaded. The pager network remembers you.", "system");
      updateUI();
      return "";
    } catch (error) {
      return "Load failed. The save file smells like corrupted salsa. " + error.message;
    }
  }

  function resetGame() {
    localStorage.removeItem(SAVE_KEY);
    state = createState();
    startIntro();
    updateUI();
    return "New game started. Your pager has forgiven you, but not forgotten.";
  }

  function mergeState(base, loaded) {
    return {
      ...base,
      ...loaded,
      inventory: { ...base.inventory, ...(loaded.inventory || {}) },
      flags: { ...base.flags, ...(loaded.flags || {}) },
      clues: loaded.clues || base.clues,
      relationships: { ...base.relationships, ...(loaded.relationships || {}) },
      garden: { ...base.garden, ...(loaded.garden || {}) },
      endingsSeen: loaded.endingsSeen || base.endingsSeen,
      ending: loaded.ending || null,
      locationItems: { ...base.locationItems, ...(loaded.locationItems || {}) },
      discovered: loaded.discovered || base.discovered,
      completed: loaded.completed || [],
      traded: loaded.traded || [],
      log: loaded.log || []
    };
  }

  function write(text, className = "") {
    if (!text) return;
    const entry = { text, className };
    state.log.push(entry);
    state.log = state.log.slice(-120);
    renderEntry(entry);
  }

  function clearLog() {
    state.log = [];
    els.log.innerHTML = "";
  }

  function renderFullLog() {
    els.log.innerHTML = "";
    state.log.forEach(renderEntry);
  }

  function renderEntry(entry) {
    const div = document.createElement("div");
    div.className = "entry" + (entry.className ? " " + entry.className : "");
    div.textContent = entry.text;
    els.log.appendChild(div);
    els.log.scrollTop = els.log.scrollHeight;
  }

  function updateUI() {
    els.sideLocation.textContent = LOCATIONS[state.location].name;
    els.sideReputation.textContent = state.reputation;
    els.sideCred.textContent = state.cred;
    els.sideVibe.textContent = state.vibe;
    els.sideObjective.textContent = objectiveText();

    els.sideInventory.innerHTML = "";
    const inv = Object.entries(state.inventory).filter(([, count]) => count > 0).slice(0, 10);
    if (!inv.length) {
      addListItem(els.sideInventory, "Empty, but dramatically.");
    } else {
      inv.forEach(([id, count]) => addListItem(els.sideInventory, ITEMS[id].name + (count > 1 ? " x" + count : "")));
      if (Object.keys(state.inventory).length > 10) addListItem(els.sideInventory, "More in INVENTORY.");
    }

    els.sideNotes.innerHTML = "";
    addListItem(els.sideNotes, "Quests: " + state.completed.length + " / " + Object.keys(QUESTS).length);
    addListItem(els.sideNotes, "Clues: " + clueCount());
    addListItem(els.sideNotes, "Endings: " + (state.endingsSeen || []).length + " / " + Object.keys(ENDINGS).length);
    addListItem(els.sideNotes, "Weirdness: " + weirdTier());
    addListItem(els.sideNotes, "Garden sparkle: " + state.garden.sparkle);
    addListItem(els.sideNotes, "Card fragments: " + itemCount("cardFragment"));
    addListItem(els.sideNotes, state.flags.resinRevealed ? "Resin route revealed." : "Resin route hidden.");
    addListItem(els.sideNotes, state.flags.zineRead ? "Zine clue read." : "Read the zine.");
  }

  function addListItem(parent, text) {
    const li = document.createElement("li");
    li.textContent = text;
    parent.appendChild(li);
  }

  function getLocalNpcs() {
    return Object.keys(NPCS).filter((id) => NPCS[id].location === state.location);
  }

  function findNpcId(text, candidates) {
    const hay = normalize(text);
    return candidates.find((id) => {
      const npc = NPCS[id];
      return normalize(npc.name).includes(hay) || npc.aliases.some((alias) => normalize(alias).includes(hay) || hay.includes(normalize(alias)));
    });
  }

  function findItemId(text, candidates) {
    const hay = normalize(text);
    return candidates.find((id) => normalize(ITEMS[id].name).includes(hay) || hay.includes(normalize(ITEMS[id].name)) || id.toLowerCase() === hay.replace(/\s/g, ""));
  }

  function findLocationId(text) {
    const hay = normalize(text);
    return Object.keys(LOCATIONS).find((id) => {
      const loc = LOCATIONS[id];
      return normalize(loc.name).includes(hay) || loc.aliases.some((alias) => normalize(alias).includes(hay) || hay.includes(normalize(alias)));
    });
  }

  function formatExits(loc) {
    return Object.entries(loc.exits)
      .filter(([, id]) => id !== "resinLibrary" || state.flags.resinRevealed || state.discovered.includes("resinLibrary"))
      .map(([dir, id]) => dir + " to " + LOCATIONS[id].name)
      .join("; ");
  }

  function addItem(id, count = 1) {
    state.inventory[id] = (state.inventory[id] || 0) + count;
  }

  function removeItem(id, count = 1) {
    state.inventory[id] = Math.max(0, (state.inventory[id] || 0) - count);
    if (state.inventory[id] <= 0) delete state.inventory[id];
  }

  function hasItem(id) {
    return (state.inventory[id] || 0) > 0;
  }

  function itemCount(id) {
    return state.inventory[id] || 0;
  }

  function inventoryCount() {
    return Object.values(state.inventory).reduce((sum, count) => sum + count, 0);
  }

  function isComplete(questId) {
    return state.completed.includes(questId);
  }

  function questLine(questId) {
    const quest = QUESTS[questId];
    return quest.title + " - " + quest.objective;
  }

  function clueCount() {
    return state.clues.length;
  }

  function discover(locationId) {
    if (!state.discovered.includes(locationId)) state.discovered.push(locationId);
  }

  function normalize(text) {
    return String(text)
      .toLowerCase()
      .replace(/['"`]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  window.vortexCounty = {
    runCommand,
    getState: () => state,
    data: { ITEMS, LOCATIONS, NPCS, QUESTS, RANDOM_EVENTS, CLUES, ENDINGS }
  };

  document.addEventListener("DOMContentLoaded", init);
})();
