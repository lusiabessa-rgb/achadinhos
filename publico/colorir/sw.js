// Guarda o app no celular para abrir sem internet. O montar.js troca a469cb9cc2 a cada mudança.
// 02/12 (app leve): o index.html agora é pequeno; imagens e áudios ficam na pasta m/ e são guardados
// aos poucos (ao usar e, depois de abrir, em segundo plano), sem travar a abertura.
const CACHE = "helena-a469cb9cc2";
const ARQUIVOS = ["./", "index.html", "assinatura.js", "manifest.webmanifest", "icone-192.png", "icone-512.png", "icone-180.png"];
const MIDIA = ["m/11169a7487fc.jpg","m/5c529f4d45b6.mp3","m/27d528f996f9.mp3","m/72e7abac26e4.mp3","m/4f3b237e11fe.mp3","m/9949281ea3b5.mp3","m/396eebed255e.mp3","m/c75f6d3f0092.mp3","m/fde8b2509b60.mp3","m/bd4c7ae10a1c.mp3","m/020b955e679e.mp3","m/10f4ad8eea72.mp3","m/4439f52221ab.mp3","m/d6d0d4e43f4c.mp3","m/cfd5e93ded2d.mp3","m/18db41384bed.mp3","m/62531e377171.mp3","m/57e82b22a4b2.mp3","m/9f025a089921.mp3","m/d4491ffbf01e.mp3","m/53d9c14c5530.mp3","m/e820a217060d.mp3","m/0ad17b69fa7d.mp3","m/084d742a28d4.mp3","m/3460188cc708.mp3","m/cf6727cb4881.mp3","m/75006a6a990e.mp3","m/d91e80f0f25a.mp3","m/45c1b8a3a7a6.mp3","m/eac1da6489a6.mp3","m/f0525f9bb569.mp3","m/dcc31dd793f1.mp3","m/e61893b41268.mp3","m/09fee1580a37.mp3","m/8582032537cf.mp3","m/a9b7c1f17874.mp3","m/70e664923747.mp3","m/428dcc0badf9.mp3","m/5e006cab34ab.mp3","m/ee02d3705631.mp3","m/14c2c84df6a8.mp3","m/42000db0547b.mp3","m/49d00621111c.mp3","m/0cb21ff832ee.mp3","m/08dad4f70faf.mp3","m/154d01ca6787.mp3","m/fc6e588d4605.mp3","m/f2a1fbc365a8.mp3","m/2285e492c545.mp3","m/04c8debdfae6.mp3","m/61ffd5b30edb.mp3","m/f37c5ab34087.mp3","m/69dc9fa4ee9d.mp3","m/e8caed69b8b0.mp3","m/e2e92f803b58.mp3","m/097d89baea88.mp3","m/4f4d2dc6206c.mp3","m/575dc22ba5fb.mp3","m/ce071b228e87.mp3","m/5835971f6e78.mp3","m/d582e5dc3ece.mp3","m/4f058f9c34e1.mp3","m/5d9f5ff821f5.mp3","m/4a114e0334e8.mp3","m/33a625037cb2.mp3","m/9ab149f4feb7.mp3","m/90bfd32899b2.mp3","m/4338dcf8e5fe.mp3","m/d1e41caf0e5b.mp3","m/1cfb3d5aabce.mp3","m/769c3b2cd8d0.mp3","m/77eac9bb2598.mp3","m/bdceb4743f3b.mp3","m/91199d124059.mp3","m/1eec715d02ec.mp3","m/e94e276d64c3.mp3","m/901a53fc67cd.mp3","m/8b05054c24a1.mp3","m/0b7e063268f6.mp3","m/46c39edb5adb.mp3","m/968225edaac3.mp3","m/9f7adf48f1ed.mp3","m/9d9254630b6b.mp3","m/d80fb909d31e.mp3","m/569e88219c57.mp3","m/e780833f8268.mp3","m/658592578fe6.mp3","m/bb45dcd52b5c.mp3","m/a52ab1af2661.mp3","m/fed3e3931ba8.mp3","m/4f66a29b9c5f.mp3","m/a25620b0355c.mp3","m/5797fbc9951c.mp3","m/8427703b5ab9.mp3","m/1dfa2fb8b0f8.mp3","m/c2561265b2af.mp3","m/88edc0dc9f39.mp3","m/1b3eb6a00213.mp3","m/525b8c02a78e.mp3","m/747a8e5957bb.mp3","m/afe34b48d17f.mp3","m/7fa1f5e6288e.mp3","m/acf517267cbe.mp3","m/094b8a511105.mp3","m/0b21ff6ab599.mp3","m/42aa0873ee65.mp3","m/9ade47944b20.mp3","m/a039df7d70bd.mp3","m/f92ea6e93aba.mp3","m/59427e941490.mp3","m/abe755bbfa6d.mp3","m/89820712860c.mp3","m/01540e459eaa.mp3","m/bd5bb9173432.mp3","m/e1cd82da66cc.mp3","m/8cabb769710d.webp","m/6c7c23e170f5.webp","m/0bce5bdd2218.webp","m/6669caa68a7b.webp","m/d0de3246d6d1.webp","m/d0a80f7ba806.png","m/9b18194e8f2b.png","m/d4d64ebc1239.png","m/31b92e5a865f.png","m/ac5a3909d5ba.jpg","m/80495ff9f2e3.jpg","m/83ea0afd5b02.jpg","m/5741c899e669.jpg","m/60011d92eb6f.jpg","m/9132ba8f96e5.jpg","m/52156b65b251.jpg","m/5df4a39e13a4.jpg","m/6605b00d5bd0.jpg","m/48f801de7549.jpg","m/4b26689a515c.jpg","m/9df69a8b6014.jpg","m/bbf26781a00c.jpg","m/93ccf6e7f7dd.jpg","m/09ddef0e72ac.jpg","m/0865c77c694d.jpg","m/8e1633b9cb64.jpg","m/7fc537449320.jpg","m/a061c0f16eef.jpg","m/dcbec7e90185.jpg","m/0d04e134336f.jpg","m/ccf5359bc348.jpg","m/e70e2584dc51.jpg","m/8dc71decfa27.jpg","m/9cdd35fc9ee2.jpg","m/e8c38e587f85.jpg","m/d4ae345eb9e0.jpg","m/cb0487019665.jpg","m/80e6e418f98f.jpg","m/cef7475416fc.jpg","m/d437dcda19d5.jpg","m/2be5d29d6afb.jpg","m/c7b89e53654e.jpg","m/aacbac64b2c0.jpg","m/802934defbe7.jpg","m/3c4a96e1d24c.jpg","m/2b453cddd3e2.jpg","m/4a671e0ebb82.jpg","m/7a084d7d35f7.jpg","m/ac055540f4fe.jpg","m/e4519d4ebf83.jpg","m/a1ef9ca094a9.jpg","m/e15532865c2b.jpg","m/4ecd252f8ad9.jpg","m/febf96c15ab2.jpg","m/c77d077ddfc2.jpg","m/fee2a9d8b968.jpg","m/b517547ec063.jpg","m/93ca91c327d0.jpg","m/73283da5d8ee.jpg"];
const PAGOS = ["p/9ba4ab038a97.webp","p/13c8c78ed371.webp","p/0376d8672c95.webp","p/b8dfc9f5e683.webp","p/43fe29b25caa.webp","p/053703f729f5.webp","p/e1d180719257.webp","p/78e4a8b70ea5.webp","p/4a6dd0c4f27e.webp","p/fdf2cc3abb9b.webp","p/da71cace8769.webp","p/9e3d5f76c4c1.webp","p/2632d3b0b06d.webp","p/ee9dfefffc2a.webp","p/d04631ec21da.webp","p/70d56c14f1d2.webp","p/77ab02edbd24.webp","p/537978ea89b1.webp","p/ef31146a97e5.webp","p/e85ac774d513.webp","p/6da5a0f1dc59.webp","p/d3e91a1de87d.webp","p/0836946d3178.webp","p/a2f966547332.webp","p/770f27981bbe.webp","p/4b7a82571ab0.webp","p/3fbbd9f745db.webp","p/9c2282d315f6.webp","p/cafe9ae3939b.webp","p/c61ff746ced7.webp","p/a3970188d068.webp","p/cad1c35ad4a7.webp","p/f146ee2c0d8d.webp","p/c5aa96c0bbcc.webp","p/462264b56f03.webp"]; // pasta p/: só a Cloudflare entrega para quem tem passe (cookie)

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS.map(a => new Request(a, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(nomes => Promise.all(nomes.filter(n => n.startsWith("helena-") && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

// A página avisa quando terminou de abrir: aí baixa o resto, 4 por vez, sem atrapalhar.
self.addEventListener("message", e => {
  if (!e.data || e.data.acao !== "baixar-midia") return;
  e.waitUntil(caches.open(CACHE).then(async c => {
    const faltam = [];
    for (const u of (e.data.pagos ? MIDIA.concat(PAGOS) : MIDIA)) if (!(await c.match(u))) faltam.push(u);
    while (faltam.length) await Promise.allSettled(faltam.splice(0, 4).map(u => c.add(u)));
  }));
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  // Lista de assinantes: sempre a mais nova; sem internet, o app usa o que já conferiu.
  if (e.request.url.includes("assinantes.json")) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(resp => {
    // O que for baixado pela 1ª vez (imagem ou voz) já fica guardado para a próxima.
    if (resp.ok && /\/[mp]\//.test(new URL(e.request.url).pathname)) { const c = resp.clone(); caches.open(CACHE).then(ca => ca.put(e.request, c)); }
    return resp;
  })));
});
