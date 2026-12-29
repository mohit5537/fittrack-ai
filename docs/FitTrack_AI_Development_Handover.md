# FitTrack AI --- Development Handover & Setup Guide

**Purpose:** A self-contained handover of the FitTrack AI decisions,
machine setup, run instructions and next steps, so development can
continue in a separate conversation.

**Last updated:** 12 December 2026\
**Status:** Expo project created and successfully opened in Expo Go on
iPhone using tunnel mode.

## 1. Project overview

**Project:** FitTrack AI

Build a personal fitness and nutrition tracking app for iOS and Android,
with future App Store and Google Play publication.

### Requirements discussed

-   Shared iOS and Android application.
-   English and Telugu language support.
-   Premium, modern design with dark and light themes.
-   Offline-first logging with cloud synchronisation.
-   Workout logging: exercise, muscle group, sets, reps, weights,
    duration and cardio details.
-   Food logging: meals, ingredients, portions, calories, protein,
    carbohydrates, fats and fibre.
-   Weight tracking, progress charts and InBody/body-composition
    history.
-   AI-assisted interpretation of natural-language workout and meal
    entries in Telugu or English.
-   AI fitness assistant for progress, training, recovery and nutrition
    insights.
-   Future support for meal photos.

The immediate product priority is a reliable **workout logging module**.
Add nutrition, progress tracking, cloud sync and AI incrementally.

## 2. Technology decisions

  Area                       Selected / proposed
  -------------------------- --------------------------------------------------------------
  Mobile                     React Native + Expo
  Language                   TypeScript
  Navigation                 Expo Router
  Offline database           `expo-sqlite`
  Secure local credentials   `expo-secure-store`
  Cloud backend              Supabase (PostgreSQL, authentication, storage)
  AI                         OpenAI API through a secure backend / Supabase Edge Function
  Localisation               `i18next`, `react-i18next`, `expo-localization`
  Icons                      `lucide-react-native`
  Image selection            `expo-image-picker`
  Builds                     Expo EAS Build
  Source control             Git; GitHub repository still to be decided

These are selected/proposed technologies, not a claim that all packages
or services are already configured.

## 3. Development machine

The user is developing on a MacBook Air.

  --------------------------------------------------------------------------
  Item                        Reported value
  --------------------------- ----------------------------------------------
  Processor                   Apple M-series (exact chip not confirmed)

  RAM                         16 GB

  macOS                       Reported as "Golden Gate 27.0.1"

  Node.js                     `v24.22.1`

  npm                         `11.19.1`

  Homebrew                    `7.0.21`

  Git                         `2.56.1`

  Watchman                    `2026.12.07.00`

  Xcode                       `27.2`, build `27B52`

  Xcode developer directory   `/Applications/Xcode.app/Contents/Developer`

  ADB                         `1.0.41`, version `37.0.3-16887417`

  Android CLI                 `1.1.17123800`

  Expo SDK                    Not yet recorded; inspect `package.json`
  --------------------------------------------------------------------------

Both iPhone and Android are intended as test devices. Exact device
models and OS versions remain unknown.

## 4. Android SDK configuration

Confirmed Android SDK location:

``` text
/Users/kannekanti/Library/Android/sdk
```

The following lines were added to `~/.zshrc`:

``` bash
export ANDROID_HOME="$HOME/Library/Android/sdk"
export PATH="$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$ANDROID_HOME/cmdline-tools/latest/bin:$PATH"
```

The user reloaded the configuration with:

``` bash
source ~/.zshrc
```

Verified outputs included:

``` text
ANDROID_HOME:
/Users/kannekanti/Library/Android/sdk

Android Debug Bridge version 1.0.41
Version 37.0.3-16887417
Installed as /Users/kannekanti/Library/Android/sdk/platform-tools/adb
Running on Darwin 27.0.0 (arm64)
```

Android Studio screenshots showed: - Android SDK Platform API 37
installed. - Android Emulator installed. - Android SDK Platform-Tools
installed. - Android SDK Build-Tools installed; an update was shown. -
Android SDK Command-line Tools (latest) was initially missing and the
user was instructed to install it. - `sdkmanager --version` later
returned `1.1.17123800` after displaying a deprecation notice and
downloading the newer Android CLI. The command did return a version.

Do not assume more than the above. If Android native build tools need
troubleshooting, inspect Android Studio's SDK Tools screen and verify
paths.

## 5. Xcode and iOS Simulator

Verified:

``` bash
xcode-select -p
# /Applications/Xcode.app/Contents/Developer

xcodebuild -version
# Xcode 27.2
# Build version 27B52

xcrun simctl list devices available
```

Available simulator list included iPhone 18 Pro Max, iPhone 17e, iPhone
Air, iPhone 17, iPhone 18 Pro and iPads under iOS 27.2. They were shown
as Shutdown at the time of checking.

## 6. Project location and current status

Project folder:

``` text
~/Developer/fittrack-ai
```

Project creation command used:

``` bash
mkdir -p ~/Developer
cd ~/Developer
npx create-expo-app@latest fittrack-ai
```

The Expo app was started successfully. Metro and Expo Router bundled
successfully; the terminal showed a local Expo URL and web preview.

**Important connection finding:** LAN mode initially failed to maintain
a connection to the iPhone. Tunnel mode fixed it. The user confirmed the
application now opens and works perfectly in Expo Go.

### Known working startup command

``` bash
cd ~/Developer/fittrack-ai
npx expo start --tunnel
```

Wait for the new QR code, then scan it with Expo Go. Do not reuse an old
QR code or stale URL.

### Daily run procedure

1.  Open Terminal.

2.  Run:

    ``` bash
    cd ~/Developer/fittrack-ai
    npx expo start --tunnel
    ```

3.  Wait for Metro and the QR code.

4.  Open Expo Go on the iPhone and scan the newly displayed QR code.

5.  Keep the Terminal process running while testing.

6.  Stop the server with `Control + C`.

If Expo asks to install `@expo/ngrok` for tunnel mode, approve the
installation.

### Useful Expo commands

``` bash
# Known working mode
npx expo start --tunnel

# Try LAN only if the local network supports device-to-device traffic
npx expo start --lan

# Clear Metro cache during troubleshooting
npx expo start --tunnel --clear

# CLI help
npx expo start --help
```

## 7. Prerequisites before running

### Current Expo Go workflow

-   Mac is powered on and connected to the internet.
-   Node.js and npm are installed.
-   Project dependencies are installed in `~/Developer/fittrack-ai`.
-   Expo Go is installed on the iPhone.
-   Start Expo using tunnel mode (the known working method).
-   Keep the Mac online and the Expo server running while testing.

### Android native development

-   Android Studio installed.
-   Android SDK installed.
-   `ANDROID_HOME` points to the SDK folder.
-   `adb` is available in Terminal.
-   Android Emulator and a virtual device are installed if using an
    emulator.

### iOS native development

-   Xcode installed.
-   Xcode command-line tools selected.
-   iOS Simulator runtime and device available.
-   Physical-device native development builds may require
    signing/provisioning setup.

### Verification commands

``` bash
node -v
npm -v
git --version
brew --version
watchman --version

echo "$ANDROID_HOME"
adb version
sdkmanager --version

xcode-select -p
xcodebuild -version
xcrun simctl list devices available
```

## 8. Open the project

``` bash
cd ~/Developer/fittrack-ai
code .
```

If `code` is not available in Terminal, open VS Code and use **File →
Open Folder**, then select `~/Developer/fittrack-ai`.

