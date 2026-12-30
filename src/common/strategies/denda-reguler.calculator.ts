import type { IDendaCalculator } from '../interfaces/denda-calculator.interface.js';

/**
 * Implementasi standar perhitungan denda perpustakaan: Rp2.000 per hari keterlambatan.
 * Menggunakan parsing tanggal UTC agar tidak terpengaruh selisih zona waktu lokal (WIB).
 */
export class DendaRegulerCalculator implements IDendaCalculator {
  private readonly _tarifPerHari: number;

  constructor(tarifPerHari: number = 2000) {
    if (tarifPerHari < 0) {
      throw new Error('Tarif denda tidak boleh negatif');
    }
    this._tarifPerHari = tarifPerHari;
  }

  public get tarifPerHari(): number {
    return this._tarifPerHari;
  }

  public hitungHariTerlambat(
    tanggalJatuhTempo: string,
    tanggalKembali: string,
  ): number {
    const msPerHari = 1000 * 60 * 60 * 24;
    const jatuhTempoUtc = this.parseDateOnlyUtc(tanggalJatuhTempo);
    const kembaliUtc = this.parseDateOnlyUtc(tanggalKembali);
    const selisihHari = Math.floor((kembaliUtc - jatuhTempoUtc) / msPerHari);
    return Math.max(0, selisihHari);
  }

  public hitungDenda(
    tanggalJatuhTempo: string,
    tanggalKembali: string,
  ): number {
    const hariTerlambat = this.hitungHariTerlambat(
      tanggalJatuhTempo,
      tanggalKembali,
    );
    return hariTerlambat * this._tarifPerHari;
  }

  private parseDateOnlyUtc(dateStr: string): number {
    const [year, month, day] = dateStr.split('-').map(Number);
    if (!year || !month || !day) {
      throw new Error(`Format tanggal tidak valid (gunakan YYYY-MM-DD): ${dateStr}`);
    }
    return Date.UTC(year, month - 1, day);
  }
}
