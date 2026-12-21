/* KLIEN TURNAMEN - satu pustaka kecil yang dipakai game untuk ikut turnamen tanpa akun.
   Cara pakai di game:  <script src="turnamen-klien.js"></script>  lalu  Turnamen.aktif()  untuk mengetahui apakah game
   dibuka dari turnamen (alamat berisi ?t=KODE). Semua pemanggilan memakai fungsi RPC Supabase (lihat SQL_turnamen.sql). */
(function () {
  var KUNCI = 'turnamen_sesi_v1';
  function semua() { try { return JSON.parse(localStorage.getItem(KUNCI) || '{}'); } catch (e) { return {}; } }
  function kodeUrl() { try { var k = new URLSearchParams(location.search).get('t'); return k ? String(k).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8) : null; } catch (e) { return null; } }
  function bungkus(p) { return Promise.resolve(p).then(function (r) { if (r && r.error) return { ok: false, pesan: r.error.message || 'Gagal terhubung ke server.' }; return (r && r.data !== undefined) ? r.data : r; }, function () { return { ok: false, pesan: 'Koneksi bermasalah. Coba lagi.' }; }); }
  var T = {
    percobaan: null,
    kode: kodeUrl,
    aktif: function () { return !!kodeUrl(); },
    sesi: function (k) { return semua()[k || kodeUrl()] || null; },
    simpanSesi: function (k, s) { var a = semua(); a[k] = s; try { localStorage.setItem(KUNCI, JSON.stringify(a)); } catch (e) {} },
    hapusSesi: function (k) { var a = semua(); delete a[k]; try { localStorage.setItem(KUNCI, JSON.stringify(a)); } catch (e) {} },
    rpc: function (sb, fn, args) { return bungkus(sb.rpc(fn, args)); },
    status: function (sb) { var s = T.sesi(); if (!s) return Promise.resolve({ ok: false, pesan: 'Belum terdaftar.' }); return T.rpc(sb, 'status_peserta', { p_peserta: s.id_peserta, p_token: s.token }); },
    mulaiPercobaan: function (sb) { var s = T.sesi(); return T.rpc(sb, 'mulai_percobaan', { p_peserta: s.id_peserta, p_token: s.token }).then(function (r) { if (r && r.ok) T.percobaan = r; return r; }); },
    // mengembalikan {data, error} seperti sb.from('soal').select(...)
    soal: function (sb) { var s = T.sesi(); return Promise.resolve(sb.rpc('soal_turnamen', { p_peserta: s.id_peserta, p_token: s.token })).then(function (r) { return r; }, function () { return { data: [], error: { message: 'Koneksi bermasalah' } }; }); },
    kirimSkor: function (sb, h) {
      var s = T.sesi(); if (!s || !T.percobaan) return Promise.resolve({ ok: false, pesan: 'Tidak ada percobaan aktif.' });
      return T.rpc(sb, 'kirim_skor', { p_percobaan: T.percobaan.id_percobaan, p_peserta: s.id_peserta, p_token: s.token, p_skor: Math.max(0, Math.round(h.skor || 0)), p_benar: Math.max(0, Math.round(h.benar || 0)), p_salah: Math.max(0, Math.round(h.salah || 0)), p_waktu: Math.max(0, Math.round(h.waktu || 0)), p_detail: h.detail || null });
    },
    lobi: function () { window.location.href = 'turnamen.html?kode=' + encodeURIComponent(kodeUrl() || ''); }
  };
  window.Turnamen = T;
})();