The project was created from the Expo Router TypeScript-compatible
template. Inspect its current files and `package.json` before making
changes or adding packages.

## 9. Proposed packages

Install only when needed and match versions to the Expo SDK already in
the project. Use `npx expo install` for Expo-managed native packages.

Potential Expo-managed packages:

``` bash
npx expo install expo-sqlite
npx expo install expo-secure-store
npx expo install expo-image-picker
npx expo install expo-localization
```

`expo-router` may already be installed by the template; check first.

Potential JavaScript packages:

``` bash
npm install @supabase/supabase-js
npm install react-native-url-polyfill
npm install i18next react-i18next
npm install lucide-react-native
```

Do not install everything at once. Add dependencies incrementally and
verify the app after each phase.

## 10. Design direction

The user explicitly selected: - Modern, premium UI. - Dark mode and
light mode. - Telugu and English language switching.

An illustrative dashboard discussed contained: - Current weight. - Daily
calorie intake. - Workouts completed this week. - Walking distance. -
Quick actions: Log Workout, Log Food, Log Weight and View Progress.

This was a **concept only**; the dashboard has not yet been implemented.

### Suggested implementation sequence

1.  Inspect generated project and package versions.
2.  Build app shell, navigation and theme support.
3.  Build dashboard screen.
4.  Implement workout logging form.
5.  Add workout history and detail screens.
6.  Persist workouts locally with SQLite.
7.  Add Telugu/English translations.
8.  Add nutrition logging.
9.  Add weight and InBody tracking.
10. Add Supabase authentication and cloud sync.
11. Add secure AI integration.

## 11. Backend and AI plan

### Supabase --- not configured yet

Planned uses: - User authentication. - PostgreSQL database. - Cloud
storage for optional images. - Synchronisation between devices.

Still to do: - Create Supabase project. - Design schema and
migrations. - Configure authentication and row-level security. -
Implement offline-to-cloud sync and conflict handling.

### OpenAI API --- not implemented yet

Planned capabilities: - Interpret natural-language workout entries in
Telugu and English. - Identify exercises, muscle groups, equipment, sets
and reps when supplied. - Interpret meal descriptions, ingredients,
portions and cooking methods. - Estimate calories/macros with
uncertainty. - Provide progress summaries and coaching insights.

**Security:** Never put an OpenAI secret API key in the mobile app or a
client-side environment variable. Call the AI service through a secure
backend or Supabase Edge Function. Add usage limits and privacy
controls.

## 12. Free development and publication plan

The user wants to use free tiers for initial development and testing
where practical.

-   Expo Go is available for free initial testing.
-   Expo EAS has free-tier allowances; check current quotas before
    relying on them.
-   Supabase offers a free tier, subject to quotas and inactivity/pause
    rules.
-   GitHub can host a private source repository.
-   OpenAI API usage is billed separately; do not assume AI usage is
    free.

Store publication is a later phase: - Apple App Store distribution
requires Apple Developer Program membership. - Google Play publication
requires a Play Console developer account. - Recheck fees, identity
requirements and testing rules at publication time.

## 13. Development rules

-   Make small, verifiable changes.
-   Keep the project runnable after each milestone.
-   Inspect the installed Expo SDK before choosing package versions.
-   Use `npx expo install` for Expo-managed native modules.
-   Keep secrets out of source control.
-   Ignore `.env` files in Git.
-   Use database migrations for Supabase schema changes.
-   Make workout logging work offline.
-   Distinguish measured values from AI-estimated calories/macros.
-   Do not claim cloud sync or AI is working until implemented and
    tested.
-   Test on iOS and Android, not only the web preview.

## 14. Open questions

Resolve these as development proceeds:

1.  Exact Apple Silicon chip (M1/M2/M3/M4/M5).
2.  Confirm exact macOS version shown in **Apple menu → About This
    Mac**; user reported "Golden Gate 27.0.1".
3.  Exact iPhone and Android device models and OS versions.
4.  Preferred Android emulator device.
5.  Whether to create a private GitHub repository and its desired name.
6.  Final app display name, icon, iOS bundle identifier and Android
    application ID.
7.  Should the initial language follow the phone setting, or default to
    English/Telugu?
8.  Is this initially a single-user personal app, or should multi-user
    accounts be supported from the start?
9.  AI usage limits and which AI features should be prioritised.
10. Should Supabase be introduced after local workout logging is stable,
    or during the first milestone?

## 15. Prompt for the dedicated development conversation

Start a separate conversation and attach this Markdown file. Use this
prompt:

> Continue development of my FitTrack AI mobile application using the
> attached development handover document as the source of truth.
>
> I am developing on an Apple Silicon MacBook Air with 16 GB RAM.
> Node.js, npm, Homebrew, Git, Watchman, Android Studio, Android SDK and
> Xcode are installed. Android SDK environment variables are configured.
> The Expo project already exists at `~/Developer/fittrack-ai`.
>
> The project runs successfully using `npx expo start --tunnel`, and I
> have confirmed it opens in Expo Go on my iPhone.
>
> The selected stack is React Native + Expo + TypeScript, with planned
> SQLite offline storage, Supabase cloud sync, Telugu/English support,
> dark/light themes and secure OpenAI integration.
>
> First inspect the existing project structure and `package.json`. Do
> not recreate the project or reinstall existing tools. Guide me
> incrementally to build the premium dashboard and workout logging
> module. Give exact file paths and code changes, and ask me to verify
> each milestone before proceeding.

------------------------------------------------------------------------

**End of handover document.**

------------------------------------------------------------------------

# Product Direction Update --- 12 December 2026

This section records the latest decisions and supersedes any earlier
open questions that conflict with them.

## 16. Confirmed product decisions

  ---------------------------------------------------------------------
  Topic                              Confirmed decision
  ---------------------------------- ----------------------------------
  Working project name               **FitTrack AI** remains the
                                     working name

  Final public-facing name           To be explored later; a more
                                     distinctive, practical or
                                     regional-language name may be
                                     chosen

  Initial audience                   Build for the user's personal
                                     fitness journey first, but
                                     architect the product for other
                                     users too

  Product model                      Multi-user application with
                                     individual accounts and private
                                     user data

  Languages for first release        Telugu and English

  First AI feature                   Natural-language workout logging
                                     in Telugu and English

  Platforms                          iOS and Android

  Cross-device continuity            The same account must synchronise
                                     its data between iPhone and
                                     Android

  Initial design focus               Product design, user experience
                                     and beginner-friendly workflows
                                     before expanding into advanced
                                     features
  ---------------------------------------------------------------------

The app should be useful to complete beginners, people returning to
exercise after a break, and experienced gym users. Avoid assuming that
every user knows exercise names, gym terminology, training splits or
nutrition terms.

## 17. Product principles and experience goals

1.  **Beginner-friendly by default:** Use plain language, explain
    unfamiliar terms, provide sensible defaults and avoid overwhelming
    first-time users.
2.  **Fast logging:** A user should be able to record a workout with
    minimal typing and minimal navigation.
3.  **Telugu-first AI capability:** Telugu natural-language workout
    descriptions must be a first-class input, not an afterthought.
    English must work too.
4.  **User control:** AI suggestions are drafts or estimates. Users must
    be able to review, correct and confirm before saving.
5.  **Honest estimates:** Distinguish user-entered facts, device
    measurements, database-derived values and AI estimates. Show
    uncertainty where appropriate.
6.  **Offline resilience:** Users should be able to record workouts
    without a network connection. Changes sync when connectivity
    returns.
7.  **Cross-platform consistency:** The same account should see the same
    workout history and progress on iPhone and Android.
8.  **Privacy by design:** Each user's health and fitness records must
    be private and protected by server-side authorisation.
9.  **Progress without pressure:** Encourage consistency and recovery;
    avoid shaming language, unrealistic targets or excessive
    calorie-burn emphasis.
10. **Accessible interface:** Readable text, clear contrast, large tap
    targets and simple navigation.

## 18. Beginner-focused feature ideas

These are product proposals, not yet implemented features. Prioritise
them after the core design and workout logging flow are agreed.

### A. Beginner onboarding

-   Ask the user's goal: general fitness, fat loss, muscle building,
    strength, mobility, endurance or returning to exercise.
-   Ask about experience level: beginner, intermediate or advanced.
-   Let users choose home workouts, gym workouts or a combination.
-   Capture available equipment and preferred training days.
-   Ask whether the user has injuries, pain or movement limitations,
    with a clear option to skip and a reminder to seek qualified medical
    advice for health concerns.
-   Explain why each onboarding question is asked.
-   Allow users to edit their profile and goals later.

### B. Guided exercise library

-   Search by exercise name, muscle group, equipment or movement type.
-   Provide clear instructions, target muscles, equipment, beginner
    alternatives and common form mistakes.
-   Offer a simpler alternative when a movement is too difficult or
    equipment is unavailable.
-   Use reviewed demonstrations or illustrations; do not rely on
    AI-generated exercise instructions as the sole safety source.
-   Mark exercises that may require extra care and encourage
    professional guidance where appropriate.

### C. Workout planning and logging

-   Simple routines for full body, upper/lower body and push/pull/legs,
    with beginner-appropriate plans.
-   A workout screen that supports sets, reps, weight, duration,
    distance and perceived effort as relevant.
-   Rest timer and optional reminders.
-   Copy/repeat a previous workout.
-   Allow bodyweight exercises and walking/cardio, not only gym weight
    training.
-   Edit or delete an entry and preserve a clear history of changes
    where appropriate.
-   Show weekly consistency and gradual progression, not just volume or
    calories burned.

### D. Progress and habit support

-   Weight trend rather than reacting to one daily measurement.
-   Workout frequency, exercise progression and walking/activity
    history.
-   Optional body measurements and InBody records.
-   Personal records and milestone celebrations.
-   Rest-day and recovery prompts.
-   Gentle reminders that can be turned off or customised.
-   Weekly summaries with achievable next steps.

### E. Nutrition (later phase)

-   Meal logging in Telugu and English.
-   Portion and ingredient clarification.
-   Calories and macros with confidence ranges or estimates.
-   Saved meals and frequently eaten foods.
-   Manual corrections to food estimates.
-   Clearly distinguish packaged-food label values from estimated
    home-cooked recipes.

### F. Accessibility and usability

-   Telugu and English UI labels and help text.
-   Language switch available in settings and, ideally, during
    onboarding.
-   Large buttons for workout logging.
-   Clear empty states that explain what to do next.
-   Helpful examples in Telugu and English.
-   Support for screen readers and dynamic text where feasible.

## 19. First AI feature --- Telugu/English natural-language workout logging

This is the first AI capability to design and implement.

### User experience goal

A user should be able to type or paste a workout description naturally,
in Telugu, English or a mixture of both. The system should interpret the
description and prepare a structured workout entry for the user to
review.

Example English input:

> Today I did chest press, 3 sets of 12 reps at 20 kg, then walked on
> the treadmill for 15 minutes at 4 km/h.

Example Telugu input:

> ఈరోజు చెస్ట్ ప్రెస్ 20 కేజీలతో 12 రెప్స్ చొప్పున 3 సెట్లు చేశాను. తర్వాత ట్రెడ్‌మిల్ మీద 4 కిలోమీటర్ల
> స్పీడ్‌తో 15 నిమిషాలు నడిచాను.

Example mixed-language input:

> Chest press 20 kg 3 sets 12 reps చేశాను. Treadmill 15 mins 4 kmph.

### Structured interpretation

The AI should identify, when stated: - Workout date and approximate
session time (do not invent if absent). - Exercise name and a canonical
exercise identifier where confidently matched. - Muscle group or
movement category. - Equipment. - Number of sets. - Repetitions per
set. - Weight and unit (kg/lb). - Duration, distance, speed, incline or
resistance for cardio. - Rest periods if supplied. - Perceived effort or
notes if supplied.

### Review-before-save interaction

1.  User enters a natural-language description.
2.  App sends the text securely to the AI backend.
3.  AI returns structured data plus any uncertain or missing fields.
4.  App displays a review screen with editable exercise cards.
5.  Ambiguous details are highlighted and the user can correct them.
6.  User confirms; only then is the workout saved.
7.  The structured workout is stored locally and queued for cloud sync.

The app must not silently guess missing weights, reps, dates or
durations. If a value is absent, leave it blank or ask a concise
clarification. If exercise matching is uncertain, show likely matches
and ask the user to choose.

### Suggested internal response shape

The implementation team can define a validated JSON schema similar to
this (the final schema must be versioned and validated server-side):

``` json
{
  "language_detected": "te",
  "workout_date": null,
  "exercises": [
    {
      "user_text": "చెస్ట్ ప్రెస్",
      "canonical_exercise_id": null,
      "display_name": "Chest Press",
      "muscle_groups": ["chest"],
      "equipment": "machine",
      "sets": [
        {
          "reps": 12,
          "weight": 20,
          "weight_unit": "kg"
        },
        {
          "reps": 12,
          "weight": 20,
          "weight_unit": "kg"
        },
        {
          "reps": 12,
          "weight": 20,
          "weight_unit": "kg"
        }
      ],
      "confidence": 0.92,
      "needs_confirmation": false
    }
  ],
  "cardio": [
    {
      "activity": "treadmill walk",
      "duration_minutes": 15,
      "speed_kmh": 4,
      "incline_percent": null,
      "distance_km": null,
      "needs_confirmation": false
    }
  ],
  "clarifying_questions": []
}
```

This is an illustrative contract, not an implemented API. In production,
validate all fields against a strict schema and reject malformed or
unsupported values.

### Accuracy and safety rules

-   Preserve the original user text alongside the structured
    interpretation.
-   Do not invent sets, reps, loads, distances, dates or calories.
-   Ask when units or exercise names are ambiguous.
-   Handle Telugu script, transliterated Telugu and Telugu-English
    code-switching.
-   Do not treat AI confidence as proof of correctness.
-   Do not automatically prescribe heavier weights based only on an
    AI-parsed log.
-   Estimated calories burned should be optional and clearly labelled as
    estimates; they are not the primary measure of workout quality.
-   Let users edit the exercise name and every extracted field.
-   Log model/version and parsing timestamp for debugging, while
    respecting privacy and retention policies.

### Suggested technical flow

``` text
React Native app
   |
   | Natural-language Telugu / English text
   v
Authenticated secure backend endpoint
   |
   | Validate user, rate limit, minimise data
   v
OpenAI API
   |
   | Structured response
   v
Backend schema validation + normalisation
   |
   v
App review/edit screen
   |
   | User confirms
   v
SQLite local database + pending sync queue
   |
   | Network available
   v
Supabase authenticated cloud records
   |
   v
Same account on iPhone / Android
```

Do not call the OpenAI API directly with a secret key embedded in the
mobile application. The backend must authenticate the user, enforce
quotas and avoid exposing one user's data to another.

## 20. Multi-user accounts and iPhone/Android synchronisation

