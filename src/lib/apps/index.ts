import { qshare, qsms } from './messaging';
import { qfy, qlock, qlog, qphone } from './security';
import { qalarm, qautomate, qdim, qtheme, umculo } from './tools';
import type { AppGuide } from './types';

export type { AppGuide } from './types';

export const APP_GUIDES: AppGuide[] = [
  qphone,
  qlock,
  qfy,
  qshare,
  qsms,
  qalarm,
  qautomate,
  qdim,
  qlog,
  qtheme,
  umculo,
];

export function appGuide(slug: string): AppGuide {
  const guide = APP_GUIDES.find(item => item.slug === slug);
  if (!guide) throw new Error(`No app guide for "${slug}"`);
  return guide;
}
