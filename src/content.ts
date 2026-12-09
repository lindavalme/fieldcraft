/* Content model. The data lives in content.data.json (titles, formats, lengths, tags, images); the types are written by hand. */
import raw from './content.data.json';
import type { AreaName } from './data';

export type Fmt = 'read' | 'watch' | 'listen' | 'practice';
export type Tone = 'teal' | 'cerulean' | 'yellow' | 'purple' | 'orange' | 'green';
export interface Factor { title: string; sub: string; out: string; goal: string; g: string; tk: string }
export interface Skill { t: string; f?: AreaName; fmt: Fmt; min: number; img?: string; d?: string; browse?: boolean }
export interface Course { t: string; m: string; min?: number }
export interface ShortRead { id: string; d: string; f: AreaName; t: string; m: string; media: string[]; fmt: Fmt; min: number; img: string; aud?: string; dur?: string }
export interface Activity { f: AreaName; t: string; d: string; m: string; fmt: Fmt; min: number }
export interface Quick { t: string; d: string; min: number; tone: Tone }
export interface PathwayDef {
  name: string; blurb: string; order: AreaName[]; skills: Partial<Record<AreaName, string[]>>;
  practice: { f: AreaName; t: string }; midAt: number; at: number; first: { p?: number };
  courses: Partial<Record<AreaName, { t: string; min?: number }[]>>;
}
export interface Content {
  factors: Record<AreaName, Factor>; builds: Record<AreaName, string>; types: Record<string, string>;
  typeMeta: Record<string, { icon?: string; label?: string; tone?: string }>;
  skills: Skill[]; courses: Course[]; shortReads: ShortRead[]; activities: Activity[];
  breathing: Quick[]; meditations: Quick[]; focus: { t: AreaName; p: number[] }[];
  pathways: { lead: PathwayDef; steady: PathwayDef };
}
export const CONTENT = raw as unknown as Content;
