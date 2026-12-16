import {publicEntries,entryPath,sections} from '../lib/content';
import {locales,pathFor} from '../i18n';
import {site} from '../config';
export async function GET(){const all=await publicEntries();
const groups=locales.flatMap(locale=>['','profile','search','site-info',...sections.filter(s=>all.some(e=>e.data.locale===locale&&e.data.section===s))].map(path=>({url:pathFor(locale,path),alternates:locales.map(l=>({locale:l,url:pathFor(l,path)}))})));
for(const e of all)groups.push({url:entryPath(e),alternates:all.filter(t=>t.data.key===e.data.key).map(t=>({locale:t.data.locale,url:entryPath(t)}))});
const xml=`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${groups.map(g=>`<url><loc>${site.url}${g.url}</loc>${g.alternates.map(a=>`<xhtml:link rel="alternate" hreflang="${a.locale}" href="${site.url}${a.url}"/>`).join('')}</url>`).join('')}</urlset>`;
return new Response(xml,{headers:{'Content-Type':'application/xml; charset=utf-8'}});}
