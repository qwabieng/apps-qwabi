import type { AppGuide } from './types';

export const qsms: AppGuide = {
  slug: 'q-sms',
  name: 'qSMS',
  metaTitle: 'qSMS text messaging app for Android',
  metaDescription:
    'qSMS is an Android SMS app with search, send later, undo send, blocked senders, tags, locked messages, automations, backups and dual SIM history.',
  category: 'CommunicationApplication',
  operatingSystem: 'Android',
  summary:
    'qSMS is a text messaging app for Android that replaces your phone’s default messages app. It searches every message, schedules texts, copies one-time codes, tags and locks conversations, and backs messages up. It reads Android’s own message store, so your texts stay put if you switch back.',
  icon: '/apps/q-sms/icon.png',
  releaseKey: 'qsmsRelease',
  downloadApp: 'q-sms',
  sections: [
    {
      heading: 'Inbox and search',
      items: [
        { title: 'Search every message', body: 'Search names, numbers and message text from the main screen.' },
        { title: 'Pin, mute and archive', body: 'Keep important conversations on top, silence noisy ones, or archive them. A new message brings an archived conversation back.' },
        { title: 'Chat groups and starred messages', body: 'Sort conversations into your own folders such as Family or Work, and star the messages you need to find again.' },
        { title: 'Tags', body: 'Keyword tags label messages such as Money in, Money out, Bank, Please Call Me, Advert, One-time code and Airtime and data. Edit the words and colours, or add your own. No AI is involved.' },
        { title: 'Insights', body: 'On-device summaries of message volume, reply times, frequent senders, one-time codes, estimated bank totals and activity by SIM.' },
      ],
    },
    {
      heading: 'Writing and sending',
      items: [
        { title: 'Send later', body: 'Pick a preset or a date and time. Scheduled texts can be sent now or cancelled, and alarms are restored after a restart.' },
        { title: 'Undo send', body: 'Optionally hold replies for 3, 5 or 10 seconds so you can take them back.' },
        { title: 'Delivery reports and retries', body: 'See Delivered or Not delivered under sent texts, and retry a failed text once or three times.' },
        { title: 'Signature and quick responses', body: 'Add a signature automatically and insert saved replies above the message box. A character and message part counter helps you watch costs.' },
        { title: 'Broadcast groups', body: 'Save groups of people and send the same message to each of them.' },
        { title: 'Dual SIM', body: 'Choose the SIM for each text and see which of your numbers every message arrived on.' },
      ],
    },
    {
      heading: 'Privacy, blocking and automation',
      items: [
        { title: 'Block senders', body: 'Texts from blocked senders go to a Blocked folder with no notification, using Android’s own blocked numbers list.' },
        { title: 'Locked messages', body: 'Hide conversations or single messages behind a PIN or password rule, chosen by contact, sender, number prefix, words or tag.' },
        { title: 'Recycle bin', body: 'Deleted messages can be recovered for 7, 30, 60 or 90 days behind the app lock.' },
        { title: 'Text automations', body: 'Forward, auto reply, mark as read, archive or silence incoming texts that match your rules, with a run log.' },
        { title: 'Safer link previews', body: 'By default previews load only for saved contacts, because loading one tells the website your phone saw the link.' },
        { title: 'One-time codes', body: 'Copy a code from its notification or message, or show a copyable pop-up over other apps.' },
      ],
    },
    {
      heading: 'Backup and WhatsApp',
      items: [
        { title: 'Backup and restore', body: 'Save all SMS to a file and restore it later. Restore also reads SMS Backup and Restore XML files and merges without overwriting.' },
        { title: 'Automatic backup', body: 'Choose a file in Google Drive or another document provider and qSMS keeps it updated.' },
        { title: 'WhatsApp in qSMS (optional)', body: 'You can link qSMS to your WhatsApp account as an extra device to read and reply in one place. It is not an official WhatsApp client, and the app asks you to accept that risk first.' },
      ],
    },
  ],
  steps: {
    heading: 'How to set up qSMS',
    items: [
      'Download the APK and install it.',
      'Open qSMS and confirm it as your messages app when Android asks.',
      'If Android says the setting is restricted, open Settings, Apps, qSMS, tap the three dots and choose “Allow restricted settings”, then try again.',
      'Allow notifications, contacts and phone access. Phone access is used to show which SIM received a text.',
    ],
  },
  notes: [
    'Picture and group messages (MMS) are not supported yet. While qSMS is your messages app, a picture message is not saved.',
    'A scheduled text can go out a few minutes late unless “Alarms and reminders” is allowed for qSMS.',
    'Backups contain readable message text and phone numbers, so keep them somewhere private.',
    'Pins, mutes, tags and scheduled texts belong to qSMS and do not move to another messages app.',
  ],
  faq: [
    { q: 'Is qSMS free?', a: 'Yes. You can download the APK from this page at no cost.' },
    { q: 'Will I lose my messages if I stop using qSMS?', a: 'No. qSMS reads and writes Android’s own message store, so another messages app sees the same texts.' },
    { q: 'Can qSMS send picture messages?', a: 'Not yet. qSMS handles text messages only.' },
    { q: 'Can I schedule an SMS on Android with qSMS?', a: 'Yes. Write the message, choose a preset or a date and time, and qSMS sends it then. You can still send it early or cancel it.' },
  ],
};

