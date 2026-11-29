/*
Nama  : Rivi Melita
Kelas : X RPL 2
Tugas : Integrasi Array dan Function
Soal  : 1. Inventaris Lab
*/

// Data inventaris laboratorium
const inventaris = [];
// Function untuk menambahkan barang
function tambahBarang(nama, jumlah) {
    inventaris.push({
        nama: nama,
        jumlah: jumlah
    });
}

// Menambahkan data barang
tambahBarang("Komputer", 10);
tambahBarang("Keyboard", 15);
tambahBarang("Mouse", 15);

// Menampilkan inventaris
function tampilkanInventaris() {
    console.log("=== INVENTARIS LAB ===");

    inventaris.forEach(function(barang) {
        console.log(barang.nama + " : " + barang.jumlah);
    });
}

tampilkanInventaris();