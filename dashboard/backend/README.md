NVS PHONE CONTROL — BACKEND

Tujuan

Backend menjadi penghubung antara Web Dashboard dan aplikasi Android.

Rencana Sistem Pairing

1. Dashboard meminta kode pairing.
2. Backend membuat token unik.
3. Token memiliki masa berlaku.
4. Aplikasi Android menampilkan permintaan persetujuan.
5. Pemilik Android menyetujui pairing secara langsung.
6. Pemilik perangkat dapat memutus koneksi kapan saja.

Keamanan

- Token hanya dapat digunakan sekali.
- Token memiliki batas waktu.
- Tidak ada akses tersembunyi.
- Tidak ada pengambilalihan izin Android.
- Data autentikasi harus disimpan dengan aman.

Status

Belum diimplementasikan. Dokumen ini merupakan rancangan awal.
