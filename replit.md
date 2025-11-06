# FJØRD - Mythological Card Battle

## Overview

FJØRD is a turn-based card battle game featuring Slavic and Norse mythology characters. Players build custom decks of unit and bonus cards to battle against an AI opponent. The objective is to destroy the enemy's main tower while defending your own. The game features a deck builder system, strategic unit deployment, tower defense mechanics, and a supply resource system that grows each turn.

## Recent Changes

**v1.30 Alpha - November 5, 2025 - Infinite Deck System, Card Rebalancing & Visual Refresh**
- **CRITICAL FIX**: Infinite deck system implemented
  - Hand now always refills to 4 cards each turn by drawing random cards from original deck
  - Players no longer run out of cards after turn 10-12
  - Existing unplayed cards are preserved between turns
  - Each drawn card is now a unique instance to prevent duplicate card bugs
  - Added empty deck guards to prevent crashes if deck is somehow empty
- **CARD REBALANCING**: Complete stat overhaul for more tense and strategic gameplay
  - **Тапио**: Attack 3→4, Health 5→6 (stronger all-around unit)
  - **Леший**: Defense 4→5, Health 5→7, Building Damage 2→1 (better tank)
  - **Нуэйт**: Attack 1→2, Defense 3→2, Building Damage 1→2 (more offensive)
  - **Волхв**: Attack 2→3, Health 5→4, Building Damage 4→5 (high-risk, high-reward)
  - **Дана**: Attack 3→5, Defense 4→3, Health 6→5, Building Damage 2→3 (offensive powerhouse)
  - **Кузнец**: Attack 1→2, Defense 5→6, Health 5→8 (ultimate tank)
  - **Альв-лучник**: Attack 2→3, Health 3→4, Building Damage 2→3 (better ranged unit)
  - **Альв-лекарь**: Defense 2→3, Health 3→5 (more durable support)
  - **Мирское зелье**: Bonus Amount 3→4 (stronger healing)
  - **Эссенция Света**: Bonus Amount 2→3 (more impactful attack buff)
- **NEW RARITY COLORS**: Updated to match game's muted aesthetic
  - Common (обычная): Blue #4A7BA7 (was brown)
  - Rare (редкая): Purple #7B5BA3 (was blue)
  - Epic (эпическая): Pink #C75B9B (was purple)
  - Covert (Тайное): Red #B04A4A (unchanged red tone)
  - Legendary (Легендарная): Golden #D4AF37 (was darker gold)
- **DECK BUILDER COLOR REFRESH**: Replaced bright purple/blue/pink with muted palette
  - Filter buttons now use amber/stone/slate tones matching game aesthetic
  - Current deck section uses amber accent (from purple)
  - Borders and backgrounds adjusted to amber-900 shades
  - Remove card button changed to darker red (#B04A4A from bright red)
- **MAIN MENU VISUAL ENHANCEMENT**: Added minimalistic Scandinavian/Slavic decorative elements
  - Subtle rune circle ornament in top-left corner (10% opacity)
  - Norse wolf silhouette in bottom-right corner (10% opacity)
  - Slavic geometric border pattern at top and bottom edges (5% opacity)
  - All decorations use muted dark tones and low opacity for tasteful aesthetic
- **VERSION**: Updated to v1.30 Alpha

**November 5, 2025 - Critical Bug Fixes & DeckBuilder UI Overhaul**
- **CRITICAL FIX**: Bonus cards with "all" targets now work correctly
  - Fixed `playBonusCard` function to properly detect `targetType === 'all'`
  - Cards like "Туман Мирского Зелья" (Potion Mist) now heal ALL player units on battlefield
  - Previously only healed the clicked unit due to missing targetType check
  - Added logging to show number of affected units: "Использовано [card] на все союзные юниты (X)"
  - Maintains proper supply deduction, card removal, and audio feedback
- **Tower Health Cards**: Verified working correctly
  - `playBonusTowerCard` function properly handles tower healing
  - Guards against healing destroyed towers (isDestroyed check)
  - Caps healing at tower's maxHealth
  - Only applies to player's own towers, not enemy towers
- **DeckBuilder UI Complete Redesign** - Mobile-first like Hearthstone/Clash Royale:
  - **Header**: Cleaner layout with card counter badge, properly spaced buttons
  - **Current Deck**: Changed from vertical scroll box to horizontal scrolling row
    - Horizontal scroll with smooth touch support (WebkitOverflowScrolling)
    - Shows unit/bonus count: "X юнитов • Y бонусов"
    - Cards display with red "✕" button for easy removal
    - Empty state: dashed border box with helper text
  - **Filter Buttons**: Polished with gradient backgrounds and shadow effects
    - Active state: gradient from purple/blue/pink with glowing shadow
    - Inactive state: dark gray with hover effect
    - Icon prefixes: ✦ (all), ⚔️ (units), ✨ (bonus)
  - **Card Grid**: Better spacing - 3 columns on mobile, 6 on desktop
  - **Better Touch Targets**: All buttons min-height 44px, flex-1 width on mobile
  - **Visual Polish**: Gradient backgrounds, shadow effects, smooth transitions
- **Tower HP Positioning Fixed**:
  - Side tower HP numbers moved above health bar (was below, making them invisible)
  - Now both main and side towers show HP in same position above the bar
  - Removed duplicate conditional rendering - unified health display for all tower types

**November 4, 2025 - Bug Fixes & Game Balance**
- **Tower HP Rebalance**: Adjusted tower health values for better game balance
  - Main tower: 20 HP (reduced from 25 HP)
  - Side towers: 15 HP each (unchanged)
- **NEW FEATURE**: Tower healing mechanic implemented
  - Bonus cards with `tower_health` type (e.g., "Живые лозы"/Living Vines) now functional
  - Can only be applied to player's own towers, not to units
  - Healing capped at tower's maximum HP (cannot exceed maxHealth)
  - Cannot heal destroyed towers (isDestroyed check)
  - Displays message: "Выберите башню для укрепления" when tower health card is selected
- **UI Improvements**:
  - Removed hover tooltip from cards (kept only info button "i")
  - Fixed card visual overlap - supply cost and card count indicators no longer cover card names
  - Card name container now has proper margin to avoid overlap with supply cost badge
  - Improved positioning of card count indicator in deck builder (moved from -top-2 to top-0)
- **Progression Update**: Increased starting lootbox count from 3 to 10 for better initial progression
- **Code Quality**: Added `playBonusTowerCard` function to properly handle tower healing separate from unit buffs

**v1.24 Alpha - November 4, 2025 - Combat Mechanics Fix, Lootbox Animation Fix & Rebranding**
- **CRITICAL FIX**: Combat damage system completely reworked - defense is now counter-damage, not damage reduction
  - **OLD (BROKEN)**: Damage to defender = attacker.attack - defender.defense; Damage to attacker = defender.attack - attacker.defense
  - **NEW (CORRECT)**: Damage to defender = attacker.attack (full damage); Damage to attacker = defender.defense (counter-damage)
  - **Example**: Card A (3 attack, 2 defense) attacks Card B (2 attack, 4 defense)
    - Card B takes 3 HP damage (from A's full attack)
    - Card A takes 4 HP damage (from B's defense counter)
  - This makes high-defense cards like Кузнец (5 defense) very dangerous to attack - they reflect massive counter-damage
  - Ranged units (Нуэйт, Дана) still avoid counter-damage completely
  - Fixed in both player vs AI combat and AI vs player combat
- **CRITICAL FIX**: Lootbox roulette animation now correctly aligns with actual reward
  - Previously: Hard-coded card widths (116px desktop, 136px mobile) didn't match actual CSS widths (w-28 = 112px, w-32 = 128px)
  - This 4-8px discrepancy per card accumulated over 35 cards, causing the pointer to highlight the wrong card
  - Solution: Implemented dynamic position calculation using refs and getBoundingClientRect()
  - The animation now measures the actual rendered position of the winning card and scrolls to it precisely
  - 100ms delay allows layout to settle before measuring; reward logic remains unchanged at 5s
- **Rebranding**: Game name changed from "ТАКТИКА БАШЕН" (Tower Tactics) to "FJØRD"
- **Version**: Updated to v1.24 Alpha

**November 4, 2025 - Mobile Optimization & SVG Icons Update**
- Implemented comprehensive mobile responsiveness for touchscreen devices:
  - Created useIsMobile hook to detect mobile devices (screen width <768px)
  - Mobile cards sized at 130×180px vs desktop 110×150px for better touch targets
  - All interactive buttons have min-height of 44-50px on mobile for accessibility
  - Card info button sized at 44×44px on mobile (meets touch target requirements)
  - Enhanced touch feedback across Menu, GameUI, and DeckBuilder components
- Replaced all emoji icons with custom SVG illustrations:
  - Created CharacterIcon component with 18 unique mythology-themed SVG icons
  - Characters include: Baba Yaga, Leshy, Domovoi, Firebird, Rusalka, Vodyanoy, Odin, Thor, Valkyrie, Fenrir, Draugr, Frost Giant, Zmey Gorynych, Kikimora, Loki, Berserker, Bannik, Troll
  - Shared component used consistently across Card and BattlefieldUnit components
  - Each icon features hand-crafted SVG artwork matching the mythology theme
- Configured deployment settings:
  - Deployment target: autoscale (for stateless web applications)
  - Build command: npm run build
  - Run command: npm run start
  - Ready for production deployment

**November 3, 2025 - Game Mechanics & Lore Update**
- Fixed supply system: Now increases +4 per turn with maximum cap of 12 (progression: Turn 1=3, Turn 2=7, Turn 3=11, Turn 4+=12)
- Side towers confirmed to have HP stats (15 HP each) with destruction mechanics fully functional
- Added background music that plays automatically on user interaction (clicking Quick Play or Deck Builder)
- Enhanced all 16 cards with rich, personalized lore-based descriptions rooted in Slavic and Norse mythology:
  - Unit cards feature detailed backstories connecting to their mythological origins
  - Bonus cards describe the divine powers of Slavic gods (Perun, Svarog, Lada, Dazhbog)
  - Descriptions provide immersive storytelling while maintaining gameplay clarity

**November 3, 2025 - UI Enhancement Update**
- Updated Card component with interactive hover tooltips showing card description and abilities
- Added info button (i) to cards that opens a detailed modal dialog with complete card statistics
- Implemented darker mythology-themed color scheme throughout the application:
  - Dark purple gradient backgrounds (#1a1625 to #2d1b3d)
  - Glassmorphism effects with backdrop blur
  - Purple and pink accent colors for buttons and highlights
  - Darker UI panels with semi-transparent backgrounds
- Updated all major components (Menu, GameUI, DeckBuilder) to match the new darker theme
- Configured Vite for Replit environment with proper host, port, and HMR settings

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack**
- React 18 with TypeScript for component-based UI
- Vite as the build tool and development server
- TailwindCSS for styling with custom theming
- Radix UI for accessible component primitives
- Framer Motion for animations and transitions
- React Three Fiber (@react-three/fiber) and Drei for 3D graphics capabilities
- Zustand for state management with subscribeWithSelector and persist middleware
- TanStack React Query for server state management

**Design Patterns**
- Component-based architecture with separation of concerns
- Custom hooks for business logic (useCardGame, useDeckBuilder, useAudio, useGame)
- Store-based state management using Zustand
- TypeScript for type safety across the application
- Path aliases (@/ and @shared/) for cleaner imports

**Key UI Components**
- Menu: Main entry point with game instructions, dark mythology theme with glowing purple title, mobile-responsive with 44px+ touch targets
- DeckBuilder: Card collection and deck construction interface with dark panels, mobile-optimized layout
- GameUI: Main gameplay interface with battlefield, hand, and towers in dark theme, adaptive button sizing for mobile
- Card: Reusable card component with:
  - Mobile-responsive sizing (130×180px mobile, 110×150px desktop)
  - Rarity-based border styling (darker colors for mythology theme)
  - Hover tooltips showing description and abilities
  - Info button (44×44px on mobile) that opens detailed modal with full card statistics
  - Visual feedback with glow effects on hover
  - SVG character icons via CharacterIcon component
- CharacterIcon: Shared component with 18 unique SVG icons for mythology characters
- BattlefieldUnit: Deployed unit representation with health bars and SVG character icons
- Tower: Tower components with health tracking

### Backend Architecture

**Technology Stack**
- Node.js with Express for the HTTP server
- TypeScript with ES modules
- In-development mode: Vite middleware for HMR (Hot Module Replacement)
- In-production mode: Static file serving from dist/public

**Design Patterns**
- RESTful API structure (routes prefixed with /api)
- Middleware-based request/response logging
- Error handling middleware for consistent error responses
- Storage abstraction layer (IStorage interface)
- Current implementation uses in-memory storage (MemStorage class)
- Ready for database migration with existing interface

**Server Structure**
- Express server setup with JSON/URL-encoded body parsing
- Custom logging middleware for API request tracking
- Vite integration for development with custom error handling
- Separate production build process bundling server code

### Data Storage Solutions

**Current Implementation**
- In-memory storage using Map data structures
- User management system with username/password authentication ready
- Drizzle ORM configured for PostgreSQL migration
- Schema defined in shared/schema.ts with user table structure

**Database Configuration**
- Drizzle Kit configured for PostgreSQL dialect
- Schema location: ./shared/schema.ts
- Migrations output: ./migrations directory
- Connection via DATABASE_URL environment variable
- Uses @neondatabase/serverless for PostgreSQL connectivity

**Future Migration Path**
- IStorage interface allows seamless transition from MemStorage to database implementation
- Zod validation schemas ready via drizzle-zod integration
- Prepared for user authentication and session management

### Game State Management

**Card Game System**
- Zustand store (useCardGame) manages entire game state
- Turn-based gameplay with player/AI phases
- Unit deployment and combat mechanics
- Supply resource system that increases each turn
- Victory/defeat conditions based on main tower destruction
- Combat log tracking for player feedback

**Deck Building System**
- Zustand store (useDeckBuilder) with persistence
- Card collection management with unlock system
- Custom deck creation (16 cards: 12 units, 4 bonus cards)
- Deck validation ensuring proper composition
- Active deck selection and storage

**Audio System**
- Separate audio state management (useAudio)
- Background music, hit sounds, and success sounds
- Mute/unmute functionality
- Sound cloning for overlapping playback effects

### Shared Type Definitions

**Location: shared/ directory**
- cardGame.ts: Core game types (Card, Unit, Tower, GameState, etc.)
- cardDatabase.ts: Card data definitions and collections
- deckBuilder.ts: Deck validation and management types
- schema.ts: Database schema with Drizzle ORM and Zod validation

**Benefits**
- Type safety between client and server
- Single source of truth for game mechanics
- Consistent validation rules across application layers

## External Dependencies

### Third-Party UI Libraries
- Radix UI: Comprehensive suite of accessible component primitives (accordion, dialog, dropdown, tooltip, etc.)
- Framer Motion: Animation library for smooth UI transitions
- cmdk: Command palette component
- class-variance-authority: Utility for managing component variants
- Lucide React: Icon library

### 3D Graphics Libraries
- @react-three/fiber: React renderer for Three.js
- @react-three/drei: Useful helpers for React Three Fiber
- @react-three/postprocessing: Post-processing effects
- vite-plugin-glsl: GLSL shader support in Vite

### Database & Data Management
- Drizzle ORM: TypeScript ORM for PostgreSQL
- @neondatabase/serverless: Neon serverless PostgreSQL driver
- Zod: TypeScript-first schema validation
- drizzle-zod: Integration between Drizzle and Zod

### State Management & Data Fetching
- Zustand: Lightweight state management
- TanStack React Query: Server state management and caching

### Development Tools
- Vite: Build tool and dev server
- tsx: TypeScript execution for Node.js
- esbuild: JavaScript bundler for production builds
- @replit/vite-plugin-runtime-error-modal: Development error overlay

### Styling & Fonts
- TailwindCSS: Utility-first CSS framework
- @fontsource/inter: Inter font family
- PostCSS & Autoprefixer: CSS processing

### Audio Assets
- Expects audio files in /sounds/ directory:
  - background.mp3 (looping background music)
  - hit.mp3 (combat sound effect)
  - success.mp3 (victory sound effect)

### Session Management
- connect-pg-simple: PostgreSQL session store (configured but not yet implemented)
- Ready for Express session middleware integration