// Icone: FontAwesome Free (solid). Per aggiungere una categoria basta una riga qui.
export const CATS=[
 {id:'casa',n:'Casa',i:'house',c:'#3B5BFF'},
 {id:'spesa',n:'Spesa',i:'cart-shopping',c:'#12B886'},
 {id:'rist',n:'Ristoranti',i:'utensils',c:'#F59F00'},
 {id:'trasp',n:'Trasporti',i:'car',c:'#7950F2'},
 {id:'salute',n:'Salute',i:'heart-pulse',c:'#E8590C'},
 {id:'svago',n:'Svago',i:'film',c:'#D6336C'},
 {id:'shop',n:'Shopping',i:'bag-shopping',c:'#15AABF'},
 {id:'abb',n:'Abbonamenti',i:'rotate',c:'#74B816'},
 {id:'altro',n:'Altro',i:'ellipsis',c:'#868E96'}];
export const catOf=id=>CATS.find(c=>c.id===id)||CATS[CATS.length-1];
export const icon=c=>`<div class="ico" style="background:${c.c}22;color:${c.c}"><i class="fa-solid fa-${c.i}"></i></div>`;
