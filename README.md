# jamair.github.io

Situs statis JAMAIR — Pengalaman Memasak (Godot 4.7) + Kebijakan Privasi &
Syarat Ketentuan aplikasi pkebun. Tanpa build step: HTML + CSS + JS vanilla.

## Struktur

```
index.html                  Beranda: hero, Pengalaman Memasak, pkebun
privacy-policy.html         Kebijakan Privasi pkebun (URL untuk Play Console)
terms-and-conditions.html   Syarat & Ketentuan pkebun
assets/style.css            Gaya (ink/cream, Plus Jakarta Sans — dari referensi personal-website)
assets/script.js            Bintang hero + efek typing
images/                     Screenshot Pengalaman Memasak, ikon game, logo JAMAIRGAMES
```

## Publish ke GitHub Pages (user site)

1. Buat repo publik bernama **`jamair.github.io`** di akun GitHub `jamair`
   (user site wajib bernama `<username>.github.io`).
2. Push isi folder ini ke branch `main` repo tersebut.
3. Settings → Pages → Source: **Deploy from a branch → `main` → `/ (root)`**.
4. URL live:
   - Beranda: `https://jamair.github.io/`
   - Privacy: `https://jamair.github.io/privacy-policy.html`
   - Terms: `https://jamair.github.io/terms-and-conditions.html`
5. Masukkan URL Privacy di **Play Console** (App content → Privacy policy)
   dan samakan isinya dengan teks in-app `LegalPage`
   (repo `toporganik`: `lib/features/legal/legal_page.dart`).

Catatan: repo sumber teks legal adalah
`D:\01_Aktif\01_Koding\App\toporganik\docs\privacy-policy.md` dan
`terms-and-conditions.md`. Kalau teks berubah, perbarui kedua tempat
(halaman ini + dokumen di repo toporganik + teks in-app).
