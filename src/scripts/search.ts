import type {Strings} from '../i18n';
type Result={title:string;summary:string;body:string;topics:string[];topicIds:string[];section:keyof Strings;url:string};
const root=document.querySelector<HTMLElement>('[data-search]');
if(root){
 const t=JSON.parse(root.dataset.strings!) as Strings, locale=root.dataset.locale!;
 const entries=JSON.parse(root.querySelector<HTMLScriptElement>('[data-index]')!.textContent!) as Result[];
 const input=root.querySelector<HTMLInputElement>('input')!,filter=root.querySelector<HTMLSelectElement>('select')!,list=root.querySelector<HTMLElement>('[data-results]')!,status=root.querySelector<HTMLElement>('[data-status]')!;
 const fold=(s:string)=>s.toLocaleLowerCase(locale).normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const topic=root.querySelector<HTMLSelectElement>('#search-topic');
 const params=new URLSearchParams(location.search);input.value=params.get('q')||'';
 if([...filter.options].some(o=>o.value===params.get('type')))filter.value=params.get('type')!;
 if(topic&&[...topic.options].some(o=>o.value===params.get('topic')))topic.value=params.get('topic')!;
 const update=()=>{
  const terms=fold(input.value).trim().split(/\s+/).filter(Boolean);
  const found=entries.filter(e=>(!topic?.value||e.topicIds.includes(topic.value))&&(!filter.value||e.section===filter.value)&&terms.every(term=>fold([e.title,e.summary,e.body,...e.topics,t[e.section]].join(' ')).includes(term)));
  list.replaceChildren();status.textContent=found.length?`${new Intl.NumberFormat(locale).format(found.length)} ${t.results}`:t.noResults;
  for(const e of found){const item=document.createElement('article');item.className='entry-card';const h=document.createElement('h2'),a=document.createElement('a'),p=document.createElement('p');a.href=e.url;a.textContent=e.title;p.textContent=e.summary;const type=document.createElement('span');type.className='eyebrow';type.textContent=t[e.section];h.append(a);item.append(type,h,p);list.append(item);}
  const url=new URL(location.href);for(const [key,value] of [['q',input.value],['type',filter.value],['topic',topic?.value||'']]){if(value)url.searchParams.set(key,value);else url.searchParams.delete(key);}history.replaceState(null,'',url);
 };
 root.querySelector('form')!.addEventListener('submit',e=>{e.preventDefault();update();});input.addEventListener('input',update);filter.addEventListener('change',update);topic?.addEventListener('change',update);update();
}
