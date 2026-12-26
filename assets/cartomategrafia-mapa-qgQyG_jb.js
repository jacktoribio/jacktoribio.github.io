import"./modulepreload-polyfill-BonPLR5H.js";import{i as e,n as t}from"./cartas-BchXo9Iy.js";var n=(e,t=document)=>t.querySelector(e),r=(e,t=document)=>[...t.querySelectorAll(e)],i={id:`lobby`,numero:0,titulo:`Lobby`,subtitulo:`El punto de partida`,color:`#174A5B`,descripcion:`Tu campamento base. Desde aquí comienza toda expedición por Cartomategrafía.`},a={lobby:{x:50,y:90},mundo1:{x:28,y:74},mundo2:{x:68,y:58},mundo3:{x:32,y:42},mundo4:{x:70,y:26},mundo5:{x:46,y:10}};function o(e){return e===`actual`?`TÚ ESTÁS AQUÍ`:e===`disponible`?`DISPONIBLE`:`BLOQUEADO`}function s(e,t){r(`.map-node`).forEach(e=>e.classList.toggle(`seleccionado`,e.dataset.id===t.id)),function(e){let t=n(`#worldPanel`),r=e.id===`lobby`?`Lobby`:`Mundo ${e.numero} · ${e.titulo}`,i;i=e.estado===`actual`?`<button class="panel-action" type="button" disabled aria-disabled="true">Próximamente</button>`:e.estado===`disponible`?`<a class="panel-action panel-action-primary" href="mundos.html">ENTRAR <span aria-hidden="true">→</span></a>`:`<button class="panel-action" type="button" disabled aria-disabled="true">Bloqueado</button>`,t.innerHTML=`
    <div class="panel-header" style="--node-color:${e.color}">
      <span class="panel-estado estado-${e.estado}">${o(e.estado)}</span>
      <h2>${r}</h2>
      <p class="panel-subtitulo">${e.subtitulo}</p>
    </div>
    <p class="panel-descripcion">${e.descripcion}</p>
    ${i}
  `}(t)}{let c=[i,...t.map(t=>({id:t.id,numero:t.numero,titulo:t.titulo,subtitulo:t.subtitulo,color:t.color,sinCartas:!!t.sinCartas,descripcion:function(t){let n=e(t.id).slice(0,4).map(e=>e.titulo).join(`, `);return n?`Conceptos: ${n}.`:`Este Mundo todavía se está escribiendo en el libro.`}(t)}))].map(t=>({...t,estado:t.id===`lobby`?`actual`:e(t.id).some(e=>e.estado===`disponible`)?`disponible`:`bloqueado`}));(function(e){let t=e.filter(e=>e.id!==`lobby`),r=t.filter(e=>e.estado===`disponible`).length;n(`#statDisponibles`).textContent=`${r} de ${t.length} Mundos disponibles`})(c),function(e){let t=n(`#mapPaths`),r=[];for(let t=0;t<e.length-1;t++){let n=a[e[t].id],i=a[e[t+1].id],o=e[t].estado!==`bloqueado`&&e[t+1].estado!==`bloqueado`,s=(n.x+i.x)/2,c=(n.y+i.y)/2+(t%2==0?-6:6),l=`M ${n.x} ${n.y} Q ${s} ${c} ${i.x} ${i.y}`;r.push(`<path class="map-path ${o?`activo`:`bloqueado`}" d="${l}" vector-effect="non-scaling-stroke"></path>`)}t.innerHTML=r.join(``)}(c),function(e){let t=n(`#mapNodes`);t.innerHTML=e.map(e=>{let t=a[e.id],n=e.estado===`actual`,r=e.estado===`bloqueado`;return`
        <button
          type="button"
          class="map-node estado-${e.estado}"
          id="node-${e.id}"
          data-id="${e.id}"
          style="left:${t.x}%; top:${t.y}%; --node-color:${e.color};"
          aria-label="${e.id===`lobby`?`Lobby`:`Mundo ${e.numero}: ${e.titulo}`} — ${o(e.estado)}"
        >
          ${n?`<span class="you-marker" aria-hidden="true">TÚ</span>`:``}
          <span class="node-badge" aria-hidden="true">
            <span class="node-numero">${e.numero}</span>
            ${r?`<span class="node-lock" aria-hidden="true">🔒</span>`:``}
          </span>
          <span class="node-label">${e.id===`lobby`?`Lobby`:e.titulo}</span>
        </button>
      `}).join(``)}(c),s(c,c[0]),r(`.map-node`).forEach(e=>{e.addEventListener(`click`,()=>{let t=c.find(t=>t.id===e.dataset.id);t.estado===`bloqueado`&&function(e){window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||(e.classList.add(`shake`),setTimeout(()=>e.classList.remove(`shake`),400))}(e),s(c,t)})})}