/**
 * Kontrak abstraksi perhitungan denda keterlambatan (konsep Interface — Pertemuan 5).
 * Memungkinkan penambahan aturan denda berbeda (mis. buku referensi / VIP) di masa depan.
 */
export interface IDendaCalculator {
  hitungHariTerlambat(tanggalJatuhTempo: string, tanggalKembali: string): number;
  hitungDenda(tanggalJatuhTempo: string, tanggalKembali: string): number;
}
