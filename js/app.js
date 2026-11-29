import {$,monthLabel,shift,today} from './utils.js';
import {overview} from './views/overview.js';
import {list} from './views/list.js';
import {dataView,dataMount} from './views/data.js';
import {openSheet,initSheet} from './views/sheet.js';

// Ogni pagina = una funzione che restituisce HTML (+ mount opzionale per gli eventi).
const routes={
 panoramica:{view:overview,month:true},
 movimenti:{view:list,month:true},
 dati:{view:dataView,mount:dataMount}
};
let month=today().slice(0,7);

function render(){
 const name=location.hash.slice(2),key=routes[name]?name:'panoramica',r=routes[key];
 document.querySelectorAll('.tabbar a').forEach(a=>a.classList.toggle('on',a.dataset.r===key));
 $('#top').hidden=$('#add').hidden=!r.month;
 $('#mlabel').textContent=monthLabel(month);
 $('#view').innerHTML=r.view(month);
 if(r.mount)r.mount($('#view'),render);
 window.scrollTo(0,0);
}

$('#prev').onclick=()=>{month=shift(month,-1);render()};
$('#next').onclick=()=>{month=shift(month,1);render()};
$('#add').onclick=()=>openSheet(null,month);
$('#view').onclick=e=>{const r=e.target.closest('.row');if(r)openSheet(+r.dataset.id,month)};
initSheet(d=>{month=d.slice(0,7);render()});
addEventListener('hashchange',render);
render();

if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
