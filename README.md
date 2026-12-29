# FitTrack AI

FitTrack AI is an offline-first Expo and React Native app for workout and meal tracking, progress summaries, and a multilingual AI Coach.

## Run locally

```bash
npm install
npx expo start --clear
```

Expo starts in LAN mode by default. Scan the terminal QR code with Expo Go while your phone and computer are on the same Wi-Fi network. This app uses Expo SDK 58 and Expo Router. Local workout, meal, goal, and language data is stored in SQLite on the device.

### If Expo Go cannot connect over LAN

Use an Expo tunnel when the phone and computer cannot reach each other over the local network:

```bash
npx expo start --clear --tunnel
```

If Expo reports that `@expo/ngrok` is missing, install the tunnel helper and run the command again:

```bash
npm install --global @expo/ngrok
```

Both devices need internet access for tunnel mode. Tunnel URLs are public to anyone who has the URL, so use development data and avoid exposing private services. See the [Expo CLI tunneling guide](https://docs.expo.dev/more/expo-cli/#tunneling) for details.

## Coach service

The mobile app does not contain an AI provider key. To connect a backend, copy `.env.example` to `.env` and set `EXPO_PUBLIC_FITTRACK_API_URL` to the backend's base URL. The app sends requests to `POST /v1/coach/messages` with:

```json
{
  "message": "User's text, unchanged",
  "inputStyle": "english | telugu | transliteration | mixed",
  "language": "en | te"
}
```

The backend should return `{ "reply": "..." }`, optionally with a suggestion. A workout suggestion has `kind: "workout"`, `title`, positive integer `durationMinutes`, and `notes`. A meal suggestion has `kind: "meal"`, `description`, and `notes`. The app displays the suggestion for review and only adds it to the local log after the user confirms.

With no service URL configured, the Coach screen stays available and explains that its service is not connected. User text is not sent anywhere.

## Checks

```bash
npm run lint
npx tsc --noEmit
npx expo install --check
```

The app uses the system appearance for light and dark themes and supports English and Telugu UI text.
