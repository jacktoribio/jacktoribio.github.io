import"./modulepreload-polyfill-BonPLR5H.js";import{i as e,n as t}from"./cartas-BchXo9Iy.js";function n(e){let t=e.estado===`disponible`,n=t?e.href:`carta.html?id=${e.id}`,r=t?`<span class="badge badge-disponible">Jugar</span>`:`<span class="badge badge-proximamente">Próximamente</span>`;return`
    <a class="carta-row" href="${n}">
      <span class="carta-id">${e.id}</span>
      <span class="carta-titulo">${e.titulo}</span>
      ${r}
    </a>
  `}{let r=((e,t=document)=>t.querySelector(e))(`#app`);r.innerHTML=`
    <div class="hub">
      <h1>Cartomategrafía<br><span>El Idioma del Razonamiento</span></h1>
      <p class="subtitle">Elige un Mundo y practica sus cartas</p>
      <div class="mundos">
        ${t.map(function(t){let r=e(t.id);return t.sinCartas?`
      <section class="mundo-section" style="--accent:${t.color}">
        <header class="mundo-header">
          <span class="mundo-num">Mundo ${t.numero}</span>
          <h2>${t.titulo}</h2>
          <p>${t.subtitulo}</p>
        </header>
        <p class="mundo-empty">Este Mundo todavía se está escribiendo en el libro — vuelve más adelante.</p>
      </section>
    `:`
    <section class="mundo-section" style="--accent:${t.color}">
      <header class="mundo-header">
        <span class="mundo-num">Mundo ${t.numero}</span>
        <h2>${t.titulo}</h2>
        <p>${t.subtitulo}</p>
      </header>
      <div class="carta-list">
        ${r.map(n).join(``)}
      </div>
    </section>
  `}).join(``)}
      </div>
    </div>
  `}