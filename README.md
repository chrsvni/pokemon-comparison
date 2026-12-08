# Pokemon Comparison — Battle Arena

Aplikasi web untuk membandingkan dua Pokemon berdasarkan base stat dari [PokeAPI](https://pokeapi.co/). Pilih dua Pokemon lewat dropdown autocomplete, tekan tombol COMPARE, lalu setiap stat dibandingkan satu per satu dengan jeda 1 detik. Pemenang ditentukan dari jumlah stat yang dimenangkan, dan hasilnya disimpan ke history.

**Demo:** https://pokemon-comparison-eta.vercel.app/

## Fitur

1. **Daftar semua Pokemon dengan cache.** Daftar diambil dari `https://pokeapi.co/api/v2/pokemon/?limit=1302&offset=0` hanya jika belum ada di local storage. Setelah panggilan pertama, daftar disimpan ke local storage.
2. **Autocomplete dropdown.** Cari nama Pokemon dengan mengetik di dalam dropdown. Pokemon yang sudah dipilih di sisi lawan tidak muncul lagi.
3. **Stats tampil saat opsi dipilih.** Begitu sebuah opsi diklik, stat Pokemon tersebut langsung ditampilkan.
4. **Data dari properti `stats`.** Detail Pokemon diambil dari `https://pokeapi.co/api/v2/pokemon/{pokemon_name}`. Enam stat yang dipakai: hp, attack, defense, special-attack, special-defense, speed.
5. **Tombol COMPARE.**
   - Setiap stat yang nilainya lebih besar mendapat 1 poin.
   - Pemenang ditentukan dari poin terbanyak. Poin sama berarti draw.
   - Ada jeda 1 detik untuk setiap stat yang dibandingkan.
   - Nama kedua Pokemon dan hasilnya (Win, Lose, atau Draw) disimpan ke history.
6. **RESET BATTLE.** Mengosongkan kedua dropdown beserta hasil perbandingan.
7. **RESET HISTORY.** Menghapus seluruh history perbandingan, termasuk yang tersimpan di local storage.

## Teknologi

| Kebutuhan               | Teknologi                        |
| ----------------------- | -------------------------------- |
| Framework dan bahasa    | React 19, TypeScript             |
| Build tool              | Vite                             |
| State aplikasi          | Redux Toolkit, React Redux       |
| Data dari API dan cache | TanStack React Query             |
| UI dan tema             | Material UI (MUI) dengan Emotion |
| Kualitas kode           | ESLint, Prettier                 |
| Deploy                  | Vercel                           |

## Menjalankan di lokal

Kebutuhan: Node.js (versi LTS terbaru) dan npm.

```bash
git clone https://github.com/chrsvni/pokemon-comparison.git
cd pokemon-comparison
npm install
npm run dev
```

Buka alamat yang tampil di terminal (biasanya `http://localhost:5173`).

## Cara kerja singkat

- **Redux** menyimpan state interaksi pengguna: Pokemon yang dipilih, status perbandingan, skor, dan history.
- **React Query** mengurus data dari server: daftar Pokemon dan detail tiap Pokemon, lengkap dengan cache, loading, dan error.
- **Local storage** menyimpan daftar Pokemon (`pokemon_list`) dan history (`pokemon_comparison_history`). Data dari local storage divalidasi dulu, jadi data yang rusak tidak membuat aplikasi error.
- **Logika perbandingan** ditulis sebagai fungsi murni di `utils.ts`, sedangkan penjadwalan jeda 1 detik ada di hook `useCompareRunner`.
- **Komponen tampilan** hanya menerima data lewat props dan mengirim aksi lewat callback, tanpa memanggil Redux, React Query, atau API secara langsung.

## Sumber data

Data Pokemon berasal dari [PokeAPI](https://pokeapi.co/).
