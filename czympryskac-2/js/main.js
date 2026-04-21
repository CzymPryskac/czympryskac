/* CzymPryskać.pl — main.js v2 */

// ═══════════════════════════════════════════════
// BAZA DANYCH TESTOWYCH — 15 produktów
// ═══════════════════════════════════════════════
const DB = [
  // ── HERBICYDY TOTALNE (glifosat) ──
  { id:1, sponsored:true, kat:'herbicyd', name:'Roundup 360 SL Plus', meta:'Bayer · herbicyd totalny · glifosat 360 g/l',
    reg:'R-57/2001', rating:4.7, rev:312, minP:136.59, pak:'5 l', waznosc:'2028-12-31',
    badges:[{t:'Oryginał',c:'badge-blue'},{t:'Polecany',c:'badge-promo'}],
    zwalcza:'Chwasty roczne i wieloletnie jednoliścienne i dwuliścienne, perz właściwy — 53 gatunki',
    kultury:'Zboża (przed zbiorem), kukurydza, ziemniak, marchew, cebula, burak, ścierniska, ugory, nieużytki',
    shops:[{n:'wpolu.pl',p:136.59,ship:'Kurier 24h'},{n:'planter.pl',p:142.00,ship:'Kurier/paczkomat'},{n:'agropunkt.eu',p:146.85,ship:'Kurier 48h'}] },
  { id:2, sponsored:false, kat:'herbicyd', name:'Agrosar 360 SL', meta:'Ciech Sarzyna · herbicyd totalny · glifosat 360 g/l',
    reg:'R-167/2014', rating:4.5, rev:198, minP:95.00, pak:'5 l', waznosc:'2029-06-30',
    badges:[{t:'Generyik',c:'badge-amber'},{t:'Najtańszy',c:'badge-green'}],
    zwalcza:'Chwasty roczne i wieloletnie jednoliścienne i dwuliścienne, perz właściwy',
    kultury:'Zboża (przed zbiorem), sady, ogrody, ścierniska, ugory, nieużytki',
    shops:[{n:'planter.pl',p:95.00,ship:'Kurier/paczkomat'},{n:'esklep.agroas.pl',p:97.00,ship:'Kurier/odbiór'},{n:'lewmik.pl',p:103.00,ship:'Kurier GLS'}] },
  { id:3, sponsored:false, kat:'herbicyd', name:'Glyfos Pro 450 SL', meta:'Cheminova · herbicyd totalny · glifosat 450 g/l',
    reg:'R-91/2009', rating:4.3, rev:94, minP:141.00, pak:'5 l', waznosc:'2027-09-30',
    badges:[{t:'450 g/l',c:'badge-blue'},{t:'Mocniejszy',c:'badge-amber'}],
    zwalcza:'Chwasty roczne i wieloletnie, perz właściwy — wyższa skuteczność na perz',
    kultury:'Zboża, rzepak, ugory, ścierniska',
    shops:[{n:'agropunkt.eu',p:141.00,ship:'Kurier'},{n:'superplony.pl',p:148.00,ship:'Kurier 48h'}] },
  { id:4, sponsored:false, kat:'herbicyd', name:'Clinic 360 SL', meta:'Nufarm · herbicyd totalny · glifosat 360 g/l',
    reg:'R-73/2003', rating:4.6, rev:143, minP:520.00, pak:'20 l', waznosc:'2029-03-15',
    badges:[{t:'Opak. 20 l',c:'badge-amber'},{t:'Ekonomiczny',c:'badge-green'}],
    zwalcza:'Chwasty roczne i wieloletnie jednoliścienne i dwuliścienne, perz właściwy',
    kultury:'Zboża, rzepak, ugory, sady, ścierniska',
    shops:[{n:'NaviAgro',p:520.00,ship:'Transport paleta'},{n:'PolAgra24',p:539.00,ship:'Transport własny'}] },

  // ── FUNGICYDY (azoksystrobina) ──
  { id:5, sponsored:true, kat:'fungicyd', name:'Amistar 250 SC', meta:'Syngenta Polska · fungicyd · azoksystrobina 250 g/l',
    reg:'R-44/2004', rating:4.8, rev:284, minP:299.00, pak:'5 l', waznosc:'2028-06-30',
    badges:[{t:'Oryginał',c:'badge-blue'},{t:'Polecany',c:'badge-promo'}],
    zwalcza:'Mączniak prawdziwy zbóż, septorioza liści i plew, rdza brunatna, fuzarioza kłosów, szara pleśń, alternarioza, rizoktonioza',
    kultury:'Pszenica, jęczmień, rzepak ozimy, ziemniak, warzywa (cebula, marchew, kapusta, pomidor, fasola, groch)',
    shops:[{n:'wpolu.pl',p:299.00,ship:'Kurier 24h'},{n:'agrosimex.pl',p:312.00,ship:'Kurier/odbiór'},{n:'osadkowski.pl',p:320.00,ship:'Kurier nast. dzień'}] },
  { id:6, sponsored:false, kat:'fungicyd', name:'Tazer 250 SC', meta:'Innvigo Sp. z o.o. · fungicyd · azoksystrobina 250 g/l',
    reg:'R-168/2015', rating:4.5, rev:89, minP:198.00, pak:'5 l', waznosc:'2029-03-15',
    badges:[{t:'Generyik',c:'badge-amber'},{t:'Najtańszy',c:'badge-green'}],
    zwalcza:'Mączniak prawdziwy zbóż i traw, septorioza liści, rdza brunatna, fuzarioza kłosów, szara pleśń, alternarioza, rizoktonioza',
    kultury:'Pszenica, jęczmień, rzepak ozimy, ziemniak, warzywa (cebula, marchew, kapusta)',
    shops:[{n:'superplony.pl',p:198.00,ship:'Kurier 48h'},{n:'planter.pl',p:209.00,ship:'Kurier/paczkomat'}] },
  { id:7, sponsored:false, kat:'fungicyd', name:'Strobe 250 SC', meta:'ADAMA Polska · fungicyd · azoksystrobina 250 g/l',
    reg:'R-112/2018', rating:4.3, rev:12, minP:245.97, pak:'5 l', waznosc:'2027-09-30',
    badges:[{t:'Generyik',c:'badge-amber'}],
    zwalcza:'Mączniak prawdziwy zbóż, septorioza, rdza brunatna, fuzarioza kłosów, szara pleśń, alternarioza',
    kultury:'Pszenica, rzepak ozimy, ziemniak',
    shops:[{n:'superplony.pl',p:245.97,ship:'Kurier 48h'}] },
  { id:8, sponsored:false, kat:'fungicyd', name:'Falcon 460 EC', meta:'Bayer · fungicyd · spiroksamina 250 g/l + tebukonazol 167 g/l + triadimenol 43 g/l',
    reg:'R-102/2001', rating:4.6, rev:201, minP:189.00, pak:'1 l', waznosc:'2028-09-30',
    badges:[{t:'3 substancje',c:'badge-blue'},{t:'Bestseller',c:'badge-green'}],
    zwalcza:'Mączniak prawdziwy zbóż, septorioza liści i plew, rdza brunatna i żółta, brunatna plamistość liści, fuzarioza kłosów',
    kultury:'Pszenica ozima i jara, żyto, pszenżyto, owies, len',
    shops:[{n:'wpolu.pl',p:189.00,ship:'Kurier 24h'},{n:'agropunkt.eu',p:196.00,ship:'Kurier'},{n:'planter.pl',p:201.00,ship:'Kurier/paczkomat'},{n:'lewmik.pl',p:210.00,ship:'Kurier GLS'}] },

  // ── INSEKTYCYDY ──
  { id:9, sponsored:false, kat:'insektycyd', name:'Karate Zeon 050 CS', meta:'Syngenta · insektycyd · lambda-cyhalotryna 50 g/l',
    reg:'R-23/2003', rating:4.7, rev:178, minP:62.00, pak:'1 l', waznosc:'2028-04-20',
    badges:[{t:'Oryginał',c:'badge-blue'}],
    zwalcza:'Mszyce, skrzypionki, ploniarka zbożówka, chowacz brukwiaczek, słodyszek rzepakowy, pryszczarek kapustnik, bielinek rzepnik, gąsienice',
    kultury:'Pszenica, żyto, pszenżyto, rzepak ozimy, kapusta, brokuły, kalafior, cebula, por, ziemniak',
    shops:[{n:'agropunkt.eu',p:62.00,ship:'Kurier'},{n:'wpolu.pl',p:65.00,ship:'Kurier 24h'},{n:'planter.pl',p:68.00,ship:'Paczkomat'}] },
  { id:10, sponsored:false, kat:'insektycyd', name:'Fastac 100 EC', meta:'BASF · insektycyd · alfa-cypermetryna 100 g/l',
    reg:'R-36/2002', rating:4.5, rev:132, minP:49.00, pak:'1 l', waznosc:'2027-12-31',
    badges:[{t:'Generyik',c:'badge-amber'},{t:'Tańszy',c:'badge-green'}],
    zwalcza:'Mszyce, skrzypionki, słodyszek rzepakowy, chowacze, pryszczarek kapustnik, gąsienice błonkoskrzydłych',
    kultury:'Pszenica, rzepak ozimy, kapusta, ziemniak, burak cukrowy',
    shops:[{n:'planter.pl',p:49.00,ship:'Kurier/paczkomat'},{n:'esklep.agroas.pl',p:52.00,ship:'Kurier'}] },
  { id:11, sponsored:false, kat:'insektycyd', name:'Mospilan 20 SP', meta:'Sumitomo Chemical · insektycyd · acetamipryd 200 g/kg',
    reg:'R-49/2003', rating:4.6, rev:95, minP:84.00, pak:'0.5 kg', waznosc:'2028-08-15',
    badges:[{t:'Ukł. systemiczny',c:'badge-blue'}],
    zwalcza:'Mszyce, wciornastki, mączlik szklarniowy, mączlik ostrężynowiec, miodówki, skoczki',
    kultury:'Pszenica, rzepak, jabłoń, grusza, śliwa, truskawka, kapusta, ziemniak, ogórek, pomidor',
    shops:[{n:'superplony.pl',p:84.00,ship:'Kurier'},{n:'agrosimex.pl',p:89.00,ship:'Kurier/odbiór'},{n:'wpolu.pl',p:92.00,ship:'Kurier 24h'}] },

  // ── HERBICYDY ZBOŻOWE ──
  { id:12, sponsored:false, kat:'herbicyd', name:'Chwastox Trio 540 SL', meta:'Ciech Sarzyna · herbicyd selektywny · MCPA 300 g/l + dichlorprop-P 120 g/l + mekoprop-P 120 g/l',
    reg:'R-122/2004', rating:4.4, rev:267, minP:68.00, pak:'5 l', waznosc:'2029-11-30',
    badges:[{t:'3 substancje',c:'badge-blue'},{t:'Popularny',c:'badge-green'}],
    zwalcza:'Chwasty dwuliścienne: rumianek, chaber bławatek, przytulia czepna, ostrożeń polny, tobołki polne, tasznik pospolity, jasnota purpurowa',
    kultury:'Pszenica ozima i jara, żyto, pszenżyto, owies, łąki i pastwiska',
    shops:[{n:'planter.pl',p:68.00,ship:'Kurier/paczkomat'},{n:'lewmik.pl',p:71.00,ship:'Kurier GLS'},{n:'agropunkt.eu',p:74.00,ship:'Kurier'}] },
  { id:13, sponsored:false, kat:'herbicyd', name:'Atlantis OD', meta:'Bayer · herbicyd selektywny · mesosulfuron 30 g/l + jodosulfuron 10 g/l',
    reg:'R-114/2008', rating:4.5, rev:143, minP:312.00, pak:'1 l', waznosc:'2028-03-31',
    badges:[{t:'Oryginał',c:'badge-blue'}],
    zwalcza:'Miotła zbożowa, wyczyńce, owies głuchy, chwasty dwuliścienne — szerokie spektrum',
    kultury:'Pszenica ozima i jara',
    shops:[{n:'wpolu.pl',p:312.00,ship:'Kurier 24h'},{n:'osadkowski.pl',p:324.00,ship:'Kurier nast. dzień'}] },

  // ── REGULATORY WZROSTU ──
  { id:14, sponsored:false, kat:'regulator', name:'Antywylegacz Płynny 675 SL', meta:'Ciech Sarzyna · regulator wzrostu · chlorek chlormekwatu 675 g/l',
    reg:'R-55/2003', rating:4.3, rev:88, minP:38.00, pak:'5 l', waznosc:'2029-09-15',
    badges:[{t:'Generyik',c:'badge-amber'},{t:'Najtańszy',c:'badge-green'}],
    zwalcza:'Wyleganie zbóż — skraca i usztywnia słomę, zwiększa odporność mechaniczną',
    kultury:'Pszenica ozima i jara, żyto, pszenżyto, owies, rzepak',
    shops:[{n:'planter.pl',p:38.00,ship:'Kurier/paczkomat'},{n:'superplony.pl',p:41.00,ship:'Kurier 48h'}] },

  // ── BIOSTYMULATORY ──
  { id:15, sponsored:false, kat:'biostymulator', name:'Asahi SL', meta:'Arysta LifeScience · biostymulator · nitrofenolan sodu + ortofenolan sodu + paranitrofenolan sodu',
    reg:'R-30/2005', rating:4.2, rev:56, minP:92.00, pak:'1 l', waznosc:'2027-06-30',
    badges:[{t:'Biostymulator',c:'badge-green'}],
    zwalcza:'Stres suszy, mrozów, gradów — aktywuje naturalne mechanizmy obronne rośliny',
    kultury:'Pszenica, żyto, pszenżyto, rzepak, kukurydza, ziemniak, burak cukrowy, warzywa, sadownictwo',
    shops:[{n:'agropunkt.eu',p:92.00,ship:'Kurier'},{n:'planter.pl',p:98.00,ship:'Kurier/paczkomat'}] },
];

// ═══════════════════════════════════════════════
// LOGIKA
// ═══════════════════════════════════════════════
const APP = {
  openShop: null,
  selected: new Set(),

  getProducts(q) {
    if (!q) return DB;
    const ql = q.toLowerCase();
    return DB.filter(p =>
      p.name.toLowerCase().includes(ql) ||
      p.meta.toLowerCase().includes(ql) ||
      p.kat.toLowerCase().includes(ql) ||
      p.zwalcza.toLowerCase().includes(ql) ||
      p.kultury.toLowerCase().includes(ql) ||
      p.reg.toLowerCase().includes(ql)
    );
  },

  fmt(n) { return n.toLocaleString('pl-PL', {minimumFractionDigits:2, maximumFractionDigits:2}); },
  stars(r) { return '★'.repeat(Math.round(r)) + '☆'.repeat(5-Math.round(r)); },

  renderQuick(q, containerId) {
    const c = document.getElementById(containerId);
    if (!c) return;
    const prods = this.getProducts(q).slice(0, 3);
    const minP = Math.min(...prods.map(p => p.minP));
    document.getElementById('qc-query').textContent = q;
    document.getElementById('qc-count').textContent = `${this.getProducts(q).length} produktów`;
    c.innerHTML = prods.map(p => `
      <div class="quick-card ${p.sponsored?'recommended':''}" onclick="location.href='wyniki.html?q=${encodeURIComponent(p.name)}'">
        ${p.sponsored?'<div class="rec-label">★ Polecany</div><span class="ad-label-sm">reklama</span>':''}
        <div class="quick-name">${p.name}</div>
        <div class="quick-sc">${p.meta.split('·')[0].trim()}</div>
        <div class="quick-price">${APP.fmt(p.minP)} zł</div>
        <div class="quick-pak">opak. ${p.pak} · ${p.shops.length} sklep${p.shops.length>1?'y/ów':''}</div>
        <div class="quick-shops">${p.reg}</div>
        <div style="margin-top:6px">${p.badges.map(b=>`<span class="badge ${b.c}" style="margin-right:3px">${b.t}</span>`).join('')}${p.minP===minP&&!p.sponsored?'<span class="badge badge-green">Najtańszy</span>':''}</div>
      </div>`).join('');
  },

  renderCards(q, containerId) {
    const c = document.getElementById(containerId);
    if (!c) return;
    const prods = this.getProducts(q);
    const minP = Math.min(...prods.map(p => p.minP));
    const rcnt = document.getElementById('results-count');
    if (rcnt) rcnt.textContent = prods.length;
    c.innerHTML = prods.map(p => this.cardHTML(p, minP)).join('');
  },

  cardHTML(p, minP) {
    const shopDrop = this.openShop === p.id ? `
      <div class="shops-dropdown">
        ${p.shops.map(s => {
          const d = s.p - p.minP;
          return `<div class="shop-row">
            <div><div class="shop-name">${s.n}</div><div class="shop-ship">${s.ship}</div></div>
            <div style="display:flex;align-items:center;gap:8px">
              ${d===0?'<span class="shop-diff diff-best">najtaniej</span>':`<span class="shop-diff diff-more">+${APP.fmt(d)} zł</span>`}
              <span class="shop-price">${APP.fmt(s.p)} zł</span>
              <button class="btn-shop" onclick="APP.logClick('${s.n}',${p.id})">Przejdź</button>
            </div>
          </div>`;
        }).join('')}
      </div>` : '';

    return `<div class="product-card ${p.sponsored?'sponsored':''}" id="card-${p.id}">
      <div class="product-icon">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <circle cx="14" cy="14" r="10" fill="#f0f9e8" stroke="#3b7325" stroke-width="1.3"/>
          <path d="M14 8c0 0-5 4-5 8a5 5 0 0010 0c0-4-5-8-5-8z" fill="#b8dfa0" stroke="#3b7325" stroke-width="1"/>
          <path d="M14 14V10" stroke="#3b7325" stroke-width="1.2" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="product-info">
        <span class="product-name">${p.name}</span>
        <div class="product-meta">${p.meta}</div>
        <div class="product-badges">
          ${p.badges.map(b=>`<span class="badge ${b.c}">${b.t}</span>`).join('')}
          ${p.minP===minP?'<span class="badge badge-green">Najtańsze opakowanie</span>':''}
          ${p.sponsored?'<span class="badge badge-ad">Reklama</span>':''}
        </div>
        <div class="product-rating"><span class="stars">${APP.stars(p.rating)}</span> <strong>${p.rating}</strong> <span>(${p.rev} opinii)</span></div>
        <div class="product-reg">Nr rej. MRiRW: ${p.reg} · opak. ${p.pak} · ważne do: ${p.waznosc}</div>
        <div class="product-detail"><strong>Co zwalcza:</strong> ${p.zwalcza}</div>
        <div class="product-detail mt-4"><strong>Kultury:</strong> ${p.kultury}</div>
        ${shopDrop}
        <label class="compare-check">
          <input type="checkbox" ${APP.selected.has(p.id)?'checked':''}
            onchange="APP.toggleSel(${p.id},this.checked)">
          Dodaj do porównania etykiet
        </label>
      </div>
      <div class="product-price-col">
        ${p.sponsored?'<span class="badge badge-ad">Reklama</span>':''}
        <div>
          <div class="price-from">od</div>
          <div class="price-main">${APP.fmt(p.minP)} zł</div>
          <div class="price-pak">/ ${p.pak}</div>
        </div>
        <div class="price-shops">w <span onclick="APP.toggleShops(${p.id})">${p.shops.length} sklep${p.shops.length>1?'ach':'ie'} ${APP.openShop===p.id?'▲':'▾'}</span></div>
        <button class="btn-primary" onclick="APP.toggleShops(${p.id})">Porównaj ceny</button>
        <button class="btn-secondary">Obserwuj cenę</button>
      </div>
    </div>`;
  },

  toggleShops(id) {
    this.openShop = this.openShop===id ? null : id;
    const q = new URLSearchParams(location.search).get('q') || '';
    this.renderCards(q, 'product-cards');
  },

  toggleSel(id, v) {
    if (v) this.selected.add(id); else this.selected.delete(id);
    this.renderCompBar();
    const q = new URLSearchParams(location.search).get('q') || '';
    this.renderCards(q, 'product-cards');
  },

  renderCompBar() {
    const bar = document.getElementById('compare-bar');
    if (!bar) return;
    if (this.selected.size === 0) { bar.classList.remove('visible'); return; }
    bar.classList.add('visible');
    document.getElementById('compare-pills').innerHTML = [...this.selected].map(id => {
      const p = DB.find(x=>x.id===id);
      return `<div class="compare-pill">${p?.name||id}<button onclick="APP.toggleSel(${id},false)">×</button></div>`;
    }).join('');
  },

  logClick(shop, productId) {
    // Tu będzie logowanie kliknięć do bazy analitycznej
    console.log('[CLICK]', shop, productId, new Date().toISOString());
    alert(`Przechodzisz do: ${shop}\n(wersja produkcyjna: logowanie + redirect)`);
  },

  goCompare() {
    if (this.selected.size < 2) { alert('Zaznacz co najmniej 2 produkty do porównania'); return; }
    location.href = 'etykiety.html?ids=' + [...this.selected].join(',');
  }
};
