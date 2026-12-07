/*
Nama  : Rivi Melita
NIS   : 4467
Kelas : XI RPL 2
Tugas : Integrasi Array dan Function
Soal  : 1 - Inventaris Laboratorium Komputer
*/

// Data awal inventaris
let namaBarang = ["Komputer", "Keyboard", "Mouse"];
let jumlahBarang = [10, 15, 15];

// Menampilkan seluruh data inventaris
function tampilkanBarang(namaBarang, jumlahBarang) {
    console.log("\n=== DATA INVENTARIS LAB ===");

    if (namaBarang.length === 0) {
        console.log("Data inventaris masih kosong.");
        return;
    }

    for (let i = 0; i < namaBarang.length; i++) {
        console.log(
            (i + 1) + ". " + namaBarang[i] +
            " - Jumlah: " + jumlahBarang[i]
        );
    }
}

// Mencari barang berdasarkan nama
function cariBarang(namaBarang, nama) {
    for (let i = 0; i < namaBarang.length; i++) {
        if (namaBarang[i].toLowerCase() === nama.toLowerCase()) {
            return i;
        }
    }

    return -1;
}

// Menambahkan barang baru
function tambahBarang(namaBarang, jumlahBarang, nama, jumlah) {
    if (nama.trim() === "") {
        console.log("Gagal: Nama barang tidak boleh kosong.");
        return false;
    }

    if (cariBarang(namaBarang, nama) !== -1) {
        console.log("Gagal: Barang sudah tersedia.");
        return false;
    }

    if (jumlah <= 0) {
        console.log("Gagal: Jumlah barang harus lebih dari 0.");
        return false;
    }

    namaBarang.push(nama);
    jumlahBarang.push(jumlah);

    console.log("Barang berhasil ditambahkan.");
    return true;
}

// Menghapus barang berdasarkan nama
function hapusBarang(namaBarang, jumlahBarang, nama) {
    let indeks = cariBarang(namaBarang, nama);

    if (indeks === -1) {
        console.log("Gagal: Barang tidak ditemukan.");
        return false;
    }

    namaBarang.splice(indeks, 1);
    jumlahBarang.splice(indeks, 1);

    console.log("Barang berhasil dihapus.");
    return true;
}

// Pengujian program
console.log("=== PENGUJIAN INVENTARIS LAB ===");

// Pengujian 1: Menampilkan data awal
console.log("\nPengujian 1: Data awal");
tampilkanBarang(namaBarang, jumlahBarang);

// Pengujian 2: Menambahkan barang baru
console.log("\nPengujian 2: Tambah barang");
tambahBarang(namaBarang, jumlahBarang, "Monitor", 5);
tampilkanBarang(namaBarang, jumlahBarang);

// Pengujian 3: Data kosong
console.log("\nPengujian 3: Data kosong");
let namaBarangKosong = [];
let jumlahBarangKosong = [];
tampilkanBarang(namaBarangKosong, jumlahBarangKosong);

// Pengujian 4: Barang duplikat
console.log("\nPengujian 4: Barang duplikat");
tambahBarang(namaBarang, jumlahBarang, "Mouse", 4);

// Pengujian 5: Mencari barang yang tidak tersedia
console.log("\nPengujian 5: Cari barang tidak tersedia");
let hasilCari = cariBarang(namaBarang, "Printer");

if (hasilCari !== -1) {
    console.log("Barang ditemukan pada indeks:", hasilCari);
} else {
    console.log("Barang tidak ditemukan.");
}

// Pengujian 6: Menghapus barang yang tidak tersedia
console.log("\nPengujian 6: Hapus barang tidak tersedia");
hapusBarang(namaBarang, jumlahBarang, "Printer");

// Pengujian 7: Menghapus barang yang tersedia
console.log("\nPengujian 7: Hapus barang");
hapusBarang(namaBarang, jumlahBarang, "Monitor");
tampilkanBarang(namaBarang, jumlahBarang);