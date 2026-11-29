import {eur,esc,dayLabel} from '../utils.js';
import * as S from '../store.js';
import {catOf,icon} from '../categories.js';

export function list(month){
 const cur=S.ofMonth(month).sort((a,b)=>b.date.localeCompare(a.date)||b.id-a.id);
 if(!cur.length)return `<div class="empty">Nessun movimento in questo mese.<br>Tocca + per aggiungerne uno.</div>`;
 const days={};cur.forEach(i=>(days[i.date]=days[i.date]||[]).push(i));
 return Object.keys(days).map(d=>`<div class="day">${dayLabel(d)}</div><div class="card">`+
  days[d].map(i=>{const o=catOf(i.cat);
   return `<button class="row" data-id="${i.id}">${icon(o)}<div style="min-width:0"><div class="n">${o.n}</div>${i.note?`<div class="s">${esc(i.note)}</div>`:''}</div><div class="v">${eur(i.amount)}</div></button>`}).join('')+`</div>`).join('');
}
