/* akses.js - penjaga hak akses guru (dipasang di halaman mapel dan game).
   - guru_mapel : hanya boleh membuka mapel yang dipegang (mapel_diampu)
   - guru_baru  : belum ditentukan admin, tidak boleh membuka apa pun
   - admin, guru_kelas, siswa : tidak dibatasi oleh berkas ini (guru kelas dan siswa sudah terkunci di kelasnya) */
(function () {
  var URL_SB = 'https://dyxmilgvaymkbzgjtvln.supabase.co';
  var KEY_SB = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR5eG1pbGd2YXlta2J6Z2p0dmxuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk4NDI0NTAsImV4cCI6MjEwNTQxODQ1MH0.FbzeXaVS2WIhbd1U3RMoqvYxieD-_x-o7PYmS4zmrcE';
  var NAMA = { matematika: 'Matematika', bahasa_indonesia: 'Bahasa Indonesia', ipas: 'IPAS', pendidikan_pancasila: 'Pendidikan Pancasila', pai: 'PABP (PAI)', bahasa_inggris: 'Bahasa Inggris' };
  var TETAP = { 'petualangan.html': 'matematika', 'petualangan-bindo.html': 'bahasa_indonesia', 'perang.html': 'matematika', 'race-berhitung.html': 'matematika' };
  var halaman = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var param = new URLSearchParams(location.search).get('mapel');
  var coba = 0;

  function tutup(pesan) {
    var o = document.createElement('div');
    o.id = 'akses-tutup';
    o.setAttribute('style', 'position:fixed;inset:0;z-index:2147483647;background:#061a30;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;font-family:Trebuchet MS,Segoe UI,Arial,sans-serif');
    o.innerHTML = '<div style="font-size:3rem">🔒</div><div style="font-size:1.15rem;font-weight:800;max-width:420px;line-height:1.4">' + pesan + '</div><div style="opacity:.8;font-size:.9rem">Mengembalikan ke beranda...</div>';
    document.body.appendChild(o);
    setTimeout(function () { location.replace('beranda.html'); }, 2200);
  }
  function kodeDari(el) {
    var t = (el.getAttribute('onclick') || '') + ' ' + (el.getAttribute('href') || '');
    var m = /mapel=([a-z_]+)/.exec(t); if (m) return m[1];
    if (/PABP/.test(t)) return 'pai'; if (/Bahasa Inggris/.test(t)) return 'bahasa_inggris';
    return null;
  }
  function kunciKartu(boleh) {
    var els = document.querySelectorAll('[onclick],a[href]');
    for (var i = 0; i < els.length; i++) {
      var k = kodeDari(els[i]);
      if (k && boleh.indexOf(k) < 0) { var e = els[i]; e.style.pointerEvents = 'none'; e.style.opacity = '.35'; e.style.filter = 'grayscale(1)'; e.setAttribute('aria-disabled', 'true'); e.title = 'Bukan mapel yang kamu pegang'; }
    }
  }
  function periksa(p) {
    if (!p || p.role === 'admin') return;
    if (p.jenis === 'guru_baru') { if (halaman !== 'beranda.html' && halaman !== 'index.html') tutup('Akun gurumu belum ditentukan jenisnya oleh admin. Mohon tunggu admin menetapkan sebagai guru kelas atau guru mapel.'); return; }
    if (p.jenis !== 'guru_mapel') return;
    var boleh = p.mapel_diampu || [];
    if (halaman === 'beranda.html' || halaman === 'pilih-mapel.html') { kunciKartu(boleh); return; }
    var mapel = param || TETAP[halaman];
    if (mapel) { if (boleh.indexOf(mapel) < 0) tutup('Kamu hanya dapat membuka mapel yang kamu pegang. Mapel ' + (NAMA[mapel] || mapel) + ' tidak termasuk.'); return; }
    if (halaman === 'tka-hero.html' && boleh.indexOf('matematika') < 0 && boleh.indexOf('bahasa_indonesia') < 0) tutup('TKA Hero memuat Matematika dan Bahasa Indonesia, sedangkan kamu memegang mapel lain.');
  }
  function mulai() {
    if (!window.supabase || !window.supabase.createClient) { if (++coba < 120) setTimeout(mulai, 150); return; }
    var c = window.supabase.createClient(URL_SB, KEY_SB);
    c.auth.getSession().then(function (r) {
      var s = r && r.data && r.data.session; if (!s) return null;
      return c.from('profil').select('role,jenis,mapel_diampu,status').eq('id', s.user.id).single();
    }).then(function (r) { if (r && r.data) periksa(r.data); }).catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mulai); else mulai();
})();
