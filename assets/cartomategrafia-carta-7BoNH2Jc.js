import"./modulepreload-polyfill-BonPLR5H.js";import{a as e,r as t}from"./cartas-BchXo9Iy.js";import{t as n}from"./progreso-DnR0Bq3m.js";var r=(e,t=document)=>t.querySelector(e),i=(e,t=document)=>[...t.querySelectorAll(e)],a=()=>window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;function o(e,i,a){let o=n(i.id);e.innerHTML=`
    <div class="carta-detail">
      <a class="back-btn" href="hub.html">← Volver al menú</a>
      <span class="carta-detail-mundo">Mundo ${a.numero}: ${a.titulo}</span>

      <div class="ficha-flip" id="fichaFlip">
        <div class="ficha-flip-inner">
          <div class="ficha-face ficha-front">
            <span class="ficha-code">${i.id}</span>
            <span class="ficha-tipo">${i.tipo} · ${i.categoria}</span>

            <div class="ficha-emblema" aria-hidden="true">${i.simbolo}</div>
            <h1 class="ficha-nombre">${i.titulo.toUpperCase()}</h1>
            <p class="ficha-subtitulo">${i.subtitulo}</p>

            <div class="ficha-seccion">
              <p class="ficha-seccion-titulo">¿QUÉ ES?</p>
              <p class="ficha-definicion">${i.definicion}</p>
            </div>

            <div class="ficha-seccion">
              <p class="ficha-seccion-titulo">OBSERVA</p>
              <div class="ficha-observa" id="fichaObserva"></div>
            </div>

            <div class="ficha-seccion">
              <p class="ficha-seccion-titulo">PUEDES RECONOCERLA CUANDO...</p>
              <ul class="ficha-reconoce-list">
                ${i.reconoce.map(e=>`<li>${e}</li>`).join(``)}
              </ul>
            </div>

            <div class="ficha-seccion">
              <p class="ficha-seccion-titulo">RELACIONADA CON</p>
              <div class="ficha-relacion">${function(e){return e.relacionados.map((n,r)=>{let i=t(n),a=i?i.id:n;return`<span class="${n===e.id?`ficha-relacion-badge is-actual`:`ficha-relacion-badge`}">${a}</span>${r<e.relacionados.length-1?`<span class="ficha-relacion-arrow">→</span>`:``}`}).join(``)}(i)}</div>
            </div>

            <div class="ficha-seccion ficha-acciones" id="fichaAcciones"></div>
          </div>

          <div class="ficha-face ficha-back">
            <p class="ficha-back-titulo">FICHA DE DOMINIO · ${i.id}</p>

            <div class="ficha-back-seccion">
              <p class="ficha-back-seccion-titulo">CATEGORÍA</p>
              <p class="ficha-back-seccion-valor">${i.categoria}</p>
            </div>

            <div class="ficha-back-seccion">
              <p class="ficha-back-seccion-titulo">DEPENDENCIAS</p>
              <p class="ficha-back-seccion-valor">${i.dependencias.length?i.dependencias.map(e=>(t(e)||{}).titulo||e).join(`, `):`Ninguna — es una carta raíz`}</p>
            </div>

            <div class="ficha-back-seccion">
              <p class="ficha-back-seccion-titulo">IDEA CENTRAL</p>
              <p class="ficha-back-seccion-valor">${i.ideaCentral}</p>
            </div>

            <div class="ficha-back-seccion">
              <p class="ficha-back-seccion-titulo">PALABRAS RELACIONADAS</p>
              <p class="ficha-back-seccion-valor">${i.palabrasClave.join(` · `)}</p>
            </div>

            <div class="ficha-back-seccion">
              <p class="ficha-back-seccion-titulo">TU DOMINIO</p>
              ${c(o)}
            </div>
          </div>
        </div>
      </div>
      <p class="ficha-flip-hint">Toca la ficha para girarla</p>
    </div>
  `,s(r(`#fichaObserva`),i.observa.frames),function(e,t,n){e.innerHTML=n.estado===`sin-empezar`?`<a class="btn btn-primary" href="${t.href}">IR AL RETO →</a>`:`
    ${c(n,{reconocido:`RECONOCIDO`,aplicado:`APLICADO`,dominado:`DOMINADO`}[n.estado])}
    <a class="btn btn-primary" href="${t.href}">Practicar de nuevo</a>
    <a class="btn" href="mapa.html">Volver al mapa</a>
  `}(r(`#fichaAcciones`),i,o);let l=r(`#fichaFlip`);l.addEventListener(`click`,e=>{e.target.closest(`.ficha-acciones`)||l.classList.toggle(`is-flipped`)})}function s(e,t){if(e.innerHTML=t.map((e,t)=>`
      <div class="observa-frame${t===0?` is-active`:``}">
        <span class="observa-frame-texto">${e.texto}</span>
        <span class="observa-frame-etiqueta">${e.etiqueta}</span>
      </div>
    `).join(``),a()||t.length<2)return;let n=i(`.observa-frame`,e),r=0;setInterval(()=>{n[r].classList.remove(`is-active`),r=(r+1)%n.length,n[r].classList.add(`is-active`)},1800)}function c(e,t){let n=t||{reconocido:`RECONOCIDO`,aplicado:`APLICADO`,dominado:`DOMINADO`}[e.estado];return`
    ${n?`<span class="ficha-estado-badge ${e.estado}">${n}</span>`:``}
    <div class="ficha-dominio-bar"><div class="ficha-dominio-fill" style="width:${e.porcentaje}%"></div></div>
    <p class="ficha-dominio-texto">${e.porcentaje}% de dominio · ${e.aciertos}/${e.total} respuestas · ${e.intentos} intento(s)</p>
  `}(function(n){let r=new URLSearchParams(window.location.search).get(`id`),i=t(r);if(!i){n.innerHTML=`
      <div class="carta-detail">
        <p class="carta-not-found">No encontramos esa carta.</p>
        <a class="btn btn-primary" href="hub.html">← Volver al menú</a>
      </div>
    `;return}document.title=`${i.id} · ${i.titulo} — Cartomategrafía`;let a=e(i.mundoId),s=i.estado===`disponible`;!s||!i.simbolo?n.innerHTML=`
      <div class="carta-detail">
        <a class="back-btn" href="hub.html">← Volver al menú</a>
        <span class="carta-detail-mundo">Mundo ${a.numero}: ${a.titulo}</span>
        <span class="carta-detail-id">${i.id}</span>
        <h1>${i.titulo}</h1>
        ${s?`
              <p class="carta-detail-msg">Este concepto ya se puede practicar.</p>
              <a class="btn btn-primary" href="${i.href}">Jugar</a>
            `:`
              <p class="carta-detail-msg">El juego de esta carta todavía está en diseño. Vuelve pronto.</p>
              <a class="btn" href="hub.html">Ver otras cartas</a>
            `}
      </div>
    `:o(n,i,a)})(r(`#app`));