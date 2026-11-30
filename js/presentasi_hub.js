/* Presentasi Kelas: menu fitur di dalam Presentasi Kelas.
   MUAT FILE INI PALING AKHIR (setelah semua skrip lain, termasuk flip.js).
   Layar Presentasi Kelas yang lama TIDAK diubah: ia hanya dipindah namanya menjadi
   'presentasi_kelas' saat file ini jalan, lalu dibuka dari menu ini. */
(function () {
  'use strict';
  PP.screens = PP.screens || {};
  const PDF = 'kartu-detektif-pythagoras.pdf';   // file ada di folder utama repo (sebelumnya salah mengarah ke media/ sehingga 404)
  const PROYEK = ['lkpd'];   // nama asli layar LKPD Proyek (kartu menu + TITLES di app.js)

  const lama = PP.screens.presentasi;
  if (lama && !lama.__hub && !PP.screens.presentasi_kelas) PP.screens.presentasi_kelas = lama;

  const CSS = `
  .ph-wrap{width:100%;max-width:1040px;margin:0 auto;padding:0 12px 100px;box-sizing:border-box}
  .ph-card{position:relative;background:linear-gradient(#fffaf0,#fff3d6);border:4px solid #3b2314;border-radius:24px;box-shadow:inset 0 0 0 3px #fff,0 7px 0 #3b2314;padding:clamp(16px,3vw,28px)}
  .ph-head{display:flex;align-items:center;gap:14px;margin-bottom:18px}
  .ph-head .ph-mic{flex:0 0 auto;width:clamp(48px,6vw,64px);height:clamp(48px,6vw,64px);display:grid;place-items:center;font-size:clamp(26px,3.4vw,36px);border-radius:18px;background:#ffe38a;border:3px solid #3b2314;box-shadow:0 3px 0 #3b2314}
  .ph-head h2{margin:0;font:800 clamp(22px,3.2vw,32px) Nunito,sans-serif;color:#3b2314;line-height:1.1}
  .ph-head p{margin:3px 0 0;font:700 clamp(13px,1.6vw,16px) Nunito,sans-serif;color:#7a5a3a}
  .ph-grid{display:grid;gap:clamp(12px,2vw,20px);grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))}
  .ph-tile{position:relative;overflow:hidden;display:flex;align-items:center;gap:clamp(12px,2vw,20px);text-align:left;cursor:pointer;color:#fff;font-family:Nunito,sans-serif;min-height:clamp(120px,16vw,150px);padding:clamp(14px,2vw,22px);background:var(--tc);border:3px solid rgba(59,35,20,.7);border-radius:20px;box-shadow:0 6px 0 #3b2314;transition:transform .16s,box-shadow .16s;animation:phPop .45s both;animation-delay:calc(var(--i,0)*.08s)}
  .ph-tile::before{content:"";position:absolute;inset:0;background:linear-gradient(160deg,rgba(255,255,255,.28),rgba(255,255,255,0) 45%,rgba(0,0,0,.16));pointer-events:none}
  .ph-tile::after{content:"";position:absolute;right:-36px;bottom:-48px;width:150px;height:150px;border-radius:50%;background:rgba(255,255,255,.15);pointer-events:none}
  .ph-tile:hover{transform:translateY(-4px);box-shadow:0 10px 0 #3b2314}
  .ph-tile:active{transform:translateY(3px);box-shadow:0 2px 0 #3b2314}
  .ph-tile>*{position:relative;z-index:1}
  .ph-ic{flex:0 0 auto;width:clamp(64px,8.5vw,88px);height:clamp(64px,8.5vw,88px);display:grid;place-items:center;font-size:clamp(34px,4.8vw,50px);line-height:1;border-radius:22px;background:rgba(255,255,255,.24);border:3px solid rgba(255,255,255,.65);box-shadow:inset 0 -5px 0 rgba(0,0,0,.14),0 3px 0 rgba(0,0,0,.2)}
  .ph-tile:hover .ph-ic{animation:phWig .5s}
  .ph-tx{display:flex;flex-direction:column;gap:5px;min-width:0}
  .ph-tx b{font-size:clamp(18px,2.3vw,25px);line-height:1.15;text-shadow:0 1px 0 rgba(0,0,0,.25)}
  .ph-tx span{font-size:clamp(13px,1.5vw,16px);line-height:1.4;opacity:.96}
  .ph-ar{margin-left:auto;flex:0 0 auto;width:36px;height:36px;display:grid;place-items:center;border-radius:50%;background:rgba(255,255,255,.28);font-size:18px}
  .ph-badge{position:absolute;top:10px;right:12px;z-index:2;background:#e5484d;color:#fff;border-radius:9px;padding:3px 11px;font:800 11px Nunito,sans-serif;box-shadow:0 2px 0 rgba(0,0,0,.3)}
  .ph-dl{display:flex;align-items:center;gap:14px;margin-top:clamp(14px,2vw,22px);padding:clamp(12px,1.8vw,18px) clamp(14px,2vw,22px);border:3px dashed #3b2314;border-radius:16px;background:#fff0c4;color:#3b2314;text-decoration:none;font:800 clamp(14px,1.7vw,17px) Nunito,sans-serif;transition:transform .15s,background .15s}
  .ph-dl:hover{transform:translateY(-2px);background:#ffe9a6}
  .ph-dl .ph-dic{font-size:clamp(28px,3.6vw,38px)}
  .ph-dl small{display:block;font-weight:600;color:#5b4630;font-size:clamp(12px,1.4vw,14px);margin-top:2px}
  .ph-by{text-align:center;color:#fff;font-size:11px;margin-top:14px;text-shadow:0 1px 2px #0008}
  @keyframes phPop{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:none}}
  @keyframes phWig{25%{transform:rotate(-10deg) scale(1.08)}75%{transform:rotate(10deg) scale(1.08)}}
  @media (max-width:520px){.ph-ar{display:none}}
  @media (prefers-reduced-motion:reduce){.ph-tile{animation:none!important}}`;

  function ubin(go, ikon, judul, ket, warna, pita, i) {
    return `<button class="ph-tile" data-go="${go}" style="--tc:${warna};--i:${i || 0}">
      ${pita ? `<span class="ph-badge">${pita}</span>` : ''}
      <span class="ph-ic" aria-hidden="true">${ikon}</span>
      <span class="ph-tx"><b>${judul}</b><span>${ket}</span></span>
      <span class="ph-ar" aria-hidden="true">➜</span>
    </button>`;
  }

  const hub = function () {
    const proyek = PROYEK.find(k => PP.screens[k]);
    const adaLama = !!PP.screens.presentasi_kelas;
    return {
      title: 'Presentasi Kelas',
      html: `<style>${CSS}</style>
      <div class="ph-wrap">
        <div class="ph-card">
          <div class="ph-head"><span class="ph-mic" aria-hidden="true">🎤</span><div><h2>Presentasi Kelas</h2><p>Pilih fitur yang ingin dibuka.</p></div></div>
          <div class="ph-grid">
            ${adaLama ? ubin('presentasi_kelas', '🖼️', 'Presentasi Kelas', 'Tambah foto, video, atau slide, lalu tayangkan bersama di kelas.', 'linear-gradient(135deg,#c98b4d,#8f5a28)', '', 0) : ''}
            ${ubin('lkpd_detektif', '🔍', 'LKPD Detektif', 'Kerja kelompok dengan kartu fisik, nilai langsung, dan presentasi otomatis.', 'linear-gradient(135deg,#9b6be0,#6d3fc0)', 'BARU', 1)}
            ${proyek ? ubin(proyek, '📁', 'LKPD Proyek', 'Lembar kerja proyek kelompok: tes diagnostik, naskah, dan presentasi.', 'linear-gradient(135deg,#43b040,#1fa588)', '', 2) : ''}
          </div>
          <a class="ph-dl" href="${PDF}" download="Kartu-Detektif-Pythagoras.pdf">
            <span class="ph-dic">📥</span><span>Media Kartu Detektif (PDF)<small>Unduh dan cetak kartu fisik untuk LKPD Detektif</small></span></a>
        </div>
        <p class="ph-by">Made by Didit Fakhrullah</p>
      </div>`,
      mount() { /* klik tombol ditangani pendengar [data-go] global di app.js */ }
    };
  };
  hub.__hub = true;
  PP.screens.presentasi = hub;

  PP.screens.lkpd_detektif = function () {
    return {
      title: 'LKPD Detektif',
      html: `<div style="position:relative;width:100%;height:calc(100vh - 150px);height:calc(100dvh - 150px);min-height:520px">
        <button id="ldBack" style="position:absolute;top:6px;right:10px;z-index:2;border-radius:10px;padding:5px 12px;background:#f5a83a;color:#3b2314;border:3px solid #3b2314;font:800 13px Nunito,sans-serif;cursor:pointer">◀ Menu Presentasi</button>
        <iframe src="lkpd-detektif.html" title="LKPD Detektif" allow="fullscreen" allowtransparency="true" style="width:100%;height:100%;border:0;border-radius:14px;background:transparent"></iframe>
      </div>`,
      mount(root) {
        const ht = document.getElementById('hudTitle'); if (ht) ht.textContent = 'LKPD Detektif';   // TITLES di app.js tidak mengenal layar baru
        root.querySelector('#ldBack').onclick = () => PP.go('presentasi');
      }
    };
  };
})();
