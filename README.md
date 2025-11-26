# 💕 Love Card AI Customizable

Kartu cinta interaktif dengan fitur AI untuk menyesuaikan teks dan warna latar belakang.

## ✨ Fitur Utama

### 1. **Customizable Text** (Teks yang Dapat Diubah)

- **Quote**: Ubah kalimat inspiratif di slide pertama
- **Button Text**: Ubah teks tombol
- **Title**: Ubah judul (default: "LOVE")
- **Gift Message**: Ubah pesan hadiah
- **Love Text**: Ubah pesan utama di slide akhir

### 2. **Background Color Presets** (Pilihan Warna Latar)

- **Pink** (#ff9a9e to #fecfef) - Warna pink yang romantis
- **Purple** (#da7fc9 to #e5a3dd) - Warna ungu yang elegan
- **Blue** (#667eea to #764ba2) - Warna biru yang tenang

### 3. **Interactive Features** (Fitur Interaktif)

- 🎁 Envelope animation - Buka amplop dengan klik
- 🎞️ Multi-slide carousel - Tampilkan quote → pesan akhir
- ✏️ AI Control Panel - Edit semua teks secara real-time
- 💫 Floating hearts - Animasi hati yang indah
- 🎨 Color switching - Ubah gradien warna kapan saja

## 📱 Cara Menggunakan

1. Buka file `surat.html` di browser
2. Klik amplop untuk membuka kartu
3. Klik tombol untuk melihat slide berikutnya
4. Klik tombol **✎** di sudut kanan bawah untuk membuka AI Customizer Panel
5. Edit teks sesuai keinginan Anda
6. Pilih warna latar dengan klik button Pink/Purple/Blue
7. Klik **Update** untuk melihat perubahan secara real-time

## 🎨 Struktur Warna

### Pink Gradient

- Background 1: `#ff9a9e`
- Background 2: `#fecfef`
- Primary: `#ff6b6b`

### Purple Gradient

- Background 1: `#da7fc9`
- Background 2: `#e5a3dd`
- Primary: `#c77dbe`

### Blue Gradient

- Background 1: `#667eea`
- Background 2: `#764ba2`
- Primary: `#667eea`

## 🛠️ File Structure

```
e:\MY PROJEK\surat\
├── surat.html          # File utama (HTML + CSS + JS)
├── lovecard.tsx        # Original React component (TypeScript)
├── lovecard.js         # JavaScript version
├── app.tsx             # React app wrapper (TypeScript)
├── app.js              # JavaScript version
├── index.js            # Standalone LoveCard class
├── index.css           # Original CSS file
└── README.md           # File ini
```

## 💻 Technology Stack

- **Vanilla JavaScript** - Tidak perlu build tools
- **HTML5** - Struktur markup
- **CSS3** - Styling dengan animations dan gradients
- **SVG** - Icon hearts custom

## 🎯 Fitur yang Sudah Diimplementasikan

✅ React component dengan hooks (lovecard.tsx)  
✅ JavaScript version untuk vanilla implementation  
✅ AI Customizer panel dengan edit fields  
✅ 3 color presets (Pink, Purple, Blue)  
✅ Real-time update untuk semua elemen  
✅ Toggle panel untuk show/hide control  
✅ Responsive design  
✅ Smooth animations  
✅ Floating hearts effect

## 🚀 Cara Menjalankan

### Cara 1: Buka langsung di browser

```
Buka file surat.html dengan double-click atau drag ke browser
```

### Cara 2: Gunakan local server (Python)

```powershell
cd "e:\MY PROJEK\surat"
python -m http.server 8000
# Akses: http://localhost:8000/surat.html
```

### Cara 3: Gunakan Node.js server

```powershell
cd "e:\MY PROJEK\surat"
npx http-server
# Akses: http://localhost:8080/surat.html
```

## 📝 Default Values

| Field            | Default Value                                                                                                     |
| ---------------- | ----------------------------------------------------------------------------------------------------------------- |
| Quote            | "Cinta adalah ketika kebahagiaan orang lain lebih penting daripada kebahagiaanmu sendiri." - H. Jackson Brown Jr. |
| Button Text      | Klik untuk Melanjutkan                                                                                            |
| Title            | LOVE                                                                                                              |
| Gift Message     | Kamu dapat kado spesial! Semoga suka ya                                                                           |
| Love Text        | Cinta sejati adalah tentang pengorbanan dan kebahagiaan bersama. Terima kasih telah menjadi bagian dari hidupku!  |
| Background Color | Pink                                                                                                              |

## 🎭 Animation Details

- **Float Animation**: 3s infinite loop untuk hearts
- **Slide Transition**: 0.5s ease-out
- **Panel Slide In**: 0.3s ease-out
- **Color Button Scale**: 1.05x saat active

## 🔧 Customization Tips

1. **Mengubah warna default**: Edit hex codes di object `this.colors` dalam JavaScript
2. **Mengubah durasi animasi**: Cari `animation:` atau `transition:` di CSS dan ubah timing
3. **Menambah font custom**: Tambahkan `@font-face` di section `<style>`
4. **Mengubah ukuran text**: Cari `.love-title`, `.quote`, `.love-text` di CSS dan ubah `font-size`

## ⚠️ Browser Compatibility

- Chrome/Chromium: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Edge: ✅ Full support
- IE11: ❌ Tidak didukung (gunakan CSS Grid yang lebih baru)

## 📞 Support

Jika ada pertanyaan atau ingin menambah fitur, silakan hubungi developer.

---

**Made with ❤️ for special someone** 💕
