# Tower Tactics - Mythological Card Battle Game

## Overview

Tower Tactics is a turn-based card battle game featuring Slavic and Norse mythology characters. Players construct custom decks of 16 cards (a mix of unit and bonus cards) to battle against an AI opponent. The objective is to destroy the opponent's main tower while defending your own through strategic card deployment, unit combat, and resource management. The game features a lootbox system for unlocking new cards, custom deck building, and rich mythological lore for each character.

## Recent Changes

### Version 1.31 Alpha (November 5, 2025)

**UI Improvements:**
- Redesigned Tower component with distinct layouts for main towers (100×120px) vs side towers (70×90px) with properly positioned HP bars
- Fixed locked cards in DeckBuilder - info button now works on locked cards by making the lock overlay non-clickable
- Replaced all emoji icons (✦, ⚔️, ✨, ✕, 👆) with custom Norse/Slavic themed SVG icons via ThemedIcons component

**Gameplay Mechanics:**
- Implemented smart infinite deck cycling system using queue-based approach:
  - Added `deckQueue` to PlayerState for ordered card rotation
  - Played cards go to end of queue, ensuring fair rotation without immediate duplicates
  - Cards won't reappear until all other cards in queue have been used
  - Both player and AI use this cycling system
- AI in Quick Game ("Быстрая игра") now uses ALL available cards instead of just the default deck
- Fully implemented Healer (Лекарь) ability:
  - Players can choose to attack enemies OR heal friendly units
  - Healing amount equals healer's attack stat
  - UI displays guidance message when healer is selected
  - Fixed click handler priority to ensure healers can target both allies and enemies correctly

**Visual Assets:**
- Generated 8 detailed Hearthstone-style fantasy artworks for unit cards: Tapio, Leshy, Nueit, Volkhv, Dana, Blacksmith, Elf Archer, Elf Healer
- Integrated artwork via CharacterIcon component with proper Vite alias configuration (@assets path)
- Images stored in attached_assets/generated_images/ directory

**Technical Updates:**
- Updated vite.config.ts with correct @assets alias path resolution
- Modified game state management to support deck queue system
- Enhanced GameUI component with healer-specific UI messages and click handling

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Core Framework**
- React 18 with TypeScript for type-safe component development
- Vite build system configured for Replit deployment environment with custom networking settings (host `0.0.0.0:5000`, HMR over port 443)
- Three-tier component structure: UI primitives (Radix), styled components (shadcn/ui), and game-specific components

**State Management Pattern**
- Zustand for centralized, unopinionated state management with three primary stores:
  - `useCardGame`: Core game loop including phase management (intro, menu, deck_builder, lootbox, playing, victory, defeat), turn system, battlefield state, tower mechanics, and combat resolution
  - `useDeckBuilder`: Card collection persistence via localStorage, deck construction logic, lootbox mechanics with rarity-based card distribution
  - `useAudio`: Audio playback control for background music and sound effects with mute functionality
- State persistence handled through localStorage for player collection and unlocked cards

**Visual Design System**
- Bloodborne-inspired dark aesthetic: muted gray gradients (#0f0a0d to #000000 background), desaturated color palette
- Custom typography: Cinzel (titles), Marcellus SC (menus), IM Fell English (body text)
- Rarity-based color coding: common (gray #6b7280), rare (blue #3b82f6), epic (purple #a855f7), covert (red #ef4444)
- Custom SVG icon system with 18 hand-crafted mythology-themed character illustrations
- Framer Motion for UI animations and transitions throughout the application

**Responsive Design Strategy**
- Mobile detection at 768px breakpoint using custom `useIsMobile` hook
- Touch-optimized sizing: cards 130×180px on mobile vs 110×150px on desktop
- Accessibility-focused touch targets: minimum 44-50px button heights for mobile interactions
- Adaptive UI scaling across Menu, GameUI, and DeckBuilder components

**Component Library Architecture**
- Radix UI primitives for accessible, unstyled foundational components (dialogs, accordions, dropdowns, tooltips, etc.)
- shadcn/ui components built on Radix with Tailwind styling for consistent visual language
- Tailwind CSS for utility-first styling with custom CSS variables for theming

**3D Rendering Capabilities**
- React Three Fiber and @react-three/drei libraries integrated for potential 3D graphics
- GLSL shader support via vite-plugin-glsl
- Post-processing effects available through @react-three/postprocessing
- Asset support for GLTF/GLB models and audio files (mp3, ogg, wav)

### Game Mechanics

**Card System**
- Two card types: unit cards (battlefield deployment) and bonus cards (instant effects)
- Unit cards have attack, defense, health, and building damage stats
- Special abilities: Rush (immediate attack), Spy (bypass defenders), Distance (no counter-damage), Provocation (forced targeting), Healer (restore ally health)
- Rarity tiers affect card distribution in lootbox system

**Combat System**
- Turn-based gameplay with player and AI phases
- Supply resource system: starts at 3, increases by +4 per turn with maximum cap of 12
- Unit deployment costs supply resources
- Combat resolution includes counter-damage mechanics based on defense stats
- Tower structure: one main tower plus two side towers per player, each with independent health pools

**Collection and Progression**
- Lootbox system for card acquisition with rarity-weighted distribution
- Persistent card collection stored in browser localStorage
- Custom deck builder allowing 16-card deck construction
- Coin economy for lootbox purchases

### Backend Architecture

**Server Framework**
- Express.js server with TypeScript
- Development and production modes with conditional Vite middleware integration
- Request/response logging middleware with timing metrics
- Route registration system in `server/routes.ts` (currently minimal implementation)

**Storage Design**
- Interface-based storage abstraction (`IStorage`) for future database integration
- In-memory storage (`MemStorage`) for development with basic user CRUD operations
- Drizzle ORM configured for PostgreSQL with schema defined in `shared/schema.ts`
- Database integration prepared but not yet implemented in active routes

**Data Schema**
- Users table with username/password authentication structure
- Zod validation schemas for type-safe data insertion
- Migration system configured via drizzle-kit

## External Dependencies

**UI and Design**
- Radix UI component primitives (@radix-ui/react-*) for accessible UI foundations
- Tailwind CSS with PostCSS for styling and theming
- Framer Motion for animations and transitions
- Lucide React for icon system
- Custom Google Fonts: Cinzel, Marcellus SC, IM Fell English

**3D Graphics**
- React Three Fiber for 3D rendering capabilities
- @react-three/drei for 3D utilities and helpers
- @react-three/postprocessing for visual effects
- vite-plugin-glsl for shader support

**State and Data Management**
- Zustand for state management
- TanStack Query for server state management (configured but not actively used)
- Drizzle ORM for database interactions

**Database**
- PostgreSQL via @neondatabase/serverless (configured for Neon serverless Postgres)
- Connection pooling with connect-pg-simple for session management

**Development Tools**
- TypeScript for type safety
- ESBuild for production server bundling
- Vite for development server and client bundling
- @replit/vite-plugin-runtime-error-modal for development error overlay