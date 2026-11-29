import {$,today} from '../utils.js';
import * as S from '../store.js';

export const dataView=()=>`<h2>Dati e backup</h2><div class="card pad">
 <p class="note">Le spese sono salvate solo su questo dispositivo (${S.all().length} registrate). Esporta un backup per tenerle al sicuro o per spostarle su un altro dispositivo.</p>
 <button class="btn" id="exp"><i class="fa-solid fa-download"></i> Esporta backup</button>
 <button class="btn alt" id="imp"><i class="fa-solid fa-upload"></i> Importa backup</button>
 <input type="file" id="file" accept="application/json,.json" hidden></div>`;

export function dataMount(el,refresh){
 $('#exp').onclick=()=>{
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify({v:1,items:S.all()},null,1)],{type:'application/json'}));
  a.download=`spese-backup-${today()}.json`;document.body.appendChild(a);a.click();a.remove();
 };
 $('#imp').onclick=()=>$('#file').click();
 $('#file').onchange=async e=>{
  try{
   const j=JSON.parse(await e.target.files[0].text());
   if(!Array.isArray(j.items))throw 0;
   if(confirm(`Importare ${j.items.length} spese? Quelle attuali verranno sostituite.`)){S.replaceAll(j.items);refresh()}
  }catch(x){alert('File di backup non valido.')}
  e.target.value='';
 };
}