export const qshare: AppGuide = {
  slug: 'q-share',
  name: 'qShare',
  metaTitle: 'qShare file sharing app for Android',
  metaDescription:
    'Send files, folders, apps, text and Wi-Fi details between Android phones over Wi-Fi, nearby, or far away with a room code. Downloads resume.',
  category: 'UtilitiesApplication',
  operatingSystem: 'Android',
  summary:
    'qShare is a file sharing app for Android that sends files, folders, installed apps, contacts, text and Wi-Fi details to another phone. It works over the same Wi-Fi, directly to a phone nearby, or through a share room with an 8-character code when the other person is far away.',
  icon: '/apps/q-share/icon.png',
  releaseKey: 'qshareRelease',
  downloadApp: 'q-share',
  sections: [
    {
      heading: 'Three ways to send',
      items: [
        { title: 'Same Wi-Fi', body: 'Phones with qShare open find each other and files go straight from phone to phone.' },
        { title: 'Nearby', body: 'No shared network needed. Bluetooth finds the other phone and a direct Wi-Fi link moves the files. Needs Google Play services.' },
        { title: 'Share room', body: 'For phones far apart. One person creates a room and shares its code. Files are deleted after 3 days.' },
      ],
    },
    {
      heading: 'What you can send',
      items: [
        { title: 'Files, photos and videos', body: 'Received files are saved to Download/qShare.' },
        { title: 'Whole folders', body: 'Sent as one zip with the structure kept, with an unzip button on the other side.' },
        { title: 'Installed apps', body: 'Send an app’s APK and open it with Android’s installer.' },
        { title: 'Contacts, links and locations', body: 'Contacts arrive as vCard files, links show a preview, and location pins open in Maps.' },
        { title: 'Wi-Fi details', body: 'Share a network so the other phone can join it without typing the password.' },
      ],
    },
    {
      heading: 'Transfers that resume',
      items: [
        { title: 'Five sections at once', body: 'Each file downloads in five sections at the same time.' },
        { title: 'Pause and continue', body: 'If the connection drops or the app closes, the transfer continues from where it stopped.' },
        { title: 'Checked rooms', body: 'Room uploads are split into parts with checksums, so a damaged part is fetched again.' },
      ],
    },
    {
      heading: 'Movies and subtitles',
      items: [
        { title: 'Movie details', body: 'For a received video, qShare works out the title and shows a description and poster from Wikipedia with links to the cast and trailer.' },
        { title: 'Subtitle search', body: 'Look for matching subtitles and save one next to the movie. This depends on the subtitle service being available, with a web search as the fallback.' },
      ],
    },
  ],
  steps: {
    heading: 'How to send a file with qShare',
    items: [
      'Install qShare on the sending phone. The other person needs qShare, or a web browser for share rooms.',
      'Tap Files, Apps, Text, Wi-Fi or Movies and choose what to send.',
      'Pick the other phone, or create a share room and give them the code.',
      'The receiver taps Accept. Nothing is received until they do.',
    ],
  },
  notes: [
    'Share rooms take files up to 2 GB, with 5 GB per room and 20 members. Files are deleted 3 days after upload.',
    'Wi-Fi transfers are not encrypted on the local network, so use a Wi-Fi you trust.',
    'Anyone who has a room code can join that room, so share it only with people you trust.',
    'Apps installed from the Play Store may not install on a different phone model when shared.',
  ],
  faq: [
    { q: 'Can I send files to a computer or iPhone?', a: 'Yes, through a share room. They open share.qwabi.co.za in a browser and enter the room code.' },
    { q: 'What happens if the download is interrupted?', a: 'It carries on from where it stopped once the sender is reachable again.' },
    { q: 'How long are files kept in a share room?', a: 'Each file or message is deleted 3 days after it is sent.' },
    { q: 'Is there a file size limit?', a: 'Share rooms accept files up to 2 GB each. Wi-Fi and nearby transfers go straight between the phones and are not stored by Qwabi.' },
  ],
};
