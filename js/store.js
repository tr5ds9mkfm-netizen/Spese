// Unico punto di accesso ai dati (localStorage). Stessa chiave della prima versione.
const K='spese.v1';
let items=[];
try{items=JSON.parse(localStorage.getItem(K)||'[]')}catch(e){}
const persist=()=>{try{localStorage.setItem(K,JSON.stringify(items))}catch(e){alert('Impossibile salvare i dati su questo dispositivo.')}};
export const all=()=>items;
export const get=id=>items.find(i=>i.id===id);
export const ofMonth=m=>items.filter(i=>i.date.startsWith(m));
export const total=l=>l.reduce((a,i)=>a+i.amount,0);
export const byCategory=l=>{const by={};l.forEach(i=>by[i.cat]=(by[i.cat]||0)+i.amount);return Object.entries(by).sort((a,b)=>b[1]-a[1])};
export const upsert=e=>{const i=e.id&&get(e.id);if(i)Object.assign(i,e);else items.push({...e,id:Date.now()});persist()};
export const remove=id=>{items=items.filter(i=>i.id!==id);persist()};
export const replaceAll=l=>{items=l.filter(i=>i&&i.amount>0&&i.date);persist();return items.length};
