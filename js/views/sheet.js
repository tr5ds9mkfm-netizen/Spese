import {$,today} from '../utils.js';
import * as S from '../store.js';
import {CATS} from '../categories.js';

let editId=null,cat='spesa',done=()=>{};
const chips=()=>{$('#chips').innerHTML=CATS.map(c=>`<button data-c="${c.id}" class="${c.id===cat?'sel':''}"><i class="fa-solid fa-${c.i}" style="color:${c.c}"></i> ${c.n}</button>`).join('')};

export function closeSheet(){$('#sheet').classList.remove('on');$('#scrim').classList.remove('on');document.activeElement.blur()}

export function openSheet(id,month){
 const i=id?S.get(id):null;editId=i?i.id:null;if(i)cat=i.cat;chips();
 $('#amt').value=i?(i.amount/100).toFixed(2).replace('.',','):'';
 $('#amt').placeholder='0,00 €';
 $('#date').value=i?i.date:(today().startsWith(month)?today():month+'-01');
 $('#desc').value=i?i.note:'';
 $('#save').textContent=i?'Salva modifiche':'Salva spesa';
 $('#del').hidden=!i;
 $('#scrim').classList.add('on');$('#sheet').classList.add('on');
 if(!i)setTimeout(()=>$('#amt').focus(),250);
}

export function initSheet(onDone){
 done=onDone;
 $('#scrim').onclick=closeSheet;
 $('#chips').onclick=e=>{const b=e.target.closest('button');if(b){cat=b.dataset.c;chips()}};
 $('#save').onclick=()=>{
  const v=Math.round(parseFloat($('#amt').value.replace(/[^\d,.-]/g,'').replace(',','.'))*100);
  if(!(v>0)){$('#amt').placeholder='Inserisci un importo';$('#amt').focus();return}
  const d=$('#date').value||today();
  S.upsert({id:editId||undefined,amount:v,cat,date:d,note:$('#desc').value.trim()});
  closeSheet();done(d);
 };
 $('#del').onclick=()=>{
  if(!confirm('Eliminare questa spesa?'))return;
  const d=S.get(editId).date;S.remove(editId);closeSheet();done(d);
 };
}
