# Čarobno Čitanje — PRD

**Product Requirements Document**  
**Version:** v1 MVP  
**Platform:** Mobile-first app (phone + tablet)  
**Language:** Croatian  
**Target age:** 5–7  
**Product type:** Early reading app for children

## 1. Product summary

**Čarobno Čitanje** is a Croatian early-reading app for preschool and early primary children. It teaches reading through a simple, child-friendly progression based on Croatian language structure:

**glas → slovo → slog → riječ**

The MVP is designed for very short, voice-guided sessions that a child can mostly use independently. The experience should feel playful, calm, intuitive, and rewarding.

The app is specifically adapted for **Croatian**, not translated from English phonics logic. It emphasizes:

- sound-letter connection
- syllable blending
- simple word building
- concrete vocabulary
- audio-supported independent use

## 2. Product objective

Build an MVP that helps a child:

- recognize sounds and letters
- blend simple syllables
- read/build simple Croatian words
- enjoy repeating short reading practice

The MVP must be easy enough that a child can launch the app and start learning with minimal parent help.

## 3. Problem we are solving

Parents need a reading app that:

- works for Croatian
- is not overloaded with menus or text
- is suitable for a 5–6-year-old
- feels playful instead of academic
- gives structure and progress without pressure

Children at this age often struggle with:

- too much text in interfaces
- unclear instructions
- overly abstract learning tasks
- frustration from failure-heavy apps
- long or boring reading drills

## 4. Success definition

The MVP is successful if:

### Child outcomes

- the child can complete a lesson with little or no adult help
- the child begins recognizing target letters and syllables
- the child enjoys repeating sessions
- the child starts reading some first simple words

### Parent outcomes

- the parent understands progress quickly
- the parent feels the app is useful and age-appropriate
- setup is easy
- the app feels adapted to Croatian

### Product outcomes

- children return across multiple days
- sessions are short but completed
- early lessons are not confusing
- the reward loop supports, not distracts from, learning

## 5. Target users

### Primary user

Child:

- age 5–7
- beginning reader
- preschool or early school
- low reading confidence or just starting
- short attention span
- strong response to touch, sound, and visual interaction

### Secondary user

Parent:

- wants structured home reading support
- wants the child to practice independently when possible
- wants a calm and educational app
- wants light progress visibility

## 6. Key product principles

### 6.1 Croatian-first pedagogy

The app must follow Croatian reading logic, not English phonics structure.

Implications:

- syllables are central
- early reading can be more direct and regular
- sound blending should be simple and immediate
- confusing orthographic distinctions should be delayed

### 6.2 Audio-first interaction

The child should not need to read interface instructions to use the app.

Implications:

- instructions are spoken
- letters/syllables/words are tappable for audio
- navigation should rely on icons and obvious layout

### 6.3 One task per screen

Each screen should focus on a single clear action.

### 6.4 Quick wins

Children should feel successful early and often.

### 6.5 Calm reward system

Rewards should motivate without overstimulating.

## 7. Scope

### In scope for MVP

- child onboarding entry flow
- parent setup
- 3 reading worlds
- 4 mini-game types
- progress save
- sticker rewards
- parent dashboard
- basic settings
- Croatian audio prompts

### Out of scope for MVP

- advanced sentence reading path
- stories
- speech recognition
- multiplayer or multiple child profiles
- subscriptions/payments
- advanced analytics
- AI adaptation
- difficult Croatian orthography modules
- teacher/classroom tools

## 8. Learning model

### Reading progression

1. **Glas**
2. **Slovo**
3. **Slog**
4. **Riječ**

The MVP focuses mainly on:

- sound recognition
- letter association
- syllable blending
- word building/recognition

## 9. MVP feature set

1. Child home screen
2. Guided world map
3. Glasovi activities
4. Slogovi activities
5. Riječi activities
6. Tap-to-hear audio support
7. Sticker reward system
8. Progress saving
9. Parent onboarding
10. Parent dashboard
11. Parent settings

## 10. User stories

### Child home and start flow

As a child, I want to start playing immediately so that I can begin without reading menus.

Acceptance criteria:

- the home screen shows one clearly dominant primary action
- a child can start the next lesson by tapping one large button
- mascot/audio greeting plays on first entry and optionally on return
- the child does not need to navigate text menus to continue learning
- parent settings are visually separated from child actions

### Guided progression

As a child, I want the app to show me where to go next so that I do not get confused.

Acceptance criteria:

- the next recommended world/lesson is visually highlighted
- locked future content is visible but not confusing
- the system remembers last progress and suggests the next lesson automatically
- the child can continue from previous progress in one tap

### Hear and tap the correct letter

As a child, I want to hear a sound and choose the matching letter so that I can connect sounds and letters.

Acceptance criteria:

- the app can play an instruction such as “Dotakni slovo koje kaže mmm”
- the child sees 2–3 large answer options in early levels
- tapping a correct answer triggers positive feedback
- tapping a wrong answer triggers gentle retry feedback
- no harsh penalty is used
- the activity supports repeated replay of instruction audio

### Build the syllable

As a child, I want to combine letters into syllables so that I can begin reading.

Acceptance criteria:

- the child can combine a consonant and vowel into a syllable
- after successful combination, the syllable is pronounced aloud
- interaction is forgiving and easy to perform
- the activity works with early letters from the learning sequence
- the child can tap the resulting syllable to hear it again

### Build the word from syllables

As a child, I want to build easy words from parts so that I can start reading real words.

Acceptance criteria:

- a picture is displayed with syllable pieces or simple word parts
- the child can assemble the correct word
- completion triggers pronunciation of the full word
- the selected vocabulary is concrete and age-appropriate
- early words are based on already introduced letters/syllables

### Choose the word matching the picture

As a child, I want to choose the correct word for a picture so that I can practice reading and recognition.

Acceptance criteria:

- a picture is shown with 2–3 word choices in early levels
- each word can be tapped to hear audio support
- a correct answer gives positive reinforcement
- wrong answers allow retry without punishment
- words align with already taught letter/syllable content

### Tap-to-hear help

As a child, I want to tap items and hear them so that I can get help anytime.

Acceptance criteria:

- letters can be tapped to hear their sound
- syllables can be tapped to hear pronunciation
- words can be tapped to hear pronunciation
- this support is available inside learning activities
- audio response is fast and reliable

### Reward system

As a child, I want to earn small rewards so that learning feels fun.

Acceptance criteria:

- after lesson completion, the child earns one sticker or other simple reward
- earned rewards are stored persistently
- a child can view collected stickers
- the reward screen is short and positive
- rewards do not interrupt learning flow excessively

### Progress saving

As a child or parent, I want progress to be saved so that learning can continue later.

Acceptance criteria:

- completed lessons are stored
- unlocked worlds/lessons are stored
- earned stickers are stored
- last played point is stored
- returning to the app offers the next logical lesson

### Parent onboarding

As a parent, I want a quick setup so that my child can start immediately.

Acceptance criteria:

- parent can enter child name
- parent can set age
- parent can choose uppercase/lowercase preference
- parent can optionally choose narrator speed
- optional placement question can set approximate starting level
- onboarding can be completed in under one minute

### Parent dashboard

As a parent, I want to see simple progress so that I know how my child is doing.

Acceptance criteria:

- dashboard shows current world or level
- dashboard shows letters introduced or learned
- dashboard shows syllables practiced
- dashboard shows words completed or mastered
- dashboard is understandable without educational jargon
- dashboard is visually simple and not overloaded

### Parent settings

As a parent, I want to control basic app settings so that the experience suits my child.

Acceptance criteria:

- narrator can be turned on/off
- narrator speed can be adjusted
- music can be turned on/off
- uppercase/lowercase display can be selected
- progress reset is possible behind confirmation

## 11. Functional requirements

- app opens into child-friendly entry point
- primary CTA is immediate and obvious
- app should surface the next recommended activity automatically
- lesson order must follow predefined progression
- only appropriate content unlocks after prerequisite completion
- early content must only use introduced letters/syllables
- play instruction prompts, letter sounds, syllables, and words
- allow replay on tap
- store acquired stickers and progression state
- parent area must not be easy for child to enter accidentally

## 12. Non-functional requirements

- fast startup
- responsive taps
- reliable progress persistence
- large touch targets
- uncluttered layout
- no flashing visuals
- no stressful countdown timers
- phone portrait first
- tablet portrait supported

## 13. Content design requirements

### Letter order

Use productive early letters first, not alphabetical order:

- a
- m
- s
- t
- o
- p
- e
- i
- k
- u
- r
- l

### Syllables

Early syllables should mostly be CV patterns:

- ma, me, mi, mo, mu
- sa, se, si, so, su
- ta, te, ti, to, tu

### Vocabulary rules

Words should be:

- concrete
- imageable
- child familiar
- short
- mostly regular
- based on already taught material

Examples:

- mama
- tata
- pas
- sok
- sat
- pero
- kosa
- selo
- kolo
- ruka

### Delayed content

Do not prioritize in MVP:

- č / ć distinction
- đ / dž distinction
- ije / je rules
- harder clusters
- grammar explanations

## 14. Lesson system design

### Lesson composition

One lesson should contain 2–4 mini activities.

### Lesson duration

Target: 1 to 3 minutes.

### Difficulty logic

Early lessons:

- few options
- repeated target content
- obvious visuals

Later lessons:

- slightly more choices
- more mixed review
- broader word pool

## 15. Screen list

- Splash / loading
- Child home screen
- World map screen
- Lesson intro screen
- Activity screens (4 variants)
- Reward screen
- Sticker album screen
- Parent gate screen
- Parent onboarding screens
- Parent dashboard screen
- Parent settings screen

## 16. Example user flows

### First-time parent flow

1. Parent opens app
2. Sees setup prompt
3. Enters child basics
4. Chooses display/audio preferences
5. Optional placement question
6. App prepares child home

### First-time child flow

1. Child sees mascot and big button
2. Taps “Igraj”
3. Hears greeting
4. Starts first activity
5. Completes 2–3 tiny tasks
6. Earns sticker
7. Gets prompted to continue

### Returning child flow

1. Open app
2. Home shows continue state
3. Tap once to resume
4. Start next recommended lesson

Milestone 1 continuation rule:

- if onboarding is incomplete, route to parent onboarding instead of child continuation
- otherwise the home CTA should continue the last valid lesson if one exists
- if no valid last lesson exists, continue the first incomplete lesson in canonical world/lesson order
- if all available lessons are complete, offer the latest completed lesson again as review

## 17. Acceptance test scenarios

- child can start in one tap
- spoken guidance is sufficient
- progress persists across relaunches
- parent can understand dashboard quickly
- content follows Croatian progression

## 18. UX writing style guide

### Child-facing tone

- warm
- encouraging
- short
- playful

Examples:

- “Bravo!”
- “Odlično!”
- “Probaj još jednom.”
- “Idemo dalje!”

### Parent-facing tone

- clear
- supportive
- practical

## 19. Open product decisions

- tap-only vs drag support
- mascot identity
- letters vs syllables first in word-building (recommendation: syllables first)

Resolved for MVP implementation:

- uppercase-first display is the default child reading mode
- canonical content stays lowercase in data/schema; display case is applied in UI
- parent can switch uppercase/lowercase in onboarding and settings
- persistence is local-first and offline-first for MVP
- saved app state must be versioned and validated on restore
- parent gate uses a press-and-hold interaction after onboarding is complete

## 20. MVP backlog by priority

### P0

- child home
- guided continue flow
- 4 mini-game types
- audio playback
- progress save
- sticker reward
- parent onboarding
- parent dashboard
- parent settings

### P1

- smoother transitions
- sticker album polish
- better placement question
- more review lessons
- subtle animations

### P2

- sentence mode
- story mode
- Croatian special letters module
- adaptive review
- multi-profile support

## 21. Suggested engineering milestone breakdown

### Milestone 1

- app shell
- splash/loading route resolver
- content loader
- Zod schema validation
- cross-reference validation
- child home screen
- minimal parent gate
- parent onboarding
- persistence basics
- tests for content loading and persisted state restore

### Milestone 2

- mini-game engine
- hear-and-tap activity
- build syllable activity
- audio integration

### Milestone 3

- build word activity
- choose word activity
- progression unlock logic

### Milestone 4

- reward system
- sticker album
- parent dashboard
- settings polish

### Milestone 5

- content fill
- QA with real child flows
- UX polish
- MVP release prep

## 22. Future expansion notes

After validating the MVP, the best next features are:

- short sentences
- mini stories
- Croatian special letters
- lj / nj / dž teaching blocks
- adaptive review
- optional read-aloud recording

## 23. Final product statement

**Čarobno Čitanje** MVP is a Croatian-first early reading app that helps children take their first reading steps through sound recognition, syllable blending, and simple word play. It is designed for independent child use, fast parent setup, and short joyful learning loops.
