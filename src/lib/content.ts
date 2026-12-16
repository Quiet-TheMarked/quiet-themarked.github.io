import { getCollection, type CollectionEntry } from 'astro:content';
import { locales, pathFor } from '../i18n';
export type Entry = CollectionEntry<'entries'>;
export const sections = ['systems','elements','sandbox','research','notes','initiatives'] as const;
export type Section = typeof sections[number];
export async function publicEntries() {
 const entries = await getCollection('entries', ({data}) => data.published && data.approved);
 const ids = new Set<string>();
 for (const e of entries) {
  const id = `${e.data.locale}:${e.data.key}`;
  if(ids.has(id)) throw new Error(`Duplicate translation: ${id}`); ids.add(id);
  if(!/^[a-z0-9-]+$/.test(e.data.slug)) throw new Error('Unsafe content slug');
 }
 for (const e of entries) {
  if(e.data.translated && !entries.some(o=>o.data.key===e.data.key && o.data.locale===e.data.sourceLocale)) throw new Error(`Missing published original: ${e.data.key}`);
 }
 return entries;
}
export const entryPath = (e:Entry) => pathFor(e.data.locale,`${e.data.section}/${e.data.slug}`);
export function relatedEntries(entry:Entry, all:Entry[]) {
 return all.filter(e => e.data.locale===entry.data.locale && e.data.key!==entry.data.key && (entry.data.related.includes(e.data.key)||e.data.related.includes(entry.data.key)));
}
export async function pageRoutes() {
 const all = await publicEntries();
 return locales.flatMap(locale => {
  const visible = all.filter(e=>e.data.locale===locale);
  const active = sections.filter(s=>visible.some(e=>e.data.section===s));
  const routes = ['',...active,'profile','search','site-info',...(locale==='pt-BR'?['404']:[])].map(path=>({params:{path: pathFor(locale,path).replace(/^\/|\/$/g,'')||undefined},props:{locale,kind:path||'home',all}}));
  for(const e of visible) routes.push({params:{path:entryPath(e).replace(/^\/|\/$/g,'')},props:{locale,kind:'entry',all,entry:e}} as typeof routes[number]);
  return routes;
 });
}
