const locale=document.documentElement.lang;
const storageKey='morphogenesis-language';
try {
 const explicit=new URLSearchParams(location.search).get('lang');
 const saved=localStorage.getItem(storageKey);
 const internal=document.referrer.startsWith(location.origin+'/');
 if(location.pathname==='/' && explicit!=='en-US' && saved==='pt-BR' && !internal){location.replace('/pt-br/'+location.search+location.hash);}
 if(location.pathname.startsWith('/pt-br/')||explicit==='en-US')localStorage.setItem(storageKey,locale);
} catch { /* Direct language links remain functional when local storage is unavailable. */ }
for(const link of document.querySelectorAll<HTMLAnchorElement>('[data-locale-link]')){
 const original=link.href;
 const updateTarget=()=>{const target=new URL(original);for(const [key,value] of new URLSearchParams(location.search)){if(key!=='lang')target.searchParams.set(key,value);}target.hash=location.hash;link.href=target.href;};
 updateTarget();
 link.addEventListener('click',()=>{updateTarget();try{localStorage.setItem(storageKey,link.dataset.localeLink!);}catch{}});
}
if(document.body.dataset.error==='true' && location.pathname.startsWith('/pt-br/') && location.pathname!=='/pt-br/404/'){
 location.replace('/pt-br/404/');
}
