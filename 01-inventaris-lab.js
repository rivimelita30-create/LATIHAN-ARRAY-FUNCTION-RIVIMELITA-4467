/*
Nama  : Rivi Melita
NIS   : 4467
Kelas : XI RPL 2
Tugas : Integrasi Array dan Function
Soal  : 1 - Inventaris Laboratorium Komputer
*/

// Data awal inventaris menggunakan array biasa
let namaBarang = ["Komputer", "Keyboard", "Mouse"];
let jumlahBarang = [10, 15, 15];

// Menampilkan seluruh data inventaris
function tampilkanBarang() {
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
function cariBarang(nama) {
    for (let i = 0; i < namaBarang.length; i++) {
        if (namaBarang[i].toLowerCase() === nama.toLowerCase()) {
            return i;
        }
    }

    return -1;
}

// Menambahkan barang baru
function tambahBarang(nama, jumlah) {
    if (nama.trim() === "") {
        console.log("Gagal: Nama barang tidak boleh kosong.");
        return false;
    }

    if (cariBarang(nama) !== -1) {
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
function hapusBarang(nama) {
    let indeks = cariBarang(nama);

    if (indeks === -1) {
        console.log("Gagal: Barang tidak ditemukan.");
        return false;
    }

    namaBarang.splice(indeks, 1);
    jumlahBarang.splice(indeks, 1);

    console.log("Barang berhasil dihapus.");
    return true;
}

// Enam skenario pengujian
console.log("=== PENGUJIAN INVENTARIS LAB ===");

// Pengujian 1: Menampilkan data awal
console.log("\nPengujian 1: Data awal");
tampilkanBarang();

// Pengujian 2: Menambahkan barang baru
console.log("\nPengujian 2: Tambah barang");
tambahBarang("Monitor", 5);
tampilkanBarang();

// Pengujian 3: Menambahkan nama kosong
console.log("\nPengujian 3: Nama barang kosong");
tambahBarang("   ", 3);

// Pengujian 4: Menambahkan barang duplikat
console.log("\nPengujian 4: Barang duplikat");
tambahBarang("Mouse", 4);

// Pengujian 5: Mencari barang
console.log("\nPengujian 5: Cari barang");
let hasilCari = cariBarang("Keyboard");

if (hasilCari !== -1) {
    console.log("Barang ditemukan pada indeks:", hasilCari);
} else {
    console.log("Barang tidak ditemukan.");
}

// Pengujian 6: Menghapus barang
console.log("\nPengujian 6: Hapus barang");
hapusBarang("Monitor");
tampilkanBarang();