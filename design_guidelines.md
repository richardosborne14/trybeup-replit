# TrybeUP Habit Tracking App - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern productivity apps (Notion, Streaks, Habitica) with gamification elements and social features. Mobile-first utility application prioritizing clarity, engagement, and ease of use.

## Color System
- **Primary Gradient**: Purple gradient from #7C3AED to #A855F7 (header backgrounds, primary CTAs)
- **Accent**: Teal #0891B2 (interactive elements, highlights, icons)
- **Status Colors**:
  - Green: Fully achieved habits/streaks
  - Yellow: Partially achieved goals
  - Red: Missed habits or alert indicators
- **Neutrals**: White backgrounds for cards, light grays for borders and dividers, dark text for readability

## Typography
- **Font Stack**: System fonts (-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto) for optimal performance
- **Hierarchy**:
  - Logo/Brand: Bold, 24px-28px
  - Page Titles: Semibold, 20px-24px
  - Habit/Card Titles: Medium, 16px-18px
  - Body Text: Regular, 14px-16px
  - Labels/Captions: Regular, 12px-14px
  - Streak Numbers: Bold, 32px-48px (large circular display)

## Layout System
- **Mobile-First Spacing**: Use Tailwind units of 2, 4, 6, and 8 primarily (p-2, p-4, m-6, gap-8)
- **Card Padding**: p-4 to p-6 internally
- **Section Spacing**: mb-6 to mb-8 between major sections
- **Container**: Full-width mobile with px-4 side padding, max-w-md centered for larger screens

## Component Library

### Navigation
- **Bottom Tab Bar** (mobile): Three tabs with icons and labels - "My Habits", "My Trybe", "My Coach"
- **Top Navigation Bar**: Contains payment icon, messages, notifications bell, and user profile avatar (right-aligned)
- **Back Buttons**: Simple arrow-left icon, positioned top-left of modals/detail views

### Cards & Containers
- **Habit Cards**: Rounded-lg, white background, shadow-md elevation, p-4 padding
  - Layout: Title/description top-left, large circular streak badge (64px diameter) center-right, category tag below title, goal frequency text, plus button bottom-right
  - Red indicator dot on right edge when action needed
  
- **Trybe Cards**: Grid layout (2 columns on mobile), rounded-lg, shadow
  - Avatar cluster at top, member/comment count badges, name and description text

- **Conversation Cards**: List layout, rounded border, p-3
  - Title, date, message count indicator

### Buttons & CTAs
- **Primary Button**: Purple gradient background, white text, rounded-full, px-6 py-3, semibold font
- **Secondary Button**: White background, teal or purple border, colored text, rounded-full
- **Icon Buttons**: Circular, 40px-48px diameter, shadow-sm, white or teal background
- **Plus Button**: Circular, teal background, white plus icon, floating or inline

### Forms & Inputs
- **Text Input**: Rounded-lg, border, p-3, placeholder text in gray
- **Search Bar**: Rounded-full, light gray background, magnifying glass icon left, p-3
- **Textarea**: Rounded-lg, border, p-3, min-height appropriate for notes
- **Number Input**: Centered, large font (24px), rounded border
- **Toggle Switch**: Rounded-full track, circular thumb, purple active state

### Modals & Overlays
- **Modal Container**: Centered overlay, rounded-xl top corners (or full rounded on mobile), white background, max-h-screen with scroll
- **Modal Header**: Title centered or left-aligned, close X button top-right
- **Modal Content**: p-6 padding, sections separated with mb-6
- **Modal Footer**: Sticky bottom, p-4, action buttons (Save, Next, etc.)

### Status Indicators
- **Streak Badge**: Large circular element (64px-80px), purple gradient background, white number text (32px-48px bold), centered
- **Category Tags**: Small rounded-full pills, 8px-12px font, light background with category-colored text or border
- **Progress Dots**: Small circles (8px-12px) showing completion status, green/yellow/red

### Calendar View
- **Grid Layout**: 7-column grid for days, square cells, gap-1
- **Day Cells**: Rounded, color-coded backgrounds (green/yellow/red), date number inside
- **Current Day**: Highlighted with border or distinct styling
- **Month/Year Selector**: Dropdown at top, centered, semibold font

### Chat Interface
- **Message Bubbles**: Rounded-2xl, p-3
  - User messages: Teal background, white text, aligned right
  - AI Coach messages: Light gray background, dark text, aligned left
- **Input Bar**: Fixed bottom, rounded-full input, send icon button right

### Specialty Elements
- **Diamond Logo**: Geometric diamond shape with stylized "A" design, blue and red color scheme
- **Avatar Grid** (Trybe creation): 3-4 column grid, circular avatars, selectable with border highlight
- **Type Selection Grid** (Habit creation): Category icons in rounded squares, 2-3 columns, tap to select with highlight state

### Pricing Modal
- **Layout**: Two-column grid (free vs premium), responsive to single column on mobile
- **Free Plan Card**: Basic white card with border, checkmark icons for features
- **Premium Plan Card**: Gradient accent background (primary/5 to accent/5), highlighted border, "Most Popular" badge at top
- **Feature Lists**: 
  - Free: Cloud sync, progress tracking, public Trybes, 10 AI messages/month
  - Premium: All free + private Trybes, unlimited AI chat, Trybe mentor abilities
- **Pricing Display**: Large bold numbers ($0 vs $10/month)
- **Payment Buttons**: Apple Pay and Google Pay icons in outlined buttons
- **Subscribe CTA**: Gradient primary button, full width

### Profile Page
- **Layout**: Full-page scrollable layout (not modal), gradient header with back button
- **Sections**:
  1. **Profile Picture & Basic Info**: Centered avatar (96px) with camera icon for editing, name and bio fields
  2. **Account Security**: Email change with confirmation notice, password change button
  3. **AI Coach Profile**: Gradient accent background container with lock icon and privacy notice
- **AI Profile Fields** (private, 2-column grid on desktop):
  - Strengths, Weaknesses, Goals, Interests
  - Family situation, Relationships, Spiritual beliefs
  - Work situation, Financial situation, Free time
- **Privacy Notice**: Prominent callout explaining AI-only usage of personal data
- **Action Buttons**: Cancel and Save buttons at bottom

### Messages Page (DM System)
- **Layout**: Full-page with conversation list and thread views
- **Conversation List**:
  - Search bar for filtering conversations
  - Each item shows: avatar, name, last message preview, timestamp
  - Unread badge (primary color, rounded-full) on conversations with unread messages
- **Message Thread**:
  - Gradient header with recipient name and avatar
  - Message bubbles: User (right, accent background), Recipient (left, card background)
  - Attachment buttons: Image and file icons (UI ready)
  - **@Trybe Mentions**: Special syntax `@[Trybe Name](trybe:trybe-id)`
    - Renders as underlined, primary-colored, clickable link
    - Allows users to share Trybes in conversations
  - Message input with send button
  - Back navigation to conversation list

### Notifications Page
- **Layout**: Full-page with tabbed interface (All/Unread)
- **Notification Types**:
  1. **Leaderboard** (Trophy icon, yellow): Position changes in challenges
  2. **Habit Reminder** (Bell icon, primary): Streak alerts and missing progress
  3. **Challenge** (Trending icon, green): New challenges and updates
  4. **Message** (Chat icon, teal): New DMs
  5. **General** (Bell icon, muted): Other activity
- **Visual Indicators**:
  - Unread: Blue dot on right, primary/5 background highlight
  - Read: Normal card background, no dot
- **Smart Notifications**:
  - Contextual messages: "Misha has overtaken you in the leaderboard on the Mountain Biking challenge in the Sports Buddies Trybe"
  - Actionable reminders: 'You haven\'t added anything to the "Post something you like about yourself" habit in a few days. Click here to talk to the AI coach about how to get back on track'
- **Interaction**: Click navigates to relevant section (habits, messages, coach, etc.)

## Interactions & States
- **Tap/Click States**: Scale down slightly (0.98) on active, subtle shadow increase on hover (desktop)
- **Modal Transitions**: Slide up from bottom on mobile, fade in with scale on desktop
- **Tab Switching**: Instant content swap, no complex transitions
- **Form Validation**: Red border and small error text below invalid fields
- **Loading States**: Spinner or skeleton placeholders, teal accent color
- **Success Feedback**: Brief checkmark animation or subtle green flash

## Images
No hero images required. This is a utility app focused on functional UI:
- **Logo**: Diamond-shaped icon with stylized "A" design (blue/red color scheme)
- **Avatars**: Circular user photos (40px-48px standard, 64px-80px for profiles)
- **Trybe Avatars**: Grid of member profile pictures (32px each in clusters)
- **Category Icons**: Simple line icons representing Physical, Mental, Nutrition, Productivity categories

## Responsive Behavior
- **Mobile (< 640px)**: Single column layouts, full-width cards, bottom tab navigation, stacked forms
- **Tablet (640px-1024px)**: Two-column grids for Trybes, wider modals (max-w-lg), side padding increases
- **Desktop (> 1024px)**: Centered container (max-w-2xl), three-column grids possible, hover states active

## Accessibility
- Sufficient contrast ratios (4.5:1 minimum for body text)
- Focus indicators on all interactive elements (2px teal outline)
- Tap targets minimum 44px for mobile
- Semantic HTML structure with proper heading hierarchy
- ARIA labels for icon-only buttons