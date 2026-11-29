/*
Nama  : Rivi Melita
Kelas : X RPL 2
Tugas : Integrasi Array dan Function
Soal  : 2. Pengolahan Nilai
*/

const nilaiSiswa = [80, 85, 90, 75, 95];

// Function menghitung rata-rata
function hitungRataRata(nilai) {
    let total = 0;

    nilai.forEach(function(angka) {
        total += angka;
    });

    return total / nilai.length;
}

// Menampilkan hasil
console.log("=== PENGOLAHAN NILAI ===");
console.log("Daftar Nilai:", nilaiSiswa);
console.log("Rata-rata:", hitungRataRata(nilaiSiswa));