import type {Strings} from '../i18n';
const root=document.querySelector<HTMLElement>('[data-workbench]');
if(root){
 const t=JSON.parse(root.dataset.strings!) as Strings, locale=root.dataset.locale!;
 const input=root.querySelector<HTMLTextAreaElement>('#text-input')!, output=root.querySelector<HTMLTextAreaElement>('#text-output')!;
 const counts=root.querySelector<HTMLElement>('[data-counts]')!, message=root.querySelector<HTMLElement>('[data-message]')!;
 root.addEventListener('click',async(event)=>{
  const action=(event.target as HTMLElement).closest<HTMLButtonElement>('button')?.dataset.action; if(!action)return;
  message.textContent='';
  if(action==='clear'){input.value='';output.value='';counts.textContent='';input.focus();return;}
  if(action==='copy'){try{await navigator.clipboard.writeText(output.value);message.textContent=t.copied;}catch{message.textContent=t.copyError;}return;}
  const text=input.value; if(!text.trim()){message.textContent=t.emptyInput;output.value='';counts.textContent='';return;}
  if(text.length>100000){message.textContent=t.tooLong;return;}
  const lines=text.split(/\r?\n/).map(s=>s.trim()).filter(Boolean),unique=[...new Set(lines)];
  const words=[...new Intl.Segmenter(locale,{granularity:'word'}).segment(text)].filter(w=>w.isWordLike).length;
  const n=(v:number)=>new Intl.NumberFormat(locale).format(v);
  counts.textContent=`${n([...text].length)} ${t.characters} · ${n(words)} ${t.words} · ${n(lines.length)} ${t.lines} · ${n(unique.length)} ${t.unique}`;
  output.value=action==='dedupe'?unique.join('\n'):text;
 });
}
