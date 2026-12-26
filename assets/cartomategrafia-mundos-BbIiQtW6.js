import"./modulepreload-polyfill-BonPLR5H.js";import{i as e,n as t}from"./cartas-BchXo9Iy.js";var n=(e,t=document)=>t.querySelector(e),r=(e,t=document)=>[...t.querySelectorAll(e)],i={id:`lobby`,numero:0,titulo:`Lobby`,subtitulo:`El punto de partida`,color:`#174A5B`,descripcion:`Tu campamento base. Desde aquí comienza toda expedición por Cartomategrafía.`};function a(e){return e===`actual`?`TÚ ESTÁS AQUÍ`:e===`disponible`?`DISPONIBLE`:`BLOQUEADO`}function o(t){if(t.id===`lobby`)return null;let n=e(t.id);return{disponibles:n.filter(e=>e.estado===`disponible`).length,total:n.length}}function s(e,t){r(`.world-card`).forEach(e=>e.classList.toggle(`seleccionado`,e.dataset.id===t.id)),c(t)}function c(t){let r=n(`#worldPanel`),i=t.id===`lobby`?`Lobby`:`Mundo ${t.numero} · ${t.titulo}`,o=t.id===`lobby`?[]:e(t.id),s;s=t.estado===`actual`?`<button class="panel-action" type="button" disabled aria-disabled="true">Próximamente</button>`:t.estado===`disponible`?`<a class="panel-action panel-action-primary" href="hub.html">ENTRAR AL MUNDO <span aria-hidden="true">→</span></a>`:`<button class="panel-action" type="button" disabled aria-disabled="true">MUNDO BLOQUEADO</button>`;let c=o.length?`<ul class="concept-list">${o.map(e=>`<li>${e.titulo}</li>`).join(``)}</ul>`:``;r.innerHTML=`
    <div class="panel-header" style="--card-color:${t.color}">
      <span class="panel-estado estado-${t.estado}">${a(t.estado)}</span>
      <h2>${i}</h2>
      <p class="panel-subtitulo">${t.subtitulo}</p>
    </div>
    <p class="panel-descripcion">${t.descripcion}</p>
    ${c}
    ${s}
  `}{let c=[i,...t.map(t=>({id:t.id,numero:t.numero,titulo:t.titulo,subtitulo:t.subtitulo,color:t.color,sinCartas:!!t.sinCartas,descripcion:function(t){let n=e(t.id).slice(0,4).map(e=>e.titulo).join(`, `);return n?`Conceptos: ${n}.`:`Este Mundo todavía se está escribiendo en el libro.`}(t)}))].map(t=>({...t,estado:t.id===`lobby`?`actual`:e(t.id).some(e=>e.estado===`disponible`)?`disponible`:`bloqueado`}));(function(e){let t=n(`#worldGrid`);t.innerHTML=e.map(e=>{let t=o(e),n=e.id===`lobby`?`Lobby`:e.titulo;return`
        <button
          type="button"
          class="world-card estado-${e.estado}"
          id="card-${e.id}"
          data-id="${e.id}"
          style="--card-color:${e.color};"
          aria-label="${e.id===`lobby`?`Lobby`:`Mundo ${e.numero}: ${e.titulo}`} — ${a(e.estado)}"
        >
          <span class="card-symbol" aria-hidden="true">
            ${e.numero.toString().padStart(2,`0`)}
            ${e.estado===`bloqueado`?`<span class="card-lock" aria-hidden="true">🔒</span>`:``}
          </span>
          <span class="card-nombre">${n}</span>
          <span class="card-subtitulo">${e.subtitulo}</span>
          <span class="card-estado estado-${e.estado}">
            ${e.estado===`actual`?`<span class="card-you" aria-hidden="true">TÚ</span>`:``}
            ${a(e.estado)}
          </span>
          ${t?`<span class="card-conteo">${t.disponibles} de ${t.total} cartas disponibles</span>`:``}
        </button>
      `}).join(``)})(c),s(c,c.find(e=>e.estado===`disponible`)||c[0]),r(`.world-card`).forEach(e=>{e.addEventListener(`click`,()=>{let t=c.find(t=>t.id===e.dataset.id);t.estado===`bloqueado`&&function(e){window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||(e.classList.add(`shake`),setTimeout(()=>e.classList.remove(`shake`),400))}(e),s(c,t)})})}