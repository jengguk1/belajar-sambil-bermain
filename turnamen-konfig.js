/* KONFIGURASI TURNAMEN - dipakai bersama oleh turnamen.html, turnamen-admin.html, dan semua game.
   Untuk menambahkan game baru ke turnamen: ubah "siap" menjadi true setelah game selesai dipasangi mode turnamen
   (lihat PERINTAH_TURNAMEN_UNTUK_OBROLAN_LAIN.txt). */
window.TURNAMEN_KONFIG = {
  game: [
    { kunci: 'super-pak-aji',  nama: 'Super Pak Aji',   url: 'super-pak-aji.html',  ikon: 'ikon-game/super-pak-aji.webp',  skorMaks: 30000, stageMaks: 5, siap: true },
    { kunci: 'contra-pak-aji', nama: 'Contra Pak Aji',  url: 'contra-pak-aji.html', ikon: 'ikon-game/contra-pak-aji.webp', skorMaks: 60000, stageMaks: 5, siap: true },
    { kunci: 'kuis',           nama: 'Kuis',            url: 'kuis.html',           ikon: 'ikon-game/kuis.webp',           skorMaks: 30000, stageMaks: 1, siap: false },
    { kunci: 'jutawan',        nama: 'Siapa Ingin Jadi Jutawan', url: 'jutawan.html', ikon: 'ikon-game/jutawan.webp',     skorMaks: 30000, stageMaks: 1, siap: false },
    { kunci: 'race-car',       nama: 'Race Car',        url: 'race.html',           ikon: 'ikon-game/race-car.webp',       skorMaks: 30000, stageMaks: 1, siap: false },
    { kunci: 'race-berhitung', nama: 'Race Berhitung',  url: 'race-berhitung.html', ikon: 'ikon-game/race-berhitung.webp', skorMaks: 30000, stageMaks: 1, siap: false },
    { kunci: 'perang-angka',   nama: 'Perang Angka',    url: 'perang.html',         ikon: 'ikon-game/perang-angka.webp',   skorMaks: 30000, stageMaks: 1, siap: false },
    { kunci: 'pak-aji-lari',   nama: 'Pak Aji Lari',    url: 'pak-aji-lari.html',   ikon: 'ikon-game/pak-aji-lari.webp',   skorMaks: 30000, stageMaks: 1, siap: false },
    { kunci: 'pak-aji-adventure', nama: 'Pak Aji Adventure', url: 'pak-aji-adventure.html', ikon: 'ikon-game/pak-aji-adventure.webp', skorMaks: 30000, stageMaks: 1, siap: false }
  ],
  mapel: [
    { kunci: 'matematika', nama: 'Matematika' }, { kunci: 'bahasa_indonesia', nama: 'Bahasa Indonesia' }, { kunci: 'ipas', nama: 'IPAS' },
    { kunci: 'pendidikan_pancasila', nama: 'Pendidikan Pancasila' }, { kunci: 'pai', nama: 'Pendidikan Agama Islam' }, { kunci: 'bahasa_inggris', nama: 'Bahasa Inggris' }
  ],
  kelas: [
    { nilai: 1, nama: 'Kelas 1' }, { nilai: 2, nama: 'Kelas 2' }, { nilai: 3, nama: 'Kelas 3' }, { nilai: 4, nama: 'Kelas 4' }, { nilai: 5, nama: 'Kelas 5' }, { nilai: 6, nama: 'Kelas 6' },
    { nilai: 7, nama: 'Kelas 1 SMP' }, { nilai: 8, nama: 'Kelas 2 SMP' }, { nilai: 9, nama: 'Kelas 3 SMP' }
  ],
  // kelas SMP memakai soal tingkat 6 bila tabel soal belum punya tingkat 7-9
  cariGame: function (k) { for (var i = 0; i < this.game.length; i++) if (this.game[i].kunci === k) return this.game[i]; return null; },
  namaMapel: function (k) { for (var i = 0; i < this.mapel.length; i++) if (this.mapel[i].kunci === k) return this.mapel[i].nama; return k; },
  namaKelas: function (n) { for (var i = 0; i < this.kelas.length; i++) if (this.kelas[i].nilai === +n) return this.kelas[i].nama; return 'Kelas ' + n; },
  ringkasKelas: function (arr) {
    var a = (arr || []).slice().sort(function (x, y) { return x - y; }), out = [], i = 0, self = this;
    while (i < a.length) { var j = i; while (j + 1 < a.length && a[j + 1] === a[j] + 1 && a[j + 1] <= 6 === a[i] <= 6) j++; out.push(j > i ? (a[i] <= 6 && a[j] <= 6 ? 'Kelas ' + a[i] + '-' + a[j] : self.namaKelas(a[i]) + ' s.d. ' + self.namaKelas(a[j])) : self.namaKelas(a[i])); i = j + 1; }
    return out.join(', ');
  }
};
