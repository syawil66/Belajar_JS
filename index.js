// index.js
document.addEventListener('DOMContentLoaded', function() {
    // Elemen 1: Judul Utama (h1)
    const judul = document.getElementById('judulUtama');
    judul.style.color = 'navy';
    judul.style.textAlign = 'center';
    judul.style.textTransform = 'uppercase';

    // Elemen 2: Paragraf (p)
    const paragraf = document.getElementById('paragrafPertama');
    paragraf.style.fontSize = '18px';
    paragraf.style.lineHeight = '1.6';

    // Elemen 3: Kotak Konten (div)
    const kotak = document.getElementById('kotakKonten');
    kotak.style.backgroundColor = '#f0f0f0';
    kotak.style.padding = '20px';
    kotak.style.border = '2px solid #ccc';

    // Elemen 4: Tombol Aksi (button)
    const tombol = document.getElementById('tombolAksi');
    tombol.style.backgroundColor = 'gray';
    tombol.style.color = 'black';
    tombol.style.padding = '10px 15px';
    tombol.style.border = 'none';
    tombol.style.cursor = 'default';

    const tombol2 = document.getElementById('tombolAksi2');
    tombol2.style.backgroundColor = 'brown';
    tombol2.style.color = 'white';
    tombol2.style.padding = '10px 15px';
    tombol2.style.border = 'none';
    tombol2.style.cursor = 'pointer';

    // Elemen 5: Input Teks (input)
    const input = document.getElementById('inputTeks');
    input.style.width = '300px';
    input.style.padding = '8px';
    input.style.border = '1px solid blue';

});