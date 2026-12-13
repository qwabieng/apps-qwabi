import type { AppGuide } from './types';

export const qphone: AppGuide = {
  slug: 'ussdguard',
  name: 'qPhone',
  metaTitle: 'qPhone dialer with call blocking and USSD protection',
  metaDescription:
    'qPhone is an Android phone app with its own call screen, caller blocking, call rules, call log search, PIN protected USSD codes and SIM change alerts.',
  category: 'CommunicationApplication',
  operatingSystem: 'Android',
  summary:
    'qPhone is a replacement phone app for Android. It dials and answers calls on its own call screen, blocks numbers and number patterns, searches your call history, asks for a PIN before sensitive USSD codes and alerts you when the SIM changes. It was previously called USSD Guard.',
  icon: '/apps/q-phone/icon.png',
  releaseKey: 'ussdguardRelease',
  downloadApp: 'ussdguard',
  sections: [
    {
      heading: 'Calling',
      items: [
        { title: 'Own call screen', body: 'When qPhone is the default phone app, its call screen covers live calls and stays reachable from the call notification.' },
        { title: 'Full dialer', body: 'A real text field with select, cut, copy and paste, redial of the last number, and new or existing contact from a typed number.' },
        { title: 'Call recording', body: 'Record from the call screen after accepting a recording notice. What can be captured depends on your phone, and recording laws are your responsibility.' },
        { title: 'Contacts, tags and circles', body: 'Profiles, tags, places and groups of contacts, shared with your call history.' },
      ],
    },
    {
      heading: 'Call history',
      items: [
        { title: 'Search and filters', body: 'Search by name, number, tag or note, and filter by date range, call type, length, favourites and more.' },
        { title: 'Call insights', body: 'On-device charts of talk time, missed calls, busiest hours, most called numbers, number formats and tags.' },
        { title: 'Backup and restore', body: 'Keep the call log in a Google Drive file that updates after calls, or save and restore a copy yourself.' },
        { title: 'Recycle bin', body: 'Cleared calls go to a recycle bin first.' },
      ],
    },
    {
      heading: 'Blocking and rules',
      items: [
        { title: 'Block numbers and prefixes', body: 'Block exact numbers or whole number formats.' },
        { title: 'Call rules', body: 'Decline, silence or reply by SMS based on time window, caller group, tag or number pattern.' },
        { title: 'Call locks', body: 'Lock outgoing calls to chosen people behind a PIN combination.' },
      ],
    },
    {
      heading: 'USSD and SIM protection',
      items: [
        { title: 'Locked USSD codes', body: 'Require your PIN before sensitive codes are dialled.' },
        { title: 'USSD directory and business phonebook', body: 'Look up South African USSD codes and business numbers inside the dialer.' },
        { title: 'SIM alerts', body: 'Get a local alert when qPhone detects a SIM or network change.' },
      ],
    },
  ],
  steps: {
    heading: 'How to set up qPhone',
    items: [
      'Download the APK, install it and open qPhone.',
      'Make qPhone your default phone app so the call screen and call rules work.',
      'Set your PIN and add the USSD codes you want locked.',
      'Grant only the permissions for the features you use.',
    ],
  },
  notes: [
    'qPhone asks Android for phone, contacts, call log, SMS and microphone permissions for the features that need them. It cannot grant them to itself.',
    'USSD codes typed into a different phone app are not protected by qPhone.',
  ],
  faq: [
    { q: 'Can qPhone block calls from a number range?', a: 'Yes. Add a prefix or number format and matching callers are blocked.' },
    { q: 'What is USSD protection?', a: 'USSD codes such as those for airtime or SIM services can cost money or change your account. qPhone asks for your PIN before it dials the codes you have locked.' },
    { q: 'Does my call history leave my phone?', a: 'Not by default. It stays on your phone, unless you choose your own Drive file for backups or turn on a connected service.' },
  ],
};

export const qlock: AppGuide = {
  slug: 'screen-lock',
  name: 'qLock',
  metaTitle: 'qLock screen lock app with multiple passwords',
  metaDescription:
    'qLock is an Android lock screen with several unlock combinations, password rules, modes, unlock selfies, unlock history, schedules and macros.',
  category: 'SecurityApplication',
  operatingSystem: 'Android',
  summary:
    'qLock is a lock screen app for Android that lets more than one password unlock your phone. Each combination is a rule, such as an exact code or anything ending in certain digits, and can switch the phone into a different mode. qLock also takes unlock selfies and keeps a history of who unlocked.',
  icon: '/apps/screen-lock/icon.svg',
  releaseKey: 'screenLockRelease',
  downloadApp: 'screen-lock',
  sections: [
    {
      heading: 'Unlocking',
      items: [
        { title: 'PIN, pattern or password', body: 'Choose how you unlock, and use your phone’s fingerprint where available.' },
        { title: 'Password rules', body: 'Exact, starts with, ends with, contains or a full regular expression.' },
        { title: 'Several combinations', body: 'Keep multiple combinations active, each assigned to a mode.' },
        { title: 'Forgot password', body: 'Get back in with your phone’s own screen lock or the recovery code you wrote down at setup.' },
      ],
    },
    {
      heading: 'Modes and macros',
      items: [
        { title: 'Five modes', body: 'Normal, Guest, Panic, Emergency and Duress, each with its own actions.' },
        { title: 'Triggers', body: 'Run actions on lock, unlock, failed attempt, mode change, a matched combination or a schedule.' },
        { title: 'Actions', body: 'Show a notification, sound a tone, lock the screen, or open the dialer, messaging app or email with details filled in for you to send.' },
      ],
    },
    {
      heading: 'Who unlocked your phone',
      items: [
        { title: 'Unlock selfies', body: 'With camera permission, qLock saves a front camera photo on unlocks and failed attempts, stored on the phone.' },
        { title: 'People', body: 'Name the person in a photo and reuse the name to group their unlocks. Naming is manual.' },
        { title: 'Unlock insights', body: 'Counts by person, hour and day of the week, with a list of recent events.' },
      ],
    },
  ],
  steps: {
    heading: 'How to set up qLock',
    items: [
      'Install the APK and open qLock.',
      'Choose a lock method and write down your recovery code.',
      'Allow display over other apps and background running so the lock screen appears reliably.',
      'Optionally allow camera access for selfies and Device Admin for locking the screen.',
    ],
  },
  notes: [
    'qLock runs above Android’s own lock screen. Keep a system screen lock on as well.',
    'Actions that send a message or place a call open the matching app. qLock does not send them silently.',
    'No root is needed.',
  ],
  faq: [
    { q: 'Can one phone have more than one unlock password?', a: 'Yes. qLock accepts several combinations at once and each one can select a different mode.' },
    { q: 'Are unlock photos uploaded anywhere?', a: 'No. They are stored in the app on your phone.' },
    { q: 'What if I forget my qLock password?', a: 'Use your phone’s own screen lock or the recovery code shown when you set qLock up.' },
  ],
};

export const qfy: AppGuide = {
  slug: 'q-fy',
  name: 'qFy',
  metaTitle: 'qFy lost and stolen phone tracking for Android',
  metaDescription:
    'qFy reports your Android phone’s location to your own dashboard, lets you lock or wipe it, and can find it through nearby Qwabi phones without a SIM.',
  category: 'SecurityApplication',
  operatingSystem: 'Android 11 or newer',
  summary:
    'qFy (also known as Qwabi Track) is phone protection and recovery for Android, built in Komani, South Africa. An enrolled phone reports its location to your own dashboard so you can follow it, report it lost, lock it or wipe it. A Bluetooth mesh of Qwabi phones can report it even without a SIM or data.',
  icon: '/apps/q-fy/icon.svg',
  external: { label: 'Get qFy at dpc.qwabi.co.za', href: 'https://dpc.qwabi.co.za/download' },
  sections: [
    {
      heading: 'Finding a phone',
      items: [
        { title: 'Live map and trail', body: 'See where the phone is and where it has been. History is kept for 7 days, or 30 days once you report it lost.' },
        { title: 'Nearby Wi-Fi and Bluetooth clues', body: 'See what was around the phone, which can help you and the police place it.' },
        { title: 'Sisonke mesh', body: 'A lost phone with no connection broadcasts a rotating Bluetooth code. An opted in Qwabi phone nearby relays its position, without learning whose phone it was.' },
      ],
    },
    {
      heading: 'Protecting your data',
      items: [
        { title: 'Lock and wipe', body: 'Lock the screen from the dashboard, or wipe the phone if it is gone for good.' },
        { title: 'Reset protection', body: 'With full protection on supported phones, a factory reset phone stays tied to your account.' },
        { title: 'Consent and visibility', body: 'You enrol the phone yourself and a permanent notification shows while it reports. It is not for covert tracking of another person.' },
      ],
    },
  ],
  steps: {
    heading: 'How to protect a phone with qFy',
    items: [
      'Install the app from dpc.qwabi.co.za, sign in and accept the consent box.',
      'Leave the protection notification on.',
      'If the phone goes missing, tap Report lost on your dashboard, open a SAPS case and follow the map.',
    ],
  },
  notes: [
    'qFy is in a pilot and is being tested on Samsung phones first. iPhones are not supported.',
    'With the free self-install, a factory reset removes the app. Full protection is a once-off paid setup.',
    'No tracker can promise recovery.',
  ],
  faq: [
    { q: 'Can a phone be found without a SIM or data?', a: 'Sometimes. If it has any connection it reports directly. If it has none, a nearby opted in Qwabi phone has to pick up its Bluetooth code.' },
    { q: 'Can I use qFy to track my partner?', a: 'No. qFy is only for phones you own, enrolled on the phone itself, with a visible notification.' },
    { q: 'What does qFy cost?', a: 'The app is free to install. Current pricing for full protection setup is on dpc.qwabi.co.za.' },
  ],
};

export const qlog: AppGuide = {
  slug: 'activity-logger',
  name: 'qLog',
  metaTitle: 'qLog tamper-evident app activity log for Android',
  metaDescription:
    'qLog records which apps are opened, installed and removed on an Android phone into a hash-chained log with a lock, uninstall protection and backup.',
  category: 'SecurityApplication',
  operatingSystem: 'Android 8.0 or newer',
  summary:
    'qLog is an activity logger for Android. It records which apps are opened, installed, updated and uninstalled into an append-only log where each entry is linked to the one before it by a SHA-256 hash, so changes can be detected. It is useful for seeing what happened on your own phone while you were away.',
  icon: '/apps/activity-logger/icon.svg',
  releaseKey: 'qLogRelease',
  downloadApp: 'activity-logger',
  sections: [
    {
      heading: 'What qLog records',
      items: [
        { title: 'App use', body: 'Apps opened or brought to the front, using Android’s usage access.' },
        { title: 'Installs and removals', body: 'Apps installed, updated or uninstalled.' },
        { title: 'Phone events', body: 'Screen on and off, restarts, and changes to qLog’s own uninstall protection.' },
      ],
    },
    {
      heading: 'Keeping the log honest',
      items: [
        { title: 'No delete or edit', body: 'The app has no function to remove or change an entry.' },
        { title: 'Integrity check', body: 'Verify integrity finds the first entry where the hash chain breaks.' },
        { title: 'Uninstall protection', body: 'Device Admin stops a casual uninstall while it is active.' },
        { title: 'Lock with decoy', body: 'PIN, password or pattern rules open the log, and a decoy code shows an empty view.' },
      ],
    },
    {
      heading: 'Backup and automations',
      items: [
        { title: 'Backups', body: 'Local copy and optional Google Drive backup. Restore merges entries and never drops any.' },
        { title: 'Interval automations', body: 'Run an action on a repeating interval, such as a notification, flashlight, screen lock or USSD code.' },
      ],
    },
  ],
  steps: {
    heading: 'How to set up qLog',
    items: [
      'Install the APK and open qLog.',
      'Grant usage access and notifications.',
      'Turn on uninstall protection and set your lock.',
      'Optionally connect Google Drive for backups.',
    ],
  },
  notes: [
    'Clearing the app’s data or doing a factory reset still erases the local log, so keep backups on.',
    'Google Drive backup may be limited while Google sign-in for qLog is being set up.',
    'Only use qLog on a phone you own or have permission to monitor.',
  ],
  faq: [
    { q: 'Can the qLog history be deleted?', a: 'Not from inside the app. Clearing app data or a factory reset removes local storage, which is why backups exist.' },
    { q: 'Does qLog record what I type?', a: 'No. It records app activity and phone events, not keystrokes or screen contents.' },
  ],
};
