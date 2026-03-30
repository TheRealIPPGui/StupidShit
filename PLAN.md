# LockIn - Social Screen Time App

> Your friends decide when you touch grass.

## Concept

A social screen time management app where your friends (or "Lockers") have the power to lock you out of your phone — and you can do the same to them. Think BeReal meets Screen Time, but actually fun. Send freaky, funny, or motivational messages when you lock someone out. Compete on leaderboards. Earn streaks. Get roasted by your group chat for being chronically online.

---

## Target Audience

- **Primary:** High school and college students (ages 16-24)
- **Secondary:** Young professionals trying to be less phone-addicted
- **Key insight:** This demographic responds to social pressure, humor, and competition — not boring self-help tools

---

## Core Features

### 1. Friend-Controlled Screen Time ("LockIns")
- Add friends and form **Lock Groups** (like group chats, max ~10 people)
- Any member can initiate a **LockIn** on another member — temporarily restricting their app usage
- The locked person sees a **lock screen** with the custom message from whoever locked them
- LockIn durations: 15 min, 30 min, 1 hour, 2 hours, or custom
- **Mercy button**: Request early unlock (group votes on it, majority rules)

### 2. Custom Lock Screen Messages
- When you lock someone, you attach a message that displays on their lock screen
- **Freaky/funny/motivational message templates** built-in (categorized)
- **Custom text messages** — write whatever you want
- **Photo/meme attachments** — send a meme with the lock
- **Voice messages** — record a 10-second audio clip
- **AI-generated roasts** — auto-generate a roast based on their usage stats
- Messages are ephemeral (disappear after unlock) unless screenshot/saved

### 3. Screen Time Dashboard
- See your own screen time stats (daily, weekly, monthly)
- See your Lock Group members' screen time (opt-in transparency)
- **Shame Stats**: "You spent 4 hours on TikTok today. Your friend Jake spent 45 minutes."
- Weekly report cards shared in the group

### 4. Gamification & Social Features
- **Streaks**: Consecutive days staying under a self-set goal
- **Leaderboards**: Who has the lowest screen time in your group this week
- **Achievements/Badges**: "Grass Toucher" (under 2hrs/day for a week), "Phone Addict" (most locked person), "Warden" (locked the most friends)
- **Lock Wars**: Groups compete against other groups on collective screen time
- **Reactions**: React to someone's lock screen message (like iMessage reactions)

### 5. Smart Scheduling
- Set recurring LockIn schedules (e.g., "Lock me every weekday 9am-12pm for class")
- **Study Mode**: Group-wide lock where everyone gets locked simultaneously
- **Sleep Mode**: Auto-lock at bedtime, friends can extend it if you try to disable

### 6. App Allowlisting
- When locked, certain apps remain accessible (Phone, Messages, Maps — safety essentials)
- Users can customize their own allowlist
- Lock initiator can suggest blocking specific apps ("No TikTok for you")

---

## UI/UX Design Principles

### Visual Identity
- **Dark mode default** with vibrant accent colors (electric purple, neon green, hot pink)
- **Glassmorphism + bold typography** — modern, Gen-Z aesthetic
- **Animated micro-interactions** everywhere (satisfying lock animations, streak fire effects, confetti on achievements)
- **Meme-friendly**: The app itself should feel like it belongs on a finsta

### Key Screens
1. **Home**: Your current status (locked/free), active Lock Groups, quick-lock buttons
2. **Group View**: Group member list with live screen time, lock history, chat
3. **Lock Screen** (when locked): Full-screen takeover with message, timer countdown, mercy button
4. **Stats**: Personal dashboard with charts, streaks, achievements
5. **Profile**: Your badges, lock history, settings

### Design References
- BeReal (social pressure loop, time-sensitive engagement)
- Duolingo (gamification, streaks, guilt-tripping)
- Cash App (bold, youthful UI)
- Discord (group dynamics, reactions)

---

## Technical Architecture

### Cross-Platform Strategy: React Native + Expo
- **Why**: Single codebase for iOS, Android, and (via React Native Web) desktop
- **Expo** handles native APIs, OTA updates, and simplified builds
- Alternatively evaluate **Flutter** if performance on the lock screen overlay is critical

### Screen Time / App Blocking Implementation

| Platform | Approach |
|----------|----------|
| **iOS** | Apple Screen Time API (FamilyControls / DeviceActivityMonitor / ManagedSettings frameworks). Requires the "Family Controls" entitlement. The app uses `DeviceActivityMonitor` to track usage and `ManagedSettings` ShieldConfiguration to block apps. **Limitation**: Apple restricts this heavily — the locking user must be in a "family" or the user must self-authorize. We work within this by having users grant permission upfront and using the Managed Settings shield as our lock screen. |
| **Android** | UsageStatsManager for tracking + Device Admin API or Accessibility Service for overlay/blocking. More flexible than iOS. We can draw overlay screens and restrict app launches. |
| **Desktop** | Focus mode integration (macOS Focus/Screen Time APIs, Windows Focus Assist) or a lightweight background process that blocks app launches. Desktop is lower priority — MVP focuses on mobile. |

### Backend
- **Supabase** (PostgreSQL + Auth + Realtime + Edge Functions)
  - Free tier is generous: 500MB DB, 1GB storage, 50K monthly active users
  - Realtime subscriptions for instant lock notifications
  - Row-level security for group privacy
  - Auth with Apple Sign-In, Google Sign-In, phone number
- **Why Supabase over Firebase**: Cheaper at scale, SQL is more flexible, open-source (can self-host later)

### Push Notifications
- **Expo Push Notifications** (free, wraps APNs + FCM)
- Critical for the core loop: "Jake just locked you!" must arrive instantly

### Real-Time Communication
- Supabase Realtime (WebSockets) for live status updates within groups
- Lock events, mercy vote updates, reactions — all real-time

### AI Features (Optional/Later)
- **Roast generation**: Claude API (cheap, funny, safe with content filtering)
- Usage pattern analysis and suggestions

---

## Monetization Strategy (Cheap/Free for Users, Profitable for You)

### Freemium Model

**Free Tier (core experience):**
- 1 Lock Group (up to 5 members)
- Basic lock screen messages (text only)
- Standard screen time stats
- Basic achievements

**LockIn Pro — $1.99/month or $14.99/year:**
- Unlimited Lock Groups, up to 10 members each
- Photo/meme/voice lock screen messages
- AI-generated roasts
- Advanced stats and weekly reports
- Custom themes and lock screen designs
- Priority support

### Why This Works Financially

| Item | Monthly Cost |
|------|-------------|
| Supabase (free tier up to 50K MAU) | $0 |
| Supabase Pro (when scaling past free) | $25/mo |
| Apple Developer Account | $8.25/mo ($99/yr) |
| Google Play Developer Account | $2.08/mo ($25 one-time) |
| Domain + basic hosting | ~$10/mo |
| Claude API (for roasts, if enabled) | ~$5-20/mo depending on usage |
| **Total at launch** | **~$20-65/mo** |

**Break-even**: ~15-35 Pro subscribers covers all costs. After that, it's profit.

**Revenue projections (conservative)**:
- 1,000 users, 5% conversion = 50 Pro subs = ~$100/mo
- 10,000 users, 5% conversion = 500 Pro subs = ~$1,000/mo
- 100,000 users, 5% conversion = 5,000 Pro subs = ~$10,000/mo

Supabase scales affordably — even at 100K users, backend costs stay under $100/mo.

### Additional Revenue Streams (Later)
- **Lock Screen Theme Packs**: $0.99 each (seasonal, meme-themed, aesthetic packs)
- **Sound Packs**: Custom lock/unlock sounds ($0.99)
- **Group Competitions Entry**: Small buy-in competitions between groups (take a %)
- No ads. Ever. Ads kill the vibe for this demographic.

---

## Apple App Store Compliance

- **Screen Time API**: Must use Apple's official FamilyControls/ManagedSettings frameworks. No private APIs.
- **In-App Purchases**: All subscriptions through Apple IAP (Apple takes 15-30% cut — factored into pricing)
- **Privacy**: App Tracking Transparency prompt required. Minimal data collection. Privacy nutrition labels must be accurate.
- **Content**: Message content needs basic moderation/reporting. No unfiltered UGC without safety measures.
- **Age Rating**: 12+ (social features, mild humor). Parental gate if under 13 (COPPA).
- **Family Controls Entitlement**: Requires applying to Apple for the entitlement — they review your use case. Position it as a "social accountability tool" not parental controls.

---

## MVP Scope (v1.0)

**Phase 1 — Core Loop (4-6 weeks):**
1. Auth (Apple/Google Sign-In)
2. Create/join Lock Groups via invite link
3. Lock a friend with a text message + duration
4. Lock screen overlay with countdown + message
5. Basic screen time tracking
6. Push notifications for lock events
7. Mercy button with group voting

**Phase 2 — Social & Fun (2-4 weeks after v1):**
1. Photo/meme attachments on lock messages
2. Leaderboards and streaks
3. Achievements/badges
4. Reactions to lock messages
5. Weekly report cards

**Phase 3 — Monetization & Polish (2-3 weeks):**
1. Pro subscription with IAP
2. Advanced stats
3. Custom themes
4. AI roasts (Claude API integration)

**Phase 4 — Growth:**
1. Lock Wars (group vs group)
2. Desktop companion app
3. Widget support (iOS/Android)
4. Share cards for socials ("I got locked by @jake for 2 hours")

---

## Marketing Strategy

- **TikTok-first**: Short clips of people getting locked with funny messages. "POV: your friend locked you out during lecture." This content is inherently viral.
- **Instagram Reels**: Aesthetic lock screen showcases, streak flexes
- **College campus ambassadors**: Free Pro for students who promote at their school
- **Launch on Product Hunt** for tech-savvy early adopters
- **Reddit**: r/college, r/GetStudying, r/nosurf communities

---

## Name Options

| Name | Vibe |
|------|------|
| **LockIn** | Direct, punchy, Gen-Z slang ("we're locked in") |
| **TouchGrass** | Meme-y, funny, self-aware |
| **Warden** | The person locking you is the "warden" |
| **ScreenBlock** | Descriptive but boring |
| **Detox** | Clean but generic |

**Recommendation: LockIn** — it's a double meaning (lock your phone + "locked in" = focused), short, memorable, and very on-brand for the target demo.

---

## Summary

LockIn is a social screen time app that turns phone addiction into a multiplayer game. Friends lock each other out with funny messages, compete on leaderboards, and hold each other accountable — all wrapped in a bold, Gen-Z-native UI. Built cross-platform with React Native + Supabase to keep costs near zero at launch, with a $1.99/mo Pro tier that prints money at scale. No ads, no bloat, just vibes and accountability.
