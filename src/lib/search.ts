import type {Entry} from './content';
import {entryPath} from './content';
import {topicLabels,type Locale} from '../i18n';
export function searchIndex(entries:Entry[],locale:Locale){return entries.filter(e=>e.data.locale===locale).map(e=>({title:e.data.title,summary:e.data.summary,body:e.body||'',topicIds:e.data.topics,topics:e.data.topics.map(x=>topicLabels[x]?.[locale]||x),section:e.data.section,url:entryPath(e)}));}
