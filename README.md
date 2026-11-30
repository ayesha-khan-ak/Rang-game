# RANG - Trick-Taking Card Game

A mobile card game app built with **React Native** and **Expo SDK 58** that faithfully implements the RANG (Court Piece / Rung) trick-taking card game.

## Features

- **4-player gameplay**: 2 teams of 2 (humans + AI partners)
- **Two game modes**: 2 Humans vs 2 AI, or Solo (1 Human vs 3 AI)
- **Full RANG rules**: Trump selection (Rang), trick-taking, court bonus, 5-point match win
- **Privacy handover screen**: Safe phone-passing between human players
- **Smart AI opponents**: Strategic trump selection and card play
- **Animated UI**: Card dealing, trick plays, screen transitions using React Native Animated API
- **Score history**: Local storage with optional Firebase cloud sync
- **Custom midnight blue/teal theme**: Original design, not a replica

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React Native | 0.88.1 | Mobile framework |
| Expo SDK | 58 | Development & build tooling |
| React | 19.3.0 | UI rendering |
| AsyncStorage | 3.1.1 | Local score persistence |
| Firebase | 13.4.0 | Optional cloud score sync |

## Project Structure

```
rang-game/
├── App.js                      # Root component, screen navigation
├── src/
│   ├── components/
│   │   ├── Button.js           # Reusable button (primary/secondary)
│   │   ├── Card.js             # Card face & card back rendering
│   │   ├── PlayerHand.js       # Scrollable hand of cards
│   │   ├── PlayerPosition.js   # Opponent name tag + card count
│   │   ├── ScoreBoard.js       # Scores, tricks, trump display
│   │   ├── TrickArea.js        # Animated center play area
│   │   └── TrumpSelector.js    # 4-suit selection with animation
│   ├── context/
│   │   └── GameContext.js      # useReducer game state management
│   ├── game/
│   │   ├── aiPlayer.js         # AI trump selection & card play logic
│   │   ├── constants.js        # Suits, ranks, phases, scoring
│   │   ├── deck.js             # Deck creation, shuffle, 5+4+4 deal
│   │   └── gameEngine.js       # Trick resolution, scoring, validation
│   ├── screens/
│   │   ├── HomeScreen.js       # Animated home with card fan
│   │   ├── PlayerSetupScreen.js # Mode selection + name entry
│   │   ├── RulesScreen.js      # Step-by-step how-to-play guide
│   │   ├── GameScreen.js       # Main game table with dealing anim
│   │   ├── HandoverScreen.js   # Privacy screen with pulse animation
│   │   ├── RoundResultScreen.js # Round winner with scale animation
│   │   ├── GameOverScreen.js   # Match results with bounce animation
│   │   └── ScoreHistoryScreen.js # Past game records
│   ├── styles/
│   │   └── theme.js            # Colors, fonts, spacing, shadows
│   └── utils/
│       ├── firebase.js         # Firebase config & Firestore helpers
│       └── storage.js          # AsyncStorage + Firebase dual save
└── package.json
```

## Setup & Run

### Prerequisites
- **Node.js 22 LTS** (22.x — NOT 20.x or 24.x)
- **Expo Go** app installed on your Android phone
- Both phone and computer on the **same Wi-Fi network**

### Installation

```bash
cd rang-game
npm install
```

### Running

```bash
npx expo start
```

Scan the QR code with Expo Go on your phone.

## Game Rules (Quick Summary)

1. **Teams**: Team A (You + AI North) vs Team B (Player 2/AI + AI East)
2. **Deal**: 13 cards each, dealt in batches of 5 → 4 → 4
3. **Trump (Rang)**: One player picks a suit as trump — it beats all other suits
4. **Tricks**: Follow the led suit if you can. Highest card of led suit wins, unless a trump is played
5. **Round win**: First team to 7 tricks gets 1 point (or 2 for a Court — first 7 consecutive)
6. **Match win**: First team to 5 points wins

## Firebase Setup (Optional Bonus)

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a project → Add a Web app → Copy config
3. Paste your config into `src/utils/firebase.js` replacing the placeholder values
4. Create a Firestore database in your Firebase project
5. Score history will now sync to the cloud

## Animations

All animations use React Native's **built-in Animated API** (no third-party animation libraries):

- **Home screen**: Fade-in title, staggered card fan reveal, button fade-in
- **Dealing**: Spinning card emoji with scale-in
- **Trump selector**: Staggered suit button pop-in
- **Trick area**: Spring scale-in when each card is played
- **Handover**: Pulsing lock icon, slide-in content
- **Round result**: Spring scale-in trophy, fade-in stats
- **Game over**: Bouncing crown, slide-up title, fade-in history

## State Management

Uses **React Context + useReducer** (no Redux or external state library):

- `GameContext.js` holds all game state
- Actions: `START_GAME`, `DEAL_CARDS`, `SELECT_TRUMP`, `PLAY_CARD`, `NEXT_TRICK`, etc.
- AI moves dispatched via `useEffect` timers
- Phase-based flow: SETUP → DEALING → TRUMP_SELECTION → PLAYING → TRICK_COMPLETE → ROUND_OVER → GAME_OVER

## Key Design Decisions

- **No react-native-reanimated**: Uses only React Native's built-in Animated API for Expo Go compatibility
- **No React Navigation**: State-based screen switching via `useState` in App.js
- **Unicode card suits**: ♠ ♥ ♦ ♣ instead of image assets
- **Firebase optional**: App works fully offline; Firebase adds cloud sync when configured
- **5+4+4 deal pattern**: Authentic RANG dealing where trump caller sees first 5 cards
