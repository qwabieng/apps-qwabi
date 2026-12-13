import type { AppGuide } from './types';

export const qalarm: AppGuide = {
  slug: 'q-alarm',
  name: 'qAlarm',
  metaTitle: 'qAlarm Android alarm clock with challenges',
  metaDescription:
    'qAlarm is an Android alarm clock with dismiss challenges, a wake-up check, shift and holiday schedules, bedtime reminders and reliability checks.',
  category: 'UtilitiesApplication',
  operatingSystem: 'Android 7.0 or newer',
  summary:
    'qAlarm is an alarm clock app for Android made for people who sleep through alarms and for phones that close apps in the background. It uses exact alarms over the lock screen, asks you to complete a challenge to dismiss, can check later that you are still awake and understands shifts and South African public holidays.',
  icon: '/apps/q-alarm/icon.svg',
  releaseKey: 'qalarmRelease',
  downloadApp: 'q-alarm',
  sections: [
    {
      heading: 'Schedules',
      items: [
        { title: 'Repeat the way you work', body: 'Once, chosen weekdays, every few days, a list of dates, or a shift cycle of days on and days off.' },
        { title: 'Public holidays', body: 'Ring, skip, or ask you the evening before a South African public holiday.' },
        { title: 'Skip and pause', body: 'Skip only the next alarm or pause one for a date range.' },
        { title: 'Week view', body: 'See what will ring this week, including your shift pattern.' },
      ],
    },
    {
      heading: 'Waking up',
      items: [
        { title: 'Dismiss challenges', body: 'Maths, typing a phrase, shaking, scanning a QR code or barcode, an NFC tag, a photo code, walking steps or a memory game.' },
        { title: 'Snooze limits', body: 'Set snooze length and a maximum, make each snooze shorter, and block volume button snoozing.' },
        { title: 'Wake-up check', body: 'qAlarm checks a few minutes later that you are still up.' },
        { title: 'Safety net', body: 'If an alarm is not acknowledged in your chosen window, qAlarm can send an SMS to people you name, place a call or call a web address.' },
      ],
    },
    {
      heading: 'Bedtime and reliability',
      items: [
        { title: 'Bedtime reminder', body: 'Counts back from your next alarm, with an optional do not disturb request and a soft sunrise screen.' },
        { title: 'Reliability checks', body: 'See whether exact alarms, full screen ringing and notifications are allowed, run a one minute test, and follow battery guides for your phone brand.' },
        { title: 'qAutomate events', body: 'Optionally share alarm events so qAutomate macros can react to them.' },
      ],
    },
  ],
  steps: {
    heading: 'How to set up qAlarm',
    items: [
      'Install the APK and open qAlarm.',
      'Open Reliability and allow exact alarms, notifications and full screen ringing.',
      'Run the one minute self-test.',
      'Create your alarm and pick a challenge.',
    ],
  },
  notes: [
    'No app can ring a phone that is switched off or has a flat battery.',
    'If you force stop qAlarm, open it again so your alarms are scheduled.',
    'The safety net uses your SIM, so SMS and call charges apply.',
  ],
  faq: [
    { q: 'Why does my alarm not ring on a budget Android phone?', a: 'Many phones stop background apps to save battery. qAlarm shows which permissions are blocked and links battery settings guidance for your brand.' },
    { q: 'Can the alarm skip public holidays?', a: 'Yes. Each alarm can ring, skip or ask you the evening before a South African public holiday.' },
    { q: 'Does qAlarm work for shift workers?', a: 'Yes. Set the number of days on and off, and the start date of the cycle.' },
  ],
};

export const qautomate: AppGuide = {
  slug: 'ussd-automations',
  name: 'qAutomate',
  metaTitle: 'qAutomate Android automation and USSD macros',
  metaDescription:
    'qAutomate builds Android macros that run USSD codes, send SMS and call web APIs on a schedule, or when an MQTT message or qAlarm event arrives.',
  category: 'UtilitiesApplication',
  operatingSystem: 'Android 7.0 or newer',
  summary:
    'qAutomate is an automation app for Android. You build a macro from a trigger, optional conditions and a list of actions, for example dialling a USSD code every morning or sending an SMS at a set time. It keeps a run history so you can see what happened.',
  icon: '/apps/q-automate/icon.svg',
  releaseKey: 'qautomateRelease',
  downloadApp: 'ussd-automations',
  sections: [
    {
      heading: 'Triggers',
      items: [
        { title: 'Time', body: 'Daily, once on a set date and time, or on a repeating interval of 15 minutes or more.' },
        { title: 'Messages and alarms', body: 'MQTT messages and qAlarm events.' },
        { title: 'Screen', body: 'Screen on and screen off, while qAutomate is still running.' },
        { title: 'Calls', body: 'Call rules run in qPhone, and qAutomate can manage them once you enable the link.' },
      ],
    },
    {
      heading: 'Actions',
      items: [
        { title: 'Phone', body: 'Dial USSD codes, send SMS, place calls, show notifications, set volume, brightness and do not disturb.' },
        { title: 'Web and services', body: 'HTTP requests, MQTT, Slack, Discord, Telegram, ntfy and email drafts.' },
        { title: 'Files and media', body: 'Save text, CSV or JSON, play sounds and speak text aloud.' },
        { title: 'Logic', body: 'Variables, if and else, waits and calling another macro.' },
      ],
    },
    {
      heading: 'Building macros',
      items: [
        { title: 'Recorder', body: 'Record taps and replay them, using an accessibility service you switch on yourself.' },
        { title: 'AI written messages', body: 'Optionally have a message written for you with your own Groq API key.' },
        { title: 'Import, export and simulate', body: 'Share macros as files and test one before relying on it.' },
        { title: 'Run history', body: 'Every run is logged with what happened.' },
      ],
    },
  ],
  steps: {
    heading: 'How to create a macro',
    items: [
      'Install the APK and open qAutomate.',
      'Create a macro and pick a trigger.',
      'Add actions, and conditions if you want them.',
      'Test it, grant the permissions it asks for and switch it on.',
    ],
  },
  notes: [
    'Some actions depend on your Android version and phone brand, which may restrict them.',
    'The editor also lists triggers and actions that do not run yet, including battery, charging, Wi-Fi, app, place, weekly and incoming SMS triggers, and audio and camera recording.',
    'Imported macros can send messages or reach the internet. Read one before you enable it.',
    'SMS and USSD actions can cost airtime.',
  ],
  faq: [
    { q: 'Can I schedule a USSD code on Android?', a: 'Yes. Create a macro with a time trigger and a USSD action. Network menus that ask for replies may still need you.' },
    { q: 'Do I need root?', a: 'No. qAutomate uses normal Android permissions.' },
  ],
};

export const qdim: AppGuide = {
  slug: 'q-dim',
  name: 'qDim',
  metaTitle: 'qDim screen dimmer app for Android',
  metaDescription:
    'qDim dims an Android screen below its normal brightness with an adjustable dark overlay that works over any app and lets taps pass through.',
  category: 'UtilitiesApplication',
  operatingSystem: 'Android',
  summary:
    'qDim is a screen dimmer for Android. It lays an adjustable dark layer over any app when the lowest brightness setting still feels too bright. Taps pass through the layer and your brightness settings stay unchanged.',
  icon: '/apps/q-dim/icon.svg',
  releaseKey: 'qDimAndroidRelease',
  downloadApp: 'q-dim',
  sections: [
    {
      heading: 'Features',
      items: [
        { title: 'Adjustable strength', body: 'Set how dark the layer is with a slider.' },
        { title: 'Touch through', body: 'Keep using your apps while the screen is dimmed.' },
        { title: 'Quick off', body: 'Turn dimming off from the app or its ongoing notification.' },
      ],
    },
  ],
  steps: {
    heading: 'How to dim your screen with qDim',
    items: [
      'Install the APK and open qDim.',
      'Allow “Display over other apps”.',
      'Choose the strength and turn dimming on.',
    ],
  },
  notes: ['qDim needs Android’s overlay permission, which you can remove at any time in system settings.'],
  faq: [
    { q: 'How do I make my screen darker than minimum brightness?', a: 'Use a dimming overlay. qDim adds a dark layer above the screen content, on top of whatever brightness you have set.' },
  ],
};

export const qtheme: AppGuide = {
  slug: 'q-theme',
  name: 'qTheme',
  metaTitle: 'qTheme shared colour theme for Qwabi apps',
  metaDescription:
    'Pick one palette and contrast setting in qTheme and Qwabi Android apps read it from your phone. You can also try the palettes on this website.',
  category: 'UtilitiesApplication',
  operatingSystem: 'Android',
  summary:
    'qTheme is a small Android app that sets one colour palette and contrast preference for Qwabi apps. Apps signed by Qwabi read the choice from your phone when they open, and nothing is sent to a server. The palette editor on this page does the same for this website.',
  icon: '/apps/q-theme/icon.svg',
  releaseKey: 'qThemeAndroidRelease',
  downloadApp: 'q-theme',
  sections: [
    {
      heading: 'Features',
      items: [
        { title: 'Three palettes', body: 'Midnight, Coast and Ember.' },
        { title: 'Higher contrast', body: 'A stronger contrast option for easier reading.' },
        { title: 'Shared on the device', body: 'Supported apps include qLock, qPhone and qFy.' },
      ],
    },
  ],
  notes: ['Close and reopen an app after changing the theme to apply it.'],
  faq: [{ q: 'Does qTheme change the theme of my whole phone?', a: 'No. It only affects Qwabi apps that support it, and this website.' }],
};

export const umculo: AppGuide = {
  slug: 'umculo',
  name: 'Umculo Player',
  metaTitle: 'Umculo Player offline music player and DJ mixer',
  metaDescription:
    'Umculo Player plays your own music offline and mixes it on two decks with EQ, effects and recording. Previews for Android and Intel Mac.',
  category: 'MultimediaApplication',
  operatingSystem: 'Android, macOS (Intel), web browser',
  summary:
    'Umculo Player is a local music player and two-deck mixing studio. It plays the audio files you already have, mixes them with EQ and effects and records the result. Your library stays on your device and playing it needs no account.',
  icon: '/apps/umculo/icon.svg',
  external: { label: 'Download at player.umculo.app', href: 'https://player.umculo.app' },
  sections: [
    {
      heading: 'Library and playback',
      items: [
        { title: 'Your own files', body: 'Import files or folders, search and sort, and keep favourites, playlists and a queue.' },
        { title: 'Offline', body: 'Playback works without a connection.' },
        { title: 'Automatic transitions', body: 'Fade from one track to the next using two decks.' },
      ],
    },
    {
      heading: 'Mixing',
      items: [
        { title: 'Two decks', body: 'Independent transport, cue, loop, trim, three-band EQ and crossfader.' },
        { title: 'Effects', body: 'Echo, reverb, filters, flanger, phaser, distortion, beat repeat and a six-band graphic EQ.' },
        { title: 'Record your mix', body: 'Record the final output without using the microphone and download it.' },
        { title: 'Stems', body: 'Import separated vocal, drum and bass files and mute them per role. Umculo does not separate tracks itself.' },
      ],
    },
  ],
  notes: ['Android and Intel Mac builds are previews.', 'Removing the app or clearing browser data can erase the imported library.'],
  faq: [{ q: 'Is Umculo Player a streaming service?', a: 'No. It plays files you import. Separate optional content features use an Umculo account.' }],
};