The product should be designed for multiple users from the beginning,
even though the first development and testing will focus on one personal
account.

### Expected behaviour

-   A user registers or signs in on iPhone.
-   The user logs workouts and other data.
-   The same user signs in on Android.
-   The app downloads and displays that user's records.
-   A workout entered offline is saved locally and synchronises when the
    device reconnects.
-   Updates from one device eventually appear on the other device.

### Proposed data ownership model

-   Every user-owned record has a stable ID and `user_id`.
-   Supabase Row Level Security (RLS) ensures users can access only
    their own records.
-   Use server timestamps and client-generated stable IDs to support
    reliable sync.
-   Keep a local SQLite database on each device.
-   Maintain a sync queue for creates, updates and deletes.
-   Track sync state (pending, synced, failed) and retry safely.
-   Use idempotent upserts or another documented conflict-safe strategy.
-   Define a conflict policy before implementing simultaneous edits. A
    simple last-write-wins policy may be acceptable for some fields, but
    should not silently discard important workout data.
-   Provide a visible sync status and a retry action.
-   Never assume a successful local save means cloud sync has completed.

### Important design decisions still needed

-   Email/password, Apple sign-in, Google sign-in, or a combination.
-   Whether a user can be signed in on multiple devices simultaneously.
-   How account deletion and data export should work.
-   How long AI request logs and uploaded images should be retained.
-   Whether users can export workouts as CSV/JSON.

## 21. Design phase --- screens to explore

Before implementing advanced backend features, create a consistent
design system and map the user journeys.

Suggested initial screens: 1. Welcome / sign in / create account. 2.
Beginner-friendly onboarding and goal setup. 3. Home dashboard. 4. Start
workout / choose routine. 5. Active workout logger. 6. Natural-language
AI workout entry. 7. AI interpretation review and correction. 8. Workout
history and workout details. 9. Exercise library and exercise detail.
10. Progress overview. 11. Profile, preferences, language and theme
settings.

Later screens: - Food and nutrition logging. - Weight and body
measurements. - InBody report history. - Weekly insights and AI coach. -
Notification and reminder preferences. - Account, privacy, data export
and delete-account controls.

### Suggested bottom navigation

Keep the main navigation simple. A possible first design is: - Home -
Workouts - Progress - Profile

A prominent "Log workout" action can be available from Home and
Workouts. Nutrition can be added as a first-class destination when that
module is ready. Validate this with a clickable prototype before
finalising.

## 22. Updated delivery phases

  Phase   Deliverable
  ------- ----------------------------------------------------------------
  0       Development environment and Expo app running --- completed
  1       Design system, navigation and dashboard
  2       Workout logging and local SQLite persistence
  3       Telugu/English AI workout interpretation and review flow
  4       Multi-user authentication and Supabase sync across iOS/Android
  5       Exercise library, beginner plans and progress tracking
  6       Nutrition and meal logging
  7       AI insights, reports, notifications and refinement
  8       Security, accessibility, QA and store release preparation

The order of phases 3 and 4 can be adjusted if implementation reveals
that account infrastructure is needed earlier. The first usable workout
logger should not be blocked on AI or cloud sync.

## 23. Revised open questions

The following are the remaining product/design questions. Resolve them
in the dedicated development conversation; do not block the initial
visual design on every answer.

1.  **Audience and positioning:** Should the first release focus on gym
    beginners, general fitness beginners, or both?
2.  **Sign-in:** Preferred initial options: email/password, Google,
    Apple, or email plus social sign-in?
3.  **Workout input:** Should the first AI logger accept typed text
    only, or should voice input be included in the first release?
    Recommendation: typed text first, voice later.
4.  **Telugu input:** Should we support Telugu script and Telugu written
    in English letters (transliteration) from the first AI release?
    Recommendation: yes, both if model quality and validation are
    acceptable.
5.  **Exercise catalogue:** Start with a curated standard exercise
    library, with user-created custom exercises as a fallback?
6.  **Beginner plans:** Should the app include ready-made beginner
    plans, or initially let users log their own routines only?
7.  **Privacy:** Should workout and profile data be private by default,
    with no social feed or public sharing in the first release?
    Recommendation: yes.
8.  **Design preference:** Do you prefer a calm wellness look, a
    performance/gym look, or a balanced premium look? Recommendation:
    balanced premium, approachable for beginners.
9.  **Language behaviour:** Follow the phone language on first launch,
    with a manual switch in settings? Recommendation: yes.
10. **Nutrition priority:** Should meal logging be the next major
    feature after workout logging and cross-device sync?

## 24. Updated prompt for the dedicated development conversation

Attach this updated handover document and use:

> Continue the FitTrack AI project using this document as the current
> source of truth. The project already exists at
> `~/Developer/fittrack-ai` and runs successfully with
> `npx expo start --tunnel`; Expo Go on my iPhone has been tested
> successfully.
>
> The app is a multi-user fitness application for iOS and Android. It
> should support Telugu and English, dark/light themes,
> beginner-friendly experiences, offline-first workout logging, and
> account-based synchronisation between iPhone and Android.
>
> The first AI feature must understand natural-language workout
> descriptions in Telugu and English, convert them into editable
> structured exercise/set/rep/weight/cardio entries, and require user
> confirmation before saving. AI must not invent missing workout values.
> Secure AI calls must go through a backend.
>
> Start with the design phase. Inspect the existing project and
> package.json before changing anything. Do not recreate the project or
> reinstall tools that are already present. First propose the app
> information architecture, beginner onboarding, design system,
> navigation and key screen wireframes. Then implement one screen at a
> time with exact file paths and code, and ask me to verify each
> milestone before proceeding.

------------------------------------------------------------------------

# Confirmed Design Decisions & Next Implementation Plan --- 12 December 2026

This section records the user's latest selections. These decisions
supersede the corresponding unresolved questions in Section 23.

## 25. Confirmed design decisions

  -----------------------------------------------------------------------
  Decision                            Confirmed direction
  ----------------------------------- -----------------------------------
  Audience                            Both gym beginners and general
                                      fitness beginners

  AI input                            Typed text and voice from the
                                      beginning

  Telugu input                        Telugu script and Telugu written
                                      using English letters
                                      (transliteration)

  Languages                           Telugu and English

  Visual direction                    Balanced premium: fitness +
                                      wellness

  Workout plans                       Include ready-made plans and custom
                                      workouts

  Working name                        FitTrack AI remains the working
                                      project name

  Platforms                           iOS and Android

  Account model                       Multi-user, with each user's
                                      records private

  Cross-device data                   Same account synchronises between
                                      iPhone and Android
  -----------------------------------------------------------------------

## 26. Design implications

### Audience: gym beginners and general fitness beginners

The experience must not assume that every user goes to a gym or knows
exercise terminology.

Onboarding should let a user choose their preferred environment: -
Gym. - Home. - Outdoors / walking. - Mixed training.

The app should adapt its language, exercise suggestions and plan choices
to the user's experience level and available equipment. A beginner
should be able to start with walking, bodyweight movements or a simple
gym routine without being pushed into an advanced training split.

### Visual direction: balanced premium fitness + wellness

Use a calm, confident visual language: - Clear hierarchy and generous
spacing. - Premium typography and consistent iconography. - A restrained
colour system with accessible contrast. - Dark and light themes designed
as first-class experiences. - Fitness progress visualisations that are
encouraging rather than competitive or intimidating. - Large, obvious
primary actions for logging a workout. - Plain-language labels, helpful
empty states and short explanations.

Avoid a bodybuilding-only aesthetic, excessive neon, dense dashboards
and too many metrics on the home screen. The first screen should make
the next useful action obvious.

### Ready-made and custom workout plans

Support two equal entry paths: 1. **Choose a plan:** Browse
beginner-friendly ready-made plans by goal, environment, equipment,
experience and weekly availability. 2. **Create your own:** Start from a
blank workout, add exercises, or save a completed workout as a reusable
custom routine.

Users should be able to edit a ready-made plan and make it their own.
Plans must be clearly labelled by level and equipment requirements. Do
not present a plan as medical or rehabilitation advice.

## 27. Voice and typed AI workout logging --- first AI feature

Typed and voice input are both required from the beginning of the first
AI workout-logging release.

### Input modes

**A. Typed input** - Telugu script, e.g. a workout description typed in
Telugu. - Telugu transliteration, e.g. Telugu words written using
English letters. - English. - Mixed Telugu-English / code-switching.

**B. Voice input** - Record or dictate a workout description in Telugu
or English. - Where supported, accept Telugu-English mixed speech. -
Show the recognised transcript before interpreting it. - Let the user
edit the transcript if speech recognition misheard an exercise, number,
unit or name. - Only after transcript confirmation (or an explicit user
preference to skip transcript review) should the AI parse the workout.

### Recommended voice pipeline

``` text
User taps microphone
        |
        v
Record / capture speech
        |
        v
Speech-to-text transcription
        |
        v
Display transcript for review and correction
        |
        v
AI workout parser
        |
        v
Structured exercise and set details
        |
        v
User reviews and confirms
        |
        v
Save locally -> sync to cloud when online
```

Keep speech recognition and workout interpretation as separate stages.
This makes it easier to identify whether an error came from
transcription or workout parsing.

### Telugu and transliteration handling

The parser should accept: - Native Telugu script. - Telugu written in
Latin characters. - English. - Mixed Telugu and English in the same
sentence.

Preserve the original text and the speech transcript for user review.
Normalise exercise names to a curated exercise catalogue only when the
match is sufficiently certain. Do not silently change a user's intended
exercise.

### Voice privacy and UX

-   Ask for microphone permission only when the user first chooses voice
    logging.
-   Explain why microphone access is needed.
-   Show a clear recording state and a cancel action.
-   Do not record continuously in the background.
-   Provide a typed alternative at all times.
-   Communicate whether audio is processed on-device or sent to a
    service.
-   Define audio retention and deletion behaviour before launch; avoid
    retaining raw audio unless there is a clear product need and user
    consent.
-   Handle speech recognition unavailability and network failure
    gracefully.

**Implementation note:** Voice support depends on selecting and
validating a speech-to-text approach that performs adequately for
Telugu, Telugu-English code-switching and the supported iOS/Android
versions. Do not promise accurate mixed-language recognition until
tested with real users and representative recordings. The selected
speech service/provider is not yet decided.

## 28. Revised user journeys and screen map

### First-time user journey

1.  Welcome screen with a clear explanation of the app.
2.  Sign up / sign in.
3.  Choose app language (Telugu or English); allow changing it later.
4.  Choose primary environment: gym, home, outdoors or mixed.
5.  Choose experience level: beginner, returning, intermediate or
    advanced.
6.  Choose goals and weekly availability.
7.  Optionally select equipment and preferred activities.
8.  Land on a simple dashboard with one clear next action.

Collect only information needed for the experience. Allow users to skip
non-essential questions and edit their answers later.

### Core navigation proposal

Use a simple four-destination bottom navigation: - **Home** --- today's
overview and quick actions. - **Workouts** --- plans, exercise library,
custom routines and workout history. - **Progress** --- weight,
consistency and performance trends. - **Profile** --- goals, language,
theme, account, privacy and settings.

Keep a prominent **Log Workout** action available from Home and
Workouts. Add Nutrition as a dedicated destination when that module is
introduced, rather than overcrowding the first release.

### Key screens for the first design prototype

1.  Welcome / authentication.
2.  Language and beginner onboarding.
3.  Home dashboard.
4.  Workout plan discovery.
5.  Plan details and weekly schedule.
6.  Custom workout builder.
7.  Exercise library and exercise details.
8.  Active workout logging.
9.  AI workout input --- text and voice.
10. Voice transcript review.
11. AI structured workout review and edit.
12. Workout saved confirmation and workout history.
13. Progress overview.
14. Profile, language, theme and privacy settings.

## 29. Updated implementation plan

The immediate work should focus on design and a working workout-logging
foundation. Do not start by wiring every backend and AI feature into the
first screen.

  -----------------------------------------------------------------------
  Step                    Deliverable             Acceptance criteria
  ----------------------- ----------------------- -----------------------
  1                       Inspect current Expo    Confirm app structure,
                          project                 Expo SDK, dependencies
                                                  and current entry
                                                  routes; do not recreate
                                                  project

  2                       Design system           Typography, spacing,
                                                  colour tokens,
                                                  light/dark themes,
                                                  buttons, cards, inputs
                                                  and accessibility
                                                  states

  3                       Navigation and app      Home, Workouts,
                          shell                   Progress and Profile
                                                  navigation works on iOS
                                                  and Android

  4                       Onboarding              Telugu/English choice,
                                                  beginner level,
                                                  gym/home/outdoors
                                                  preference and goals;
                                                  skip/edit supported

  5                       Home dashboard          Clear next action,
                                                  upcoming or suggested
                                                  plan, recent workout
                                                  and simple progress
                                                  summary

  6                       Plans and exercise      Ready-made beginner
                          library                 plans plus searchable
                                                  exercise catalogue and
                                                  custom plan creation

  7                       Manual workout logging  Create, edit and review
                                                  exercises, sets, reps,
                                                  weight, duration and
                                                  cardio metrics

  8                       Local persistence       Workouts remain
                                                  available after app
                                                  restart and without
                                                  internet

  9                       AI typed workout        Telugu script,
                          parsing                 transliteration,
                                                  English and mixed text
                                                  convert into editable
                                                  structured entries

  10                      AI voice workflow       Record/dictate,
                                                  transcribe, edit
                                                  transcript, parse,
                                                  review and confirm

  11                      Multi-user              Same account sees its
                          authentication and sync data on iPhone and
                                                  Android; offline queue
                                                  syncs safely

  12                      Progress and beginner   Workout history,
                          coaching                consistency, gradual
                                                  progression and useful
                                                  beginner guidance

  13                      QA and refinement       Test language handling,
                                                  permissions, offline
                                                  states, sync conflicts,
                                                  accessibility and both
                                                  platforms
  -----------------------------------------------------------------------

Some infrastructure work (authentication, backend endpoints and speech
services) may need to begin before the corresponding user-facing phase.
Keep the visible product milestones in this order where practical.

## 30. Design acceptance criteria

The first design prototype is ready for implementation when: - A new
user can understand what the app does without knowing gym terminology. -
A beginner can choose gym, home or outdoor activity. - The user can
select a ready-made plan or create a custom workout. - Primary
navigation is clear and consistent. - The interface works in both Telugu
and English. - Light and dark themes both have readable contrast. - The
workout logging path has fewer unnecessary steps. - AI text and voice
entry both have a clear review-before-save stage. - Every AI-generated
value can be corrected by the user. - The app communicates offline and
sync status clearly. - The same account concept is reflected in the
design for iPhone and Android.

## 31. Updated open technical decisions

These are still undecided and should be researched or tested before
implementation: 1. Speech-to-text provider and approach for Telugu,
transliteration and Telugu-English code-switching. 2. Whether voice
transcription is performed on-device, via a cloud speech API, or through
a hybrid approach. 3. Authentication methods: email/password, Apple,
Google or a combination. 4. Exercise catalogue source, licensing and
maintenance. 5. Initial ready-made plan content and how it will be
reviewed for safety. 6. Offline sync conflict policy and deletion
propagation. 7. Data export, account deletion and retention policies. 8.
AI usage quotas, cost limits and user-facing limits.

## 32. Updated prompt for the dedicated development conversation

> Continue the FitTrack AI project using this handover document as the
> current source of truth. The existing Expo project is at
> `~/Developer/fittrack-ai` and successfully runs using
> `npx expo start --tunnel`. Expo Go has been tested successfully on my
> iPhone.
>
> Product decisions: support both gym beginners and general fitness
> beginners; iOS and Android; Telugu and English; Telugu script and
> Telugu written in English letters; premium balanced
> fitness-and-wellness design; dark and light themes; ready-made workout
> plans and custom workouts; multi-user accounts with same-account data
> sync between iPhone and Android.
>
> The first AI feature must support both typed and voice
> natural-language workout logging. It must understand Telugu,
> transliterated Telugu, English and mixed Telugu-English. For voice,
> show the speech transcript for correction before workout parsing. The
> AI must return editable structured exercise details and must not
> invent missing sets, reps, weights or other values. Require user
> confirmation before saving.
>
> Start with the design phase. Inspect the existing project structure
> and `package.json`; do not recreate the project or reinstall tools
> that are already installed. Propose the information architecture,
> beginner onboarding, design system, navigation and key screen layouts.
> Then implement one screen at a time, giving exact file paths and code
> changes and asking me to verify each milestone before continuing.

---

# Product Architecture Update — Personalised Workout Planning & Hybrid Generation
**Updated: 29 December 2026**

This section records the latest confirmed decisions and extends the earlier onboarding, workout-planning and implementation sections. Where earlier sections describe workout planning only as ready-made plans or custom routines, this update adds a dedicated personalised plan-generation journey.

## 33. Confirmed workout-planning decisions

| Decision | Confirmed direction |
|---|---|
| Workout environments | Both **home and gym** |
| Generation approach | **Hybrid**: predefined training rules and curated exercise data, combined with AI personalisation |
| User control | Generated plans are editable drafts; users approve before activation |
| Future adaptation | Plans can be adjusted using logged performance, recovery, preferences and feedback |
| Existing project | Continue in the existing Expo project; do not recreate it |

Home and gym are both first-class environments. The plan model must also allow outdoor/cardio activities and mixed schedules where appropriate, consistent with the earlier product decisions.

## 34. Product capability: Personalised Workout Plan Builder

Add a dedicated entry point under **Workouts**: **Create My Workout Plan**.

The flow should gather the minimum useful information, explain why it is requested, allow optional fields to be skipped, and let users edit their profile later.

### Proposed screen flow

1. **About You / Body Profile**
   - Age only where needed for safe programming or eligibility; explain why it is requested.
   - Height and current weight, both optional unless a specific feature genuinely requires them.
   - Optional waist measurement, body-composition reading and date measured.
   - Optional user-described body-shape notes, if there is a clear product purpose; do not use ectomorph/mesomorph/endomorph labels to prescribe training.
   - Metric units (cm, kg) as the initial default, with unit preferences supported.
   - Clearly distinguish user-entered, device-measured and imported values.

2. **Fitness Goals**
   - Primary goal: general fitness, fat loss, muscle building, strength, endurance or mobility.
   - Optional secondary goals.
   - Goal priority and desired emphasis, without promising a specific rate of weight loss or muscle gain.

3. **Workout Environment**
   - Home, gym or mixed.
   - Outdoor/walking/cardio activities can be included in the weekly schedule.
   - Equipment selector changes according to the selected environment.

4. **Equipment**
   - Home: bodyweight, dumbbells, adjustable dumbbells, resistance bands, bench, pull-up bar and other available equipment.
   - Gym: machines, cables, barbells, dumbbells, racks, cardio equipment and other available equipment.
   - Allow "no equipment" and "not sure".
   - Never prescribe equipment the user does not have without offering an appropriate alternative.

5. **Training Schedule**
   - Days per week, preferred days, minutes per session and preferred rest days.
   - Allow schedule changes and missed-session recovery without guilt or automatic doubling of workload.

6. **Experience and Training Preferences**
   - Beginner, returning after a break, intermediate or experienced.
   - Preferred activities, disliked exercises and preferred session style.
   - Experience level is editable and must not be inferred from one workout.

7. **Limitations and Safety**
   - Ask about relevant pain, injuries, movement limitations and clinician-imposed restrictions.
   - Explain why the information is requested; allow skipping non-essential questions.
   - Do not diagnose, prescribe rehabilitation or override professional restrictions.
   - When a response indicates potentially unsafe exercise, avoid generating a specific prescription until the user has appropriate professional guidance.

8. **Review and Generate**
   - Show a concise summary of the information being used.
   - Let the user edit it.
   - Generate a plan draft only after the user selects the generate action.

9. **Plan Preview and Approval**
   - Weekly calendar/split.
   - Session duration and focus.
   - Exercise cards with sets, reps or duration, rest, cues, equipment and alternatives.
   - Warm-up and cool-down.
   - Progression guidance and recovery days.
   - Explain why the plan was selected.
   - User can edit, regenerate, save, or reject the draft.

### Body profile safety and data minimisation

Height, weight and optional body-composition measurements are useful context for tracking and some fitness estimates; they do **not** independently determine which exercises a person should perform. Do not use BMI or a body-type label as the sole basis for training frequency, exercise selection, intensity or progression. Do not make health diagnoses from these values.

Collect only data needed for a stated product purpose. Make sensitive measurements optional, private by default, editable and deletable. Record measurement units and measurement dates. Do not infer body-fat percentage from height and weight.

## 35. Hybrid Workout Generation Engine

The generation approach is a deliberate combination of deterministic training rules and AI personalisation.

### Responsibilities

**Training Rules Engine (deterministic)**
- Applies supported training templates and split-selection rules.
- Filters exercises by environment, equipment, movement ability and restrictions.
- Ensures appropriate movement-pattern coverage across the week.
- Applies configured volume, frequency, rest and progression guardrails.
- Checks schedule feasibility and recovery spacing.
- Produces explainable, testable decisions.

**AI Personalisation Layer**
- Interprets natural-language goals and preferences.
- Explains options in plain English or Telugu.
- Helps choose among rule-approved plan variants.
- Suggests substitutions from the approved exercise catalogue.
- Summarises user feedback and proposes adjustments.
- Must not bypass safety rules, invent exercise catalogue entries, or directly persist a plan.

**Plan Validator**
- Validates generated output against a versioned schema.
- Checks environment and equipment compatibility.
- Checks required fields, schedule consistency and configured training limits.
- Rejects unsupported or unsafe recommendations for regeneration or human review.
- Returns validation issues in a user-understandable way.

**User Approval and Persistence**
- The generated plan remains a draft until the user confirms it.
- Save the confirmed plan locally first.
- Queue cloud synchronisation when online.
- Show pending/synced/failed status accurately.

### Generation pipeline

```text
Profile + goals + environment + equipment + schedule + limitations
                              |
                              v
                    Input normalisation
                              |
                              v
                 Deterministic rules engine
                              |
                              v
              Candidate plan / approved exercises
                              |
                              v
                  AI personalisation layer
                              |
                              v
                    Plan schema validation
                              |
                 +------------+------------+
                 |                         |
              Invalid                   Valid
                 |                         |
        Explain / regenerate          Plan preview
                                           |
                                     User edits
                                           |
                                     User approval
                                           |
                                    Local persistence
                                           |
                                      Cloud sync
```

### Core design principle

The AI is a personalisation and explanation layer, not the authority for exercise safety. Rules, curated content, validation and user approval remain in control. The rules engine must be usable and testable without an AI provider.

## 36. Home and gym programme rules

The existing `home-workout-builder` skill is a useful reference for:
- Matching weekly split to available days.
- Covering push, pull, squat/hinge and core movement patterns.
- Prescribing sets, reps and rest rather than vague instructions.
- Including warm-up, cool-down, form cues and equipment substitutions.
- Providing a progression method.
- Avoiding "push through pain" advice.

Extend those ideas to gym and mixed programmes. Do not treat the skill's simple day-count split heuristic as a universal prescription. The rules engine should consider experience, session duration, recovery, exercise availability, goals and training history.

For each exercise, use curated metadata where available:
- Canonical exercise ID and localised display names.
- Environment and required equipment.
- Movement pattern and primary/supporting muscle groups.
- Skill/complexity level and reviewed instructions.
- Contraindication or caution metadata reviewed by qualified contributors.
- Approved alternatives.
- Media rights/source information.

## 37. Progression and adaptation are separate capabilities

Keep initial plan generation separate from ongoing plan adaptation.

**Plan generation** creates the initial programme from the user's current profile and preferences.

**Plan adaptation** evaluates actual logged sessions, completion, reps/loads, perceived effort, recovery feedback, schedule changes and user preferences. It can recommend maintaining, reducing or progressing training. It must not increase load automatically based only on elapsed time or an AI-parsed log.

The user must be able to accept, edit or decline proposed changes. Preserve plan versions and explain meaningful changes.

## 38. Suggested domain model additions

Introduce these concepts as the feature is implemented; do not create all tables or files prematurely.

- `WorkoutProfile`: user-owned profile context, experience and environment preference.
- `BodyMeasurement`: type, value, unit, measured date, source and optional note.
- `FitnessGoal`: goal type, priority, status and dates.
- `TrainingAvailability`: preferred days, session duration and rest preferences.
- `EquipmentInventory`: equipment item, environment and availability.
- `TrainingLimitation`: user-entered limitation/restriction with privacy controls and review status.
- `Exercise`: canonical exercise metadata and approved media references.
- `ExerciseAlternative`: compatible substitution and reason.
- `WorkoutPlan`: owner, goal, environment, status, version and generation metadata.
- `WorkoutPlanDay`: scheduled day, focus and order.
- `PlannedExercise`: exercise, sequence, sets, reps/duration, rest, cues and alternatives.
- `PlanGenerationRecord`: input snapshot reference, rules version, AI model/version where applicable, validation result and timestamps; minimise retained personal data.
- `PlanAdjustment`: proposed change, rationale, user decision and effective date.

All user-owned records require stable IDs and user ownership. Apply row-level access controls in the cloud. Define retention, export and deletion behaviour before production.

## 39. Proposed code organisation

Adapt to the actual existing Expo Router project after the codebase audit.

```text
src/features/workout-planner/
  screens/
    BodyProfileScreen.tsx
    FitnessGoalsScreen.tsx
    WorkoutEnvironmentScreen.tsx
    EquipmentScreen.tsx
    TrainingScheduleScreen.tsx
    LimitationsScreen.tsx
    PlanReviewScreen.tsx
    PlanPreviewScreen.tsx
  components/
    BodyMeasurementField.tsx
    GoalSelector.tsx
    EnvironmentSelector.tsx
    EquipmentSelector.tsx
    WeeklyScheduleEditor.tsx
    WorkoutPlanCard.tsx
    PlannedExerciseCard.tsx
  hooks/
    useWorkoutPlan.ts
  services/
    workoutPlanGenerator.ts
    workoutRulesEngine.ts
    workoutPlanValidator.ts
    workoutProgression.ts
  repositories/
    workoutPlanRepository.ts
  schemas/
    workoutPlan.schema.ts
  types/
    workoutPlan.types.ts
```

Use repository/service interfaces so local SQLite and the eventual cloud implementation remain decoupled. Do not place workout rules in React components.

## 40. Proposed plan output contract

Define and version a strict schema. The following is illustrative, not an implemented API:

```ts
type WorkoutEnvironment = "home" | "gym" | "mixed";

interface WorkoutPlanDraft {
  schemaVersion: number;
  title: string;
  primaryGoal: string;
  environment: WorkoutEnvironment;
  experienceLevel: string;
  daysPerWeek: number;
  sessions: Array<{
    dayLabel: string;
    focus: string;
    estimatedDurationMinutes: number;
    warmup: Array<{ instruction: string; durationSeconds?: number }>;
    exercises: Array<{
      exerciseId: string;
      sets?: number;
      reps?: { min: number; max: number };
      durationSeconds?: number;
      restSeconds: number;
      equipment: string[];
      coachingCues: string[];
      alternatives: string[];
    }>;
    cooldown: Array<{ instruction: string; durationSeconds?: number }>;
  }>;
  progression: {
    method: string;
    progressionCriteria: string[];
    deloadOrRecoveryGuidance: string[];
  };
  explanations: string[];
  warnings: string[];
  requiresUserApproval: true;
}
```

Validate all values on the trusted backend and in the domain layer. The mobile client must not trust raw model output. The final schema should be refined with actual exercise catalogue and persistence requirements.

## 41. Acceptance criteria for personalised workout planning

The feature is not complete until:

- Users can create both home and gym plans.
- Equipment selection changes exercise eligibility and substitutions.
- Users can specify weekly availability and session duration.
- Experience level and goals influence the generated plan.
- Optional height, weight and measurements are stored with units and dates.
- Height, weight or body-type labels are never the sole basis for exercise prescription.
- Plans include weekly structure, warm-up, exercises, sets/reps or duration, rest, cues, cool-down and progression.
- Movement patterns are covered appropriately across the programme.
- The plan validator rejects malformed or unsupported output.
- AI cannot bypass deterministic rules or validation.
- The user can review and edit every plan component before approval.
- The plan works in English and Telugu.
- A plan can be saved offline and synced later.
- The user can pause, edit, replace or delete a plan.
- Adaptation proposals are separate from initial generation and require user control.
- iOS and Android workflows are tested.

## 42. Updated delivery sequence

The existing codebase audit remains the first development task. After the design foundation and onboarding, use this revised sequence:

1. Inspect existing Expo project, package versions, routes, Git status and Expo Doctor output.
2. Establish design tokens, light/dark themes, localisation and navigation.
3. Implement adaptive onboarding and user profile.
4. Implement body profile and optional measurement history with privacy controls.
5. Implement workout environment, equipment inventory, goals and availability.
6. Build curated exercise catalogue and reviewed exercise metadata.
7. Implement deterministic workout rules engine with unit tests.
8. Implement hybrid plan generator behind a service interface.
9. Implement schema validation, plan preview, editing and user approval.
10. Persist confirmed plans locally with SQLite.
11. Add workout session logging and history.
12. Implement progression/adaptation recommendations using confirmed workout history.
13. Add secure backend, authentication and cross-device sync according to the backend decision.
14. Add AI workout logging and other AI Coach capabilities.
15. Complete accessibility, localisation, privacy, security and cross-platform QA.

The sequence can be adjusted where infrastructure dependencies require it, but do not block local manual logging on cloud or AI work.

## 43. Use of the Home Workout Builder skill

The supplied `home-workout-builder` skill is a reference for home programme structure and quality checks. Its useful concepts should be translated into FitTrack AI's own deterministic rules and reviewed exercise catalogue.

Do not assume the skill is a callable API, package or licensed commercial component. Verify its licence, attribution and redistribution terms before copying its text, code or content into a commercial product. Do not scrape or embed its hosted page as a runtime dependency. Keep a provenance note for any adopted rules.

---

# Engineering Agent Instructions — FitTrack AI
**Updated: 29 December 2026**

## 44. Agent operating model

Use a small set of focused engineering agents or specialist work roles. The lead/orchestrator remains responsible for integration and final decisions. Agents should not independently modify shared architecture or make conflicting product decisions.

Recommended roles:

1. **Product & UX Agent** — user journeys, onboarding, screen specifications, accessibility and acceptance criteria.
2. **Mobile Architecture Agent** — Expo Router, TypeScript structure, state boundaries, app configuration and platform compatibility.
3. **Workout Science & Rules Agent** — deterministic programming rules, movement-pattern coverage, progression guardrails and exercise metadata requirements. Must flag content requiring qualified review; must not provide medical diagnosis.
4. **AI Integration Agent** — prompt design, structured outputs, language handling, backend integration, model evaluation and cost controls.
5. **Data & Sync Agent** — domain models, SQLite repositories, migrations, ownership, sync queue, idempotency and conflict handling.
6. **QA & Safety Agent** — schema validation, safety checks, test plans, accessibility, privacy and regression testing.

These are specialist roles, not six autonomous AI services inside the shipped app. In the application runtime, implement explicit services and deterministic modules. Do not create a multi-agent runtime unless a future product requirement justifies it.

## 45. Repository-level AGENTS.md rules

Create a root `AGENTS.md` with these rules:

- Read this handover document before implementing product features.
- Inspect the current codebase and `package.json` before proposing dependency changes.
- Never recreate the Expo project or replace working configuration without evidence.
- Do not upgrade Expo, React Native or native dependencies without checking compatibility.
- Use `npx expo install` for Expo-managed native packages.
- Make small, reviewable changes and keep the app runnable.
- Follow existing naming, routing and styling conventions unless a documented migration is approved.
- Keep UI, domain rules, services and repositories separate.
- Do not put API secrets in the mobile application.
- AI output is untrusted input: validate it against versioned schemas.
- AI-generated plans remain drafts until explicit user approval.
- Deterministic training rules and safety validation must not be bypassed by AI.
- Never invent missing user measurements, workout values or exercise catalogue records.
- Do not diagnose medical conditions or present workout plans as treatment/rehabilitation.
- Preserve English and Telugu localisation; do not hardcode user-facing strings.
- Test iOS and Android where applicable.
- Add/update tests for domain rules, validation and repository behaviour.
- Report changed files, commands run, test outcomes and known limitations.
- Do not claim a feature is implemented, tested, synced or secure unless verified.

## 46. Specialist agent briefs

### Product & UX Agent
Owns:
- User journeys and information architecture.
- Adaptive onboarding and workout-plan creation screens.
- Empty, loading, error, offline and permission states.
- English/Telugu UX copy requirements.
- Acceptance criteria and usability risks.

Must deliver:
- Screen flow and field definitions.
- Required vs optional input decisions.
- Accessibility notes.
- Acceptance criteria before implementation.

Must not:
- Invent backend capabilities.
- Treat optional body metrics as mandatory.
- prescribe training based solely on BMI or body type.

### Mobile Architecture Agent
Owns:
- Expo Router integration.
- Feature boundaries and reusable components.
- Theme and localisation integration.
- Platform-specific compatibility.
- App startup, navigation and error boundaries.

Must deliver:
- Proposed file changes.
- Dependency compatibility evidence.
- Small implementation steps and verification commands.

Must not:
- Recreate the project.
- add libraries before inspecting current dependencies.
- place domain logic in screen components.

### Workout Science & Rules Agent
Owns:
- Exercise catalogue requirements.
- Environment/equipment eligibility.
- Movement-pattern coverage.
- Split selection and schedule feasibility.
- Sets/reps/rest/progression rule proposals.
- Exercise substitutions and recovery guardrails.

Must deliver:
- Explicit, testable rules with rationale.
- Edge cases and conservative defaults.
- Content review requirements and source provenance.

Must not:
- Diagnose or prescribe rehabilitation.
- claim that a body-type category determines the best workout.
- assert exact muscle isolation from grip variations without evidence.
- let generative AI invent exercises or bypass approved rules.

### AI Integration Agent
Owns:
- AI personalisation boundaries.
- Prompt and structured-output design.
- Telugu script, transliteration, English and code-switching evaluation.
- Backend request/response contracts.
- Model versioning, quotas and observability.

Must deliver:
- Versioned JSON schema.
- Evaluation examples and failure cases.
- Confidence/uncertainty handling.
- Privacy and cost controls.

Must not:
- expose API keys in the app.
- write generated plans directly to persistence.
- invent missing measurements or training data.
- use model confidence as proof of correctness.

### Data & Sync Agent
Owns:
- Domain model and schema migrations.
- SQLite repositories.
- Cloud repository interfaces.
- Offline operation queue and sync state.
- User ownership and conflict/deletion behaviour.

Must deliver:
- Data dictionary and migration plan.
- Repository contracts.
- Idempotency and conflict tests.
- Export/deletion considerations.

Must not:
- assume local save equals cloud sync.
- allow cross-user data access.
- store unnecessary sensitive information.

### QA & Safety Agent
Owns:
- Unit, integration and end-to-end test strategy.
- Workout plan schema and rule validation.
- Safety edge cases and negative tests.
- Accessibility and localisation checks.
- iOS/Android regression coverage.

Must deliver:
- Test matrix and reproducible commands.
- Defect severity and evidence.
- Explicit pass/fail results.
- Release blockers.

Must not:
- approve unreviewed exercise content as medically safe.
- mark tests passed without execution evidence.
- hide warnings or validation failures.

## 47. Suggested agent collaboration sequence

For the personalised workout planner:

1. Product & UX Agent drafts the user flow, screens and acceptance criteria.
2. Workout Science & Rules Agent defines exercise metadata and deterministic rules.
3. Mobile Architecture Agent maps the approved design into the existing Expo codebase.
4. Data & Sync Agent proposes models and repository contracts.
5. AI Integration Agent defines the optional personalisation contract and strict schema.
6. QA & Safety Agent reviews edge cases and test coverage.
7. Lead/orchestrator reconciles feedback, approves implementation and sequences work.

For a small change, do not invoke every role. Use only the specialist roles that materially contribute.

## 48. First implementation task for Codex

The first task remains a read-only audit. Use this prompt:

> Read `AGENTS.md` and the FitTrack AI Development Handover. Inspect the existing Expo project, package.json, app routes, source tree, TypeScript/lint configuration and Git status. Run `npx expo-doctor` if dependencies are installed. Do not modify files, install packages, upgrade versions or create folders. Report the actual current state, risks, and a minimal first milestone plan. Pay particular attention to existing navigation and any code that should be preserved. Wait for approval.

After the audit, implement only the first approved milestone. Do not generate the entire application in one pass.

## 49. Current status of this update

The decisions and architecture in Sections 33–48 are product and engineering specifications. They are **not claims that these features, screens, agents or services already exist in the codebase**. Implementation status must be updated only after code changes and verification.
