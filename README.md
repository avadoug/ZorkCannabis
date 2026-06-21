# Vortex County: Orange County 1996

A single-page browser text adventure inspired by classic ZORK-style parser games, 1996 BBS terminals, cursed GeoCities pages, Orange County strip malls, payphones, VHS stores, swap meets, taco prophecy, and fictional underground weed-scene mythology.

The mission is to become enough of a local legend to enter the Resin Library and obtain the mythical strain card/jar known as **VORTEX**. The richer version adds GBS Members, a weirdness engine, a clue journal, relationship memory, secret commands, abstract garden vibes, and five endings.

## Safety Boundary

This is fictional comedy and interactive fiction. It does not include real-world instructions for buying, selling, growing, transporting, hiding, distributing, or evading laws around cannabis. The game uses abstract resources like Reputation, Cred Tokens, Vibe, fictional artifacts, surreal NPCs, and cartoon barter scenes.

The GBS Ceremonial Bong and abstract garden actions are in-game surreal comedy systems only. They do not describe real-world smoking or growing methods.

## Files

```text
.
├── index.html
├── style.css
├── game.js
└── README.md
```

## Running Locally

Double-click `index.html`.

That is it. There is no backend, no build step, no package install, and no internet requirement.

You can also open it from a local static server if you prefer, but the game is designed to work directly from the file.

## How To Play

Type commands into the terminal prompt.

Useful commands:

- `help`
- `look`
- `map`
- `status`
- `objective`
- `inventory` or `inv`
- `go north`
- `go taco`
- `travel rewind`
- `talk sal`
- `ask resinbeard about hype`
- `take suspicious vhs`
- `use static mixtape`
- `trade cursed coupon`
- `read zine`
- `check pager`
- `smell jar`
- `smoke bong`
- `tend garden`
- `combine fragments`
- `journal` or `clues`
- `relationships`
- `endings`
- `save`
- `load`
- `reset`

Secret commands include:

- `smell vortex`
- `trust the taco`
- `ask pager why`
- `become legend`
- `lick coupon`
- `stare at fountain`

Final choice commands include:

- `keep vortex`
- `share vortex`
- `preserve vortex`
- `chase next myth`

## New Systems

**GBS Members**

Some NPCs are known as GBS Members. They are benevolent helper figures who only do good things, give fun items, raise Vibe, help your abstract garden, and keep the game funny instead of mean.

GBS gift examples:

- GBS Ceremonial Bong
- Sonic Screwdriver
- Abstract Garden Charm
- Laugh Track Cassette

**Weirdness Engine**

The player's Vibe changes how often strange description modifiers, NPC flavor, and random encounter weirdness appear. Higher Vibe makes the world more surreal and reactive.

**Clue Journal**

Important discoveries are automatically tracked. Use `journal` or `clues`.

**Relationship System**

NPCs remember if you helped, impressed, confused, or annoyed them. Use `relationships` to inspect the current mood.

**Multiple Endings**

There are five endings:

- True Vortex Ending
- Hype Victim Ending
- Taco Oracle Ending
- Resin Library Hermit Ending
- Pager Ghost Ending

## Core Win Path

There are many side discoveries, random events, and safe artifact trades, but the main route is:

1. Talk to Big Sal and recover the Pager of Destiny.
2. Read the Bootleg Breeder Zine.
3. Complete key NPC quests for Reputation, Cred Tokens, and Resin Library Card Fragments.
4. Win Rita's swap meet bargain duel.
5. Receive the Salsa Cipher from the Taco Oracle.
6. Decode the Fountain Valley fountain with the Thomas Guide.
7. Reveal the Resin Library route at the Tustin Blimp Hangar.
8. Pass the Velvet Garage audition.
9. Combine three Resin Library Card Fragments.
10. Pass Old Man Resinbeard's hype trial.
11. Enter the Resin Library with enough Reputation and Cred Tokens.
12. Answer the Vortex Keeper's final question.
13. Make the final philosophical choice: keep, share, preserve, or chase.

The final question accepts several thematic answers, including ideas around signal, taste, patience, intent, memory, friendship, truth, quality, and care.

## Game State

The game state lives in `game.js` and is saved to `localStorage`.

Saved fields include:

- Current location
- Inventory
- Reputation
- Cred Tokens
- Vibe
- Completed quests
- Quest flags
- Clue journal
- NPC relationship mood and score
- Abstract garden state
- Endings discovered
- Current ending
- Discovered locations
- Location item state
- Trade history
- Game log
- Win state

The save key is:

```js
vortexCountyOrange1996Save
```

Use `save`, `load`, and `reset` from inside the game.

## Customizing Content

Most editing happens in `game.js`.

Add items in:

```js
const ITEMS = { ... }
```

Add locations in:

```js
const LOCATIONS = { ... }
```

Each location supports:

- `name`
- `aliases`
- `first`
- `repeat`
- `desc`
- `exits`
- `npcs`
- `items`
- `secrets`

Add NPCs in:

```js
const NPCS = { ... }
```

Each NPC supports:

- `name`
- `aliases`
- `location`
- `personality`
- `funny`
- `clue`
- `topics`
- Optional `gbs: true`
- Optional `gift`

Add quests in:

```js
const QUESTS = { ... }
```

Quest completion logic is handled in:

- `npcQuestInteraction`
- `useItem`
- `tradeItem`
- `answerQuestion`
- `finalChoice`

Add clues in:

```js
const CLUES = { ... }
```

Add endings in:

```js
const ENDINGS = { ... }
```

Tune weirdness flavor in:

```js
const WEIRDNESS_LINES = { ... }
```

Add random encounters in:

```js
const RANDOM_EVENTS = [ ... ]
```

Random encounters can award or remove abstract values:

- `rep`
- `cred`
- `vibe`
- `item`

## Design Notes

The UI is built with vanilla HTML/CSS/JavaScript:

- No frameworks
- No external assets
- No APIs
- Responsive terminal layout
- CRT scanline overlay
- Command history with up/down arrows
- Sidebar status updates
- Quick command buttons

The parser is intentionally forgiving. It normalizes punctuation and accepts aliases for many items, NPCs, and locations.

## Future Expansion Ideas

- Add more GBS Members and helper gifts.
- Add more alternate endings.
- Add a simple achievement system.
- Add more NPC relationship consequences.
- Add optional puzzle chains for side strains.
- Add a "zine pages" collectible system.
- Add sound effects with user-controlled mute.
- Add a command autocomplete panel.
- Add a harder mode where Vibe affects access to scenes.
