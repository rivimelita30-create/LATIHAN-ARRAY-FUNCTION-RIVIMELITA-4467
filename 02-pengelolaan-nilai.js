/*
Nama  : Rivi Melita
NIS   : 4467
Kelas : XI RPL 2
Tugas : Integrasi Array dan Function
Soal  : 2 - Pengolahan Nilai Praktik Siswa
*/

// Data awal siswa dan nilai praktik
let namaSiswa = ["Andi", "Budi", "Citra", "Dewi", "Eko"];
let nilaiPraktik = [85, 70, 90, 65, 78];

// Batas nilai ketuntasan
const batasKetuntasan = 75;

// Menampilkan seluruh nilai siswa
function tampilkanNilai(nama, nilai) {
    console.log("\n=== DAFTAR NILAI PRAKTIK ===");

    if (nilai.length === 0) {
        console.log("Data nilai masih kosong.");
        return;
    }

    for (let i = 0; i < nilai.length; i++) {
        console.log(nama[i] + " : " + nilai[i]);
    }
}

// Menghitung rata-rata nilai
function hitungRataRata(nilai) {
    if (nilai.length === 0) {
        return 0;
    }

    let total = 0;

    for (let i = 0; i < nilai.length; i++) {
        total += nilai[i];
    }

    return total / nilai.length;
}

// Menghitung jumlah siswa yang tuntas
function hitungJumlahTuntas(nilai, batasKetuntasan) {
    let jumlahTuntas = 0;

    for (let i = 0; i < nilai.length; i++) {
        if (nilai[i] >= batasKetuntasan) {
            jumlahTuntas++;
        }
    }

    return jumlahTuntas;
}

// Menampilkan ringkasan hasil nilai
function tampilkanRingkasan(nilai, batasKetuntasan) {
    let tuntas = hitungJumlahTuntas(nilai, batasKetuntasan);
    let belumTuntas = nilai.length - tuntas;

    console.log("\n=== RINGKASAN NILAI ===");
    console.log("Jumlah siswa:", nilai.length);
    console.log("Rata-rata:", hitungRataRata(nilai).toFixed(2));
    console.log("Siswa tuntas:", tuntas);
    console.log("Siswa belum tuntas:", belumTuntas);
    console.log("Batas ketuntasan:", batasKetuntasan);
}

// PENGUJIAN 1: Menampilkan data awal
console.log("PENGUJIAN 1: DATA AWAL");
tampilkanNilai(namaSiswa, nilaiPraktik);
tampilkanRingkasan(nilaiPraktik, batasKetuntasan);

// PENGUJIAN 2: Menghitung rata-rata
console.log("\nPENGUJIAN 2: RATA-RATA");
console.log(
    "Rata-rata nilai:",
    hitungRataRata(nilaiPraktik).toFixed(2)
);

// PENGUJIAN 3: Menghitung siswa tuntas
console.log("\nPENGUJIAN 3: JUMLAH SISWA TUNTAS");
console.log(
    "Siswa tuntas:",
    hitungJumlahTuntas(nilaiPraktik, batasKetuntasan)
);

// PENGUJIAN 4: Menguji Array kosong
console.log("\nPENGUJIAN 4: ARRAY KOSONG");
console.log("Rata-rata:", hitungRataRata([]));
console.log("Siswa tuntas:", hitungJumlahTuntas([], batasKetuntasan));

// PENGUJIAN 5: Menggunakan data kedua
console.log("\nPENGUJIAN 5: DATA KEDUA");
let namaSiswaKedua = ["Fajar", "Gita", "Hani", "Indra"];
let nilaiKedua = [95, 60, 80, 72];

tampilkanNilai(namaSiswaKedua, nilaiKedua);
tampilkanRingkasan(nilaiKedua, batasKetuntasan);

// PENGUJIAN 6: Menampilkan hasil ketuntasan setiap siswa
console.log("\nPENGUJIAN 6: STATUS KETUNTASAN");

for (let i = 0; i < nilaiPraktik.length; i++) {
    if (nilaiPraktik[i] >= batasKetuntasan) {
        console.log(namaSiswa[i] + " : Tuntas");
    } else {
        console.log(namaSiswa[i] + " : Belum Tuntas");
    }
}