import rss from '@astrojs/rss';
import {publicEntries,entryPath} from '../lib/content';
import {locales,fullTitle,pathFor,ui,type Locale} from '../i18n';
import {site} from '../config';
export const getStaticPaths=()=>locales.map(locale=>({params:{feed:locale==='en-US'?'rss':'pt-br/rss'},props:{locale}}));
export async function GET({props}:{props:{locale:Locale}}){const locale=props.locale;const all=await publicEntries();return rss({title:fullTitle(locale),description:ui[locale].description,site:site.url+pathFor(locale),items:all.filter(e=>e.data.locale===locale).map(e=>({title:e.data.title,description:e.data.summary,pubDate:e.data.date,link:entryPath(e)})),customData:`<language>${locale}</language>`});}
