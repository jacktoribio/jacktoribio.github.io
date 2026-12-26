var e={success:80,partial:50},t={success:{title:`¡MUY BIEN!`,subtitle:`Has completado el reto y ampliado tu mapa de conocimiento.`},partial:{title:`¡SIGUES AVANZANDO!`,subtitle:`Has descubierto parte del camino. Cada intento aporta algo nuevo.`},retry:{title:`UNA NUEVA OPORTUNIDAD`,subtitle:`Revisa tus descubrimientos y vuelve a intentarlo.`}};function n(n,{percentage:r,eyebrow:i,retoLabel:a,metricas:o,desglose:s,nota:c,acciones:l}){let u=r>=e.success?`success`:r>=e.partial?`partial`:`retry`,d=t[u],f=c?`<p class="resultado-nota" role="status">${c}</p>`:``;n.innerHTML=`
    <div class="resultado resultado--${u}">
      <div class="resultado-inner">
        <div class="resultado-header">
          <span class="resultado-brand-mark" aria-hidden="true">◈</span>
          <span class="resultado-brand-name">CARTOMATEGRAFÍA</span>
        </div>

        <div class="resultado-card--enter">
          <p class="resultado-eyebrow">${i}</p>
          <h2 class="resultado-title">${d.title}</h2>
          <p class="resultado-subtitle">${d.subtitle}</p>

          <div class="resultado-character">
            <div class="resultado-character-frame">
              <div class="resultado-character-silhouette"></div>
            </div>
            <span class="resultado-character-label">Matematicante</span>
          </div>

          <p class="resultado-challenge">${a}</p>${f}

          <div class="resultado-metrics">
            ${o.map(e=>`<div class="resultado-metric">
              <div class="resultado-metric-value">${e.valor}</div>
              <div class="resultado-metric-label">${e.label}</div>
            </div>`).join(`
            `)}
          </div>

          <div class="resultado-learning">
            <p class="resultado-learning-title">Lo que descubriste</p>
            ${s.map(e=>`
              <div class="resultado-category-row">
                <span class="resultado-category-label">${e.label}</span>
                <span class="resultado-category-bar">
                  <span class="resultado-category-bar-fill" style="width:${e.percentage}%; background:${e.color}"></span>
                </span>
                <span class="resultado-category-value">${e.valor}</span>
              </div>
            `).join(``)}
          </div>

          <div class="resultado-actions">
            <button class="resultado-btn resultado-btn-primary" id="continueBtn">${l.primaria.label}</button>
            <button class="resultado-btn resultado-btn-secondary" id="retryBtn">${l.secundaria.label}</button>
            <button class="resultado-btn resultado-btn-tertiary" id="mapBtn">${l.terciaria.label}</button>
          </div>
        </div>
      </div>
    </div>
  `,n.querySelector(`#continueBtn`).addEventListener(`click`,l.primaria.onClick),n.querySelector(`#retryBtn`).addEventListener(`click`,l.secundaria.onClick),n.querySelector(`#mapBtn`).addEventListener(`click`,l.terciaria.onClick)}export{n as t};