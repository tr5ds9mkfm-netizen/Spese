import {eur,shift} from '../utils.js';
import * as S from '../store.js';
import {catOf,icon} from '../categories.js';

export function overview(month){
 const cur=S.ofMonth(month),tot=S.total(cur),ptot=S.total(S.ofMonth(shift(month,-1)));
 const diff=ptot&&tot?(p=>`<span class="chip ${p>0?'up':'down'}"><i class="fa-solid fa-arrow-trend-${p>0?'up':'down'}"></i> ${p>0?'+':''}${p}% rispetto al mese scorso</span>`)(Math.round((tot-ptot)/ptot*100)):'';
 const hero=`<div class="hero"><small>Spesa del mese</small><div class="big">${eur(tot)}</div>${diff}</div>`;
 if(!cur.length)return hero+`<div class="empty">Nessuna spesa in questo mese.<br>Tocca + per aggiungere la prima.</div>`;
 const rank=S.byCategory(cur),[tc,tv]=rank[0],t=catOf(tc);
 return hero+
 `<div class="bar">${rank.map(([c,v])=>`<i style="flex:${v};background:${catOf(c).c}"></i>`).join('')}</div>
 <div class="top1">Spendi di più in <b><i class="fa-solid fa-${t.i}" style="color:${t.c}"></i> ${t.n}</b>: ${eur(tv)}, il ${Math.round(tv/tot*100)}% del totale.</div>
 <h2>Per categoria</h2>
 <div class="card">${rank.map(([c,v])=>{const o=catOf(c),p=Math.round(v/tot*100);
  return `<div class="cat">${icon(o)}<div class="n">${o.n}<span class="p">${p}%</span></div><div class="v">${eur(v)}</div><div class="meter"><i style="width:${p}%;background:${o.c}"></i></div></div>`}).join('')}</div>`;
}
