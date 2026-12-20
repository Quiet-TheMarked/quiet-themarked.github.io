import {convertText} from '../lib/text-conversions';import {conversionUI} from '../tool-i18n';
import type {Strings} from '../i18n';
const root=document.querySelector<HTMLElement>('[data-workbench]');
if(root){
 const t=JSON.parse(root.dataset.strings!) as Strings, locale=root.dataset.locale!;
 const input=root.querySelector<HTMLTextAreaElement>('#text-input')!, output=root.querySelector<HTMLTextAreaElement>('#text-output')!;
 const c=JSON.parse(root.dataset.conversions!) as typeof conversionUI['en-US'];const operation=root.querySelector<HTMLSelectElement>('#text-operation')!,password=root.querySelector<HTMLInputElement>('#text-password')!;let revision=0;input.addEventListener('input',()=>revision++);password.addEventListener('input',()=>revision++);operation.addEventListener('change',()=>{revision++;root.querySelector<HTMLElement>('[data-password-area]')!.hidden=!['encrypt','decrypt'].includes(operation.value);});
 const counts=root.querySelector<HTMLElement>('[data-counts]')!, message=root.querySelector<HTMLElement>('[data-message]')!;
 root.addEventListener('click',async(event)=>{
  const action=(event.target as HTMLElement).closest<HTMLButtonElement>('button')?.dataset.action; if(!action)return;
  message.textContent='';
  if(action==='clear'){revision++;password.value='';input.value='';output.value='';counts.textContent='';input.focus();return;}
  if(action==='copy'){try{await navigator.clipboard.writeText(output.value);message.textContent=t.copied;}catch{message.textContent=t.copyError;}return;}
  if(action==='use-output'){revision++;input.value=output.value;input.focus();return;}
  if(action==='download-output'){if(!output.value)return;const url=URL.createObjectURL(new Blob([output.value],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='text-output.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return;}
  if(action==='convert'){const ticket=++revision;output.value='';message.textContent=c.working;try{const result=await convertText(input.value,operation.value,password.value);if(ticket!==revision)return;output.value=result;message.textContent=c.done;}catch(error){if(ticket!==revision)return;output.value='';message.textContent=error instanceof Error&&error.message==='password'?c.passwordError:c.error;}return;}
  revision++;
  const text=input.value; if(!text.trim()){message.textContent=t.emptyInput;output.value='';counts.textContent='';return;}
  if(text.length>100000){message.textContent=t.tooLong;return;}
  const lines=text.split(/\r?\n/).map(s=>s.trim()).filter(Boolean),unique=[...new Set(lines)];
  const words=[...new Intl.Segmenter(locale,{granularity:'word'}).segment(text)].filter(w=>w.isWordLike).length;
  const n=(v:number)=>new Intl.NumberFormat(locale).format(v);
  counts.textContent=`${n([...text].length)} ${t.characters} · ${n(words)} ${t.words} · ${n(lines.length)} ${t.lines} · ${n(unique.length)} ${t.unique}`;
  output.value=action==='dedupe'?unique.join('\n'):text;
 });
}
