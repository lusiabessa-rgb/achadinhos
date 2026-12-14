// Assinatura do app: parte grátis + cadeado + tela "Assinar".
// Entra no app pelo montar.js; o esboço continua igual. Roda depois do script principal,
// por isso troca as funções de abrir (abrir, abrirVale...) por versões que olham o cadeado.
(() => {
  // ===== O que fica grátis (a Lusia decide; é só mudar os números) =====
  const GRATIS = { desenhos: 3, formas: 2, letras: 5, numeros: 3, quebra: 2 };
  // Jogo das Cores e Feira das Frutas ficam abertos. Vale Encantado e Sequência são da assinatura.
  // Link de pagamento da Kiwify (produto novo, pagamento único R$ 19,90)
  const LINKS = { unico: "https://pay.kiwify.com.br/A5D0ex8" }; // 02/12: pagamento ÚNICO de R$ 19,90 (decisão dela, 28/11); sem plano mensal nem anual
  // TRAVA FORTE (31/10): endereço do servidor (Google Apps Script, mini-app/trava/Codigo.gs).
  // Vazio = ainda não instalado: o app usa a lista antiga de e-mails (assinantes.json).
  const SERVIDOR = "https://script.google.com/macros/s/AKfycbylt4cbcJ9s2M_cmMI48UTH3LvC6yZRts-MnqSerCxDreYWhzdMZZR8_Wbc2nvFaEW-/exec";
  const SAL = "colore-com-helena";
  const VALE_SEM_INTERNET = 35 * 864e5; // 35 dias: depois disso precisa conferir de novo com internet

  const TERMOS_VERSAO = "2026-11-18"; // mudou os Termos/Privacidade? troque a data
  let aceite = null;
  let st = {};
  try { st = JSON.parse(localStorage.getItem("helena-assinatura")) || {}; } catch (e) {}
  // PORTEIRO (02/12): as imagens da assinatura (pasta p/) só saem do servidor para quem manda o passe. O passe vai num cookie,
  // que o navegador anexa sozinho nos pedidos de imagem. Sem passe (ou vencido/cancelado) = "acesso negado".
  const cookiePasse = () => {
    try {
      const seg = location.protocol === "https:" ? "; Secure" : "";
      document.cookie = st.passe
        ? "helena_passe=" + encodeURIComponent(st.passe) + "; path=/; max-age=" + 35 * 86400 + "; SameSite=Lax" + seg
        : "helena_passe=; path=/; max-age=0; SameSite=Lax" + seg;
    } catch (e) {}
  };
  const salva = () => { try { localStorage.setItem("helena-assinatura", JSON.stringify(st)); } catch (e) {} cookiePasse(); };
  // TESTE GRÁTIS (16/11, pedido da dona para as mães dos alunos): link com ?teste=3dias (o antigo 7dias também vale, mas dá 3) libera tudo
  // por TESTE_DIAS dias a contar do 1º acesso neste aparelho; depois volta a ser a versão grátis (com o convite para assinar).
  const TESTE_DIAS = 3; // 16/11: ela mudou de 7 para 3 dias
  try { if (/^(3|7)dias$/.test(new URLSearchParams(location.search).get("teste") || "") && !st.testeDesde) { st.testeDesde = Date.now(); localStorage.setItem("helena-assinatura", JSON.stringify(st)); } } catch (e) {}
  const emTeste = () => !!st.testeDesde && Date.now() - st.testeDesde < TESTE_DIAS * 864e5;
  const assinante = () => (!!st.ok && (!SERVIDOR || !!st.passe) && Date.now() - (st.conferido || 0) < VALE_SEM_INTERNET); // 16/11: o teste NÃO entra aqui (só libera o quebra-cabeça)

  async function hashDo(email) {
    const dados = new TextEncoder().encode(SAL + ":" + email.trim().toLowerCase());
    const h = await crypto.subtle.digest("SHA-256", dados);
    return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, "0")).join("");
  }

  // Confere o e-mail na lista do site. Devolve true/false, ou null se estiver sem internet.
  async function confere(email) {
    if (SERVIDOR) return null; // 02/12: com o servidor ligado, a lista aberta (assinantes.json) não libera mais ninguém
    try {
      const r = await fetch("assinantes.json?t=" + Date.now(), { cache: "no-store" });
      if (!r.ok) return null;
      const lista = await r.json();
      return (lista.hashes || []).includes(await hashDo(email));
    } catch (e) { return null; }
  }

  // ===== Visual do cadeado e da janela =====
  const css = document.createElement("style");
  css.textContent = `
    .trancado { position: relative; opacity: .55; }
    .trancado::after { content: "🔒"; position: absolute; top: 6px; right: 8px; font-size: 18px; }
    .secao.trancado { opacity: .7; }
    #valeCenarios button.trancado, .itemTurma.trancado { white-space: nowrap; }
    #valeCenarios button.trancado::after { position: static; display: inline-block; margin-left: 4px; font-size: 14px; vertical-align: middle; }
    .cartaoAssinatura { flex-wrap: wrap; }
    .cartaoAssinatura #assBonus { white-space: normal; flex-basis: 100%; max-width: 100%; line-height: 1.25; }
    .bannerInstalar { background: #FFF4D6; border: 2px solid #F7C531; border-radius: 18px; padding: 12px 14px; margin: 0 0 14px; color: #3a2e00; }
    .bannerInstalar b { font-size: 16px; }
    .bannerInstalar p { margin: 4px 0 8px; font-size: 14px; line-height: 1.35; }
    .bannerInstalar .linhaBt { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
    .bannerInstalar .agoraNao { background: none; border: 0; color: #7a6a30; text-decoration: underline; font-size: 13px; padding: 6px; }
    .btnSair { flex-basis: 100%; display: block; margin: 8px auto 0; background: none; border: 0; color: #777; font-size: 13px; text-decoration: underline; padding: 6px; }
    .cartaoAssinatura { display: flex; align-items: center; gap: 12px; background: #fff; border-radius: 18px;
      padding: 12px 14px; margin: 0 0 14px; box-shadow: 0 2px 10px rgba(0,0,0,.07); }
    .cartaoAssinatura p { margin: 0; flex: 1; font-size: 14px; line-height: 1.35; }
    .cartaoAssinatura .btn { white-space: nowrap; }
    #janelaAss { position: fixed; inset: 0; background: rgba(0,0,0,.45); display: none; place-items: center;
      z-index: 80; padding: 16px; }
    #janelaAss.aberta { display: grid; }
    #janelaAss .caixa { background: #fff; border-radius: 22px; padding: 22px 18px; max-width: 380px; width: 100%;
      text-align: center; }
    #janelaAss h2 { margin: 4px 0 8px; }
    #janelaAss p { margin: 0 0 14px; line-height: 1.4; }
    #janelaAss input { width: 100%; font-size: 18px; padding: 12px; border-radius: 12px; border: 2px solid #ddd;
      margin-bottom: 12px; text-align: center; }
    #janelaAss .botoes { display: flex; flex-direction: column; gap: 8px; }
    #janelaAss .msg { min-height: 20px; color: #B3261E; font-size: 14px; margin: 0 0 8px; }`;
  document.head.appendChild(css);

  const jan = document.createElement("div");
  jan.id = "janelaAss";
  jan.innerHTML = `<div class="caixa" id="janelaConteudo"></div>`;
  document.body.appendChild(jan);
  jan.addEventListener("click", e => { if (e.target === jan) fecha(); });
  const fecha = () => jan.classList.remove("aberta");
  const mostra = html => { $("janelaConteudo").innerHTML = html; jan.classList.add("aberta"); };

  // Tela do cadeado (é o que a criança vê): pede para chamar um adulto.
  function cadeado() {
    if (typeof calar === "function") calar();
    mostra(`<div style="font-size:52px">🔒</div>
      <h2>Essa parte é da versão completa</h2>
      <p>Chame um adulto para liberar todos os desenhos, letras, números, quebra-cabeças e jogos.</p>
      <div class="botoes">
        <button class="btn verde" id="assAdulto">👩 Sou o adulto</button>
        <button class="btn" id="assFecha">Voltar</button>
      </div>`);
    $("assAdulto").onclick = () => portaoDoAdulto();
    $("assFecha").onclick = fecha;
  }

  // Pergunta simples para a criança pequena não chegar sozinha no pagamento.
  function portaoDoAdulto(depois = paraAdulto) {
    const a = 3 + Math.floor(Math.random() * 6), b = 4 + Math.floor(Math.random() * 5);
    mostra(`<h2>Só para adultos</h2>
      <p>Quanto é ${a} + ${b}?</p>
      <input id="assConta" inputmode="numeric" autocomplete="off">
      <p class="msg" id="assMsg"></p>
      <div class="botoes">
        <button class="btn verde" id="assOk">Continuar</button>
        <button class="btn" id="assFecha">Voltar</button>
      </div>`);
    $("assOk").onclick = () => +$("assConta").value === a + b ? depois() : ($("assMsg").textContent = "Resposta errada.");
    $("assFecha").onclick = fecha;
  }

  function paraAdulto() {
    // 14/11 (ideia aprovada pela Lusia): quem testou a parte grátis volta para a compra com um convite forte.
    mostra(`<div style="font-size:44px">⭐</div>
      <h2>Gostou? Libere tudo!</h2>
      <p>Todos os desenhos, letras de A a Z, números, formas, quebra-cabeças e jogos, com a Hora da pausa que você controla. Sem anúncio. Desenhos novos chegando sempre.</p>
      <p style="margin:6px 0 4px"><span style="display:inline-block;background:#FFD93B;color:#111;font-size:30px;font-weight:800;padding:6px 18px;border-radius:14px;line-height:1.1">R$ 19,90<br><small style="font-size:15px;font-weight:700">pagamento único</small></span></p>
      <p style="font-size:13px;margin:0 0 12px">sem mensalidade<br>🛡️ 7 dias de garantia: se não gostar, devolvemos 100%</p>
      <div class="botoes">
        <button class="btn verde" id="assQuero">Quero liberar tudo</button>
        <button class="btn forte" id="assJa">Já comprei</button>
        <button class="btn" id="assFecha">Agora não</button>
      </div>`);
    $("assQuero").onclick = () => {
      mostra(`<h2>Quase lá!</h2>
        <p>Depois de pagar, volte aqui e toque em "Já comprei" com o mesmo e-mail da compra.</p>
        <div class="botoes">
          <button class="btn verde" id="assUnico">⭐ Quero liberar tudo</button>
          <button class="btn" id="assFecha">Voltar</button>
        </div>`);
      $("assUnico").onclick = () => window.open(LINKS.unico, "_blank");
      $("assFecha").onclick = fecha;
    };
    $("assJa").onclick = pedeEmail;
    $("assFecha").onclick = fecha;
  }

  function pedeEmail() {
    mostra(`<h2>Já comprei</h2>
      <p>Digite o e-mail usado na compra.</p>
      <input id="assEmail" type="email" inputmode="email" autocomplete="email" placeholder="seu@email.com" value="${st.email || ""}">
      <label style="display:flex;gap:10px;align-items:flex-start;text-align:left;font-size:14px;margin:12px 0 0;cursor:pointer">
        <input id="assAceite" type="checkbox" style="width:22px;height:22px;flex:none;margin:0" ${st.aceite ? "checked" : ""}>
        <span>Li e aceito os <a href="termos.html" target="_blank">Termos de uso</a> e a <a href="privacidade.html" target="_blank">Política de Privacidade</a>.</span>
      </label>
      <p class="msg" id="assMsg"></p>
      <div class="botoes">
        <button class="btn verde" id="assEntrar">Liberar o app</button>
        <button class="btn" id="assFecha">Voltar</button>
      </div>`);
    $("assFecha").onclick = fecha;
    if (SERVIDOR) $("assEntrar").textContent = "Mandar código para o e-mail";
    $("assEntrar").onclick = async () => {
      const email = $("assEmail").value.trim();
      if (!/^\S+@\S+\.\S+$/.test(email)) return ($("assMsg").textContent = "Confira o e-mail.");
      if (!$("assAceite").checked) return ($("assMsg").textContent = "Marque a caixinha para aceitar os Termos e a Privacidade.");
      // Registro do aceite (LGPD, 18/11): versão dos termos + data/hora, guardado no aparelho e mandado ao servidor
      aceite = st.aceite || { versao: TERMOS_VERSAO, em: new Date().toISOString() };
      if (SERVIDOR) return pedeCodigo(email);
      $("assMsg").textContent = "Conferindo...";
      const ok = await confere(email);
      if (ok === null) return ($("assMsg").textContent = "Sem internet agora. Tente de novo com internet.");
      if (!ok) return ($("assMsg").textContent = "Não achei esse e-mail. Se acabou de comprar, espere alguns minutos.");
      st = { email, ok: true, conferido: Date.now(), aceite };
      salva();
      montaInicio();
      mostra(`<div style="font-size:52px">🎉</div><h2>Tudo liberado!</h2><p>Bom divertimento!</p>
        <div class="botoes"><button class="btn verde" id="assFecha">Vamos lá</button></div>`);
      $("assFecha").onclick = fecha;
    };
  }

  // ===== Trava forte: código por e-mail (só com SERVIDOR) =====
  async function servidor(params) {
    try {
      const r = await fetch(SERVIDOR + "?" + new URLSearchParams(params), { cache: "no-store" });
      return r.ok ? await r.json() : null;
    } catch (e) { return null; }
  }
  const tudoLiberado = () => {
    montaInicio();
    mostra(`<div style="font-size:52px">🎉</div><h2>Tudo liberado!</h2><p>Bom divertimento!</p>
      <div class="botoes"><button class="btn verde" id="assFecha">Vamos lá</button></div>`);
    $("assFecha").onclick = fecha;
  };

  async function pedeCodigo(email) {
    $("assMsg").textContent = "Mandando...";
    const r = await servidor({ acao: "pedir", email });
    if (!r) return ($("assMsg").textContent = "Sem internet agora. Tente de novo com internet.");
    if (!r.ok) return ($("assMsg").textContent = r.msg || "Não deu certo. Tente de novo.");
    mostra(`<h2>Digite o código</h2>
      <p>${r.msg}</p>
      <input id="assCodigo" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000">
      <p class="msg" id="assMsg"></p>
      <div class="botoes">
        <button class="btn verde" id="assOkCod">Entrar</button>
        <button class="btn" id="assFecha">Voltar</button>
      </div>`);
    $("assFecha").onclick = fecha;
    $("assOkCod").onclick = async () => {
      const codigo = $("assCodigo").value.replace(/\D/g, "");
      if (codigo.length !== 6) return ($("assMsg").textContent = "O código tem 6 números.");
      $("assMsg").textContent = "Conferindo...";
      const e = await servidor({ acao: "entrar", email, codigo, aparelho: st.aparelho || "", aceite: aceite ? aceite.versao + "|" + aceite.em : "" });
      if (!e) return ($("assMsg").textContent = "Sem internet agora. Tente de novo com internet.");
      if (!e.ok) return ($("assMsg").textContent = e.msg || "Código errado.");
      st = { email, ok: true, conferido: Date.now(), passe: e.passe, aparelho: e.aparelho, aceite };
      salva();
      if (window.baixarMidiaHelena) window.baixarMidiaHelena(); // baixa já as imagens da assinatura (porteiro)
      tudoLiberado();
    };
  }

  // ===== Trava nas funções do app =====
  const original = { abrir, abrirSecao, abrirVale, abrirSequencia, abrirQuebra, montaQuebra, montaInicio };
  const livreNaSecao = i => assinante() || (secaoAtual === "quebra" && emTeste()) || i < (GRATIS[secaoAtual] ?? 0);
  const indiceQC = f => Object.keys(FIGURAS_QC).indexOf(f);

  abrir = (i, ...resto) => livreNaSecao(i) ? original.abrir(i, ...resto) : cadeado();
  // 20/11 (pedido dela: "só a Cozinha fica grátis... não deixe muitas coisas grátis, senão ninguém assina"):
  // os jogos novos nasceram depois da trava e estavam abertos para todos. Agora só 2 coisas são teste grátis: a COZINHA DA HELENA (cena do Vale) e a FEIRA DAS FRUTAS.
  const CENA_GRATIS = "cozinha";
  const jogosOriginais = { abrirJogo, abrirFeira, abrirTurma, mostrarCenario };
  abrirJogo = () => assinante() ? jogosOriginais.abrirJogo() : cadeado();
  // 20/11: a FEIRA DAS FRUTAS é a 2ª coisa grátis (escolha minha, ela autorizou: "duas está ótimo"). Não travar.
  abrirTurma = (id, ...resto) => assinante() ? jogosOriginais.abrirTurma(id, ...resto) : cadeado();
  mostrarCenario = id => (assinante() || id === CENA_GRATIS) ? jogosOriginais.mostrarCenario(id) : cadeado();
  abrirVale = () => {
    if (assinante()) return original.abrirVale();
    vale.cenario = CENA_GRATIS; // quem não assinou entra direto na Cozinha; as outras cenas pedem assinatura
    original.abrirVale();
    $("valeCenarios").querySelectorAll("button").forEach(b => b.classList.toggle("trancado", b.dataset.cen !== CENA_GRATIS));
  };
  abrirSequencia = () => assinante() ? original.abrirSequencia() : cadeado();
  montaQuebra = f => assinante() || emTeste() || indiceQC(f) < GRATIS.quebra ? original.montaQuebra(f) : cadeado();

  // Fim do tempo de tela (parte grátis): além da brincadeira, um convite para o adulto liberar tudo.
  if (typeof telaDescanso === "function") {
    const descansoOriginal = telaDescanso;
    telaDescanso = () => {
      const jaAberta = $("pausaTela").classList.contains("aberta");
      descansoOriginal();
      if (jaAberta || assinante() || $("pausaConvite")) return;
      const b = document.createElement("button");
      b.className = "btn verde"; b.id = "pausaConvite";
      b.style.marginTop = "10px";
      b.innerHTML = "⭐ Gostou? Libere tudo";
      b.onclick = () => portaoDoAdulto(); // abre POR CIMA do descanso: fechar volta para o bloqueio (a criança não escapa)
      $("pausaCaixa").appendChild(b);
    };
  }

  abrirSecao = id => {
    original.abrirSecao(id);
    if (assinante()) return;
    [...$("itens").children].forEach((b, i) => b.classList.toggle("trancado", i >= (GRATIS[id] ?? 0)));
  };
  abrirQuebra = () => {
    original.abrirQuebra();
    if (assinante() || emTeste()) return;
    [...$("qcLista").children].forEach((b, i) => b.classList.toggle("trancado", i >= GRATIS.quebra));
  };
  montaInicio = () => {
    original.montaInicio();
    const cartao = document.createElement("div");
    cartao.className = "cartaoAssinatura";
    if (emTeste() && !st.ok) {
      const faltam = Math.max(1, Math.ceil((st.testeDesde + TESTE_DIAS * 864e5 - Date.now()) / 864e5));
      cartao.innerHTML = `<span style="font-size:26px">🎁</span><p><b>Teste grátis</b><br>Quebra-cabeça liberado por mais ${faltam === 1 ? "1 dia" : faltam + " dias"}. Libere tudo quando quiser.</p>
        <button class="btn verde" id="assAbrir">Liberar tudo</button>`;
      document.querySelectorAll(".secao.s-vale, .secao.s-seq").forEach(b => b.classList.add("trancado"));
    } else if (assinante()) {
      // 16/11: bônus de quem assina (decisão da dona) = Kit 30 Dias de Férias + Mini Kit de Natal (PDF em pasta com nome secreto)
      cartao.innerHTML = `<span style="font-size:26px">⭐</span><p><b>Assinante</b><br>Tudo liberado. Obrigada!</p>
        <button class="btn verde" id="assBonus">🎁 Baixar meu bônus: Kit 30 Dias + Natal</button>`;
      // 02/12: o PDF NÃO fica mais no site. O link só chega depois que o servidor confere o passe da compra.
      // 13/12: sair deste aparelho = apaga passe, cookie e dados guardados no navegador (para celular emprestado ou app desinstalado)
      const sair = document.createElement("button"); sair.className = "btnSair"; sair.textContent = "Sair deste aparelho (apagar meus dados)";
      sair.onclick = async () => {
        if (!confirm("Sair deste aparelho? Seu acesso e as estrelas guardadas aqui serão apagados. Para voltar, é só entrar de novo com seu e-mail.")) return;
        try { Object.keys(localStorage).filter(k => k.startsWith("helena-")).forEach(k => localStorage.removeItem(k)); sessionStorage.clear(); } catch (e) {}
        st = {}; cookiePasse();
        try { if (window.caches) for (const k of await caches.keys()) await caches.delete(k); } catch (e) {}
        try { if (navigator.serviceWorker) for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister(); } catch (e) {}
        location.reload();
      };
      cartao.appendChild(sair);
      cartao.querySelector("#assBonus").onclick = async () => {
        const b = cartao.querySelector("#assBonus"); b.disabled = true; b.textContent = "Buscando seu bônus…";
        const r = st.passe ? await servidor({ acao: "bonus", passe: st.passe }) : null;
        b.disabled = false; b.textContent = "🎁 Baixar meu bônus: Kit 30 Dias + Natal";
        if (r && r.ok && r.url) window.open(r.url, "_blank");
        else alert(r && r.ok ? "Seu bônus está sendo preparado. Volte aqui em alguns minutos." : "Não consegui conferir agora. Veja se está com internet e tente de novo.");
      };
    } else {
      cartao.innerHTML = `<p style="font-size:16px;line-height:1.3"><b style="color:#111">Desenvolve concentração, imaginação e criatividade, brincando com as cores!</b></p>
        <button class="btn verde" id="assAbrir">Liberar tudo</button>`;
      document.querySelectorAll(".secao.s-vale, .secao.s-seq").forEach(b => b.classList.add("trancado"));
    }
    $("secoes").before(cartao);
    const velho = cartao.previousElementSibling;
    if (velho && velho.classList.contains("cartaoAssinatura")) velho.remove();
    montaInstalar();
    const btn = $("assAbrir");
    if (btn) btn.onclick = () => portaoDoAdulto();
  };

  // 14/12: convite para colocar o app na tela inicial (quem abre só pelo navegador acha que "não baixou").
  let pedidoInstalar = null;
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); pedidoInstalar = e; montaInstalar(); });
  window.addEventListener("appinstalled", () => { pedidoInstalar = null; document.querySelectorAll(".bannerInstalar").forEach(b => b.remove()); });
  const jaInstalado = () => (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  const montaInstalar = () => {
    document.querySelectorAll(".bannerInstalar").forEach(b => b.remove());
    if (jaInstalado()) return;
    try { if (Date.now() - Number(localStorage.getItem("helena-instalar-agora-nao") || 0) < 3 * 864e5) return; } catch (e) {}
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const ban = document.createElement("div"); ban.className = "bannerInstalar";
    ban.innerHTML = `<b>📲 Coloque o app na tela do celular</b>
      <p>${pedidoInstalar ? "Assim o ícone da Helena fica no seu celular e abre direto, sem digitar o endereço." : ios ? "Toque no botão de compartilhar (quadradinho com seta) e depois em <b>Adicionar à Tela de Início</b>." : "Toque nos <b>3 pontinhos ⋮</b> do Chrome e depois em <b>Instalar app</b> (ou Adicionar à tela inicial)."}</p>
      <div class="linhaBt">${pedidoInstalar ? '<button class="btn verde" id="instalarJa">Instalar agora</button>' : ""}<button class="agoraNao" id="instalarNao">Agora não</button></div>`;
    const topo = $("secoes"); if (!topo) return; topo.before(ban);
    const j = ban.querySelector("#instalarJa");
    if (j) j.onclick = async () => { try { pedidoInstalar.prompt(); await pedidoInstalar.userChoice; } catch (e) {} pedidoInstalar = null; montaInstalar(); };
    ban.querySelector("#instalarNao").onclick = () => { try { localStorage.setItem("helena-instalar-agora-nao", String(Date.now())); } catch (e) {} ban.remove(); };
  };

  // Os botões do início foram criados antes da trava: monta de novo.
  cookiePasse(); // quem já tinha passe guardado: garante o cookie do porteiro
  montaInicio();

  // Assinante: confere de novo sempre que abrir com internet (se cancelou, trava).
  if (SERVIDOR && st.passe) servidor({ acao: "conferir", passe: st.passe }).then(r => {
    if (!r) return; // sem internet: vale o passe guardado (até 35 dias)
    st.ok = !!r.ok; st.conferido = Date.now();
    if (r.passe) st.passe = r.passe;
    salva();
    montaInicio();
  });
  else if (SERVIDOR && st.ok && !st.passe) { st.ok = false; salva(); montaInicio(); } // quem entrou pela lista antiga entra de novo com código
  else if (st.email) confere(st.email).then(ok => {
    if (ok === null) return;
    st.ok = ok; st.conferido = Date.now(); salva();
    montaInicio();
  });
})();
