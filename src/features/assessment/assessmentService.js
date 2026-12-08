// export function roundOne(value) { return Math.round(value * 10) / 10 }
// export function analyze(record) {
//   const grouped = new Map()
//   for (const answer of record.answers || []) {
//     if (answer.category_id == null || !answer.category_name) {
//       throw new Error('Assessment answer is missing database category data.')
//     }
//     const key = answer.category_id
//     const normalized = Number(answer.normalized_score)
//     const weight = Number(answer.weight)
//     if (!Number.isFinite(normalized) || !Number.isFinite(weight) || weight <= 0) {
//       throw new Error('Assessment answer has invalid score data.')
//     }
//     const category = grouped.get(key) || {
//       key: String(key),
//       name: answer.category_name,
//       weightedScore: 0,
//       maxScore: 0,
//       flagged: []
//     }
//     category.weightedScore += normalized * weight
//     category.maxScore += 5 * weight
//     if (normalized <= 2) {
//       category.flagged.push({
//         q: { t: answer.question_text, rec: answer.recommendation_text },
//         score: normalized
//       })
//     }
//     grouped.set(key, category)
//   }
//   const cats = [...grouped.values()].map((category) => ({
//     ...category,
//     pct: roundOne((category.weightedScore / category.maxScore) * 100),
//     recommendation: category.flagged.find((item) => item.q.rec)?.q.rec || null
//   }))
//   const calculatedScore = cats.length
//     ? roundOne(cats.reduce((sum, category) => sum + category.pct, 0) / cats.length)
//     : 0
//   const score = Number.isFinite(Number(record.total_score))
//     ? roundOne(Number(record.total_score))
//     : calculatedScore
//   const risk = record.risk_level || (score >= 80 ? 'Low' : score >= 60 ? 'Medium' : 'High')
//   return { score, risk, cats, weak: cats.slice().sort((a, b) => a.pct - b.pct) }
// }
// export function riskLevel(score) { return score >= 80 ? 'ok' : score >= 60 ? 'mid' : 'bad' }
// export function riskMessage(score) {
//   return score >= 80
//     ? 'Your security awareness and practices are generally strong. Keep reviewing and maintaining them.'
//     : score >= 60
//       ? 'Some security practices need improvement. Review the category-specific guidance and take the recommended actions.'
//       : 'Several security practices need attention. Start with the specific recommendations below and strengthen your everyday habits.'
// }


// -------------------------------------------------------------------------------------------------------------------------------------------------------


/**
 * ============================================================
 * CYBERSENSE - ASSESSMENT ANALYSIS
 * ============================================================
 *
 * Fungsi:
 * 1. Menghitung skor assessment pengguna.
 * 2. Menghitung skor setiap kategori.
 * 3. Mengidentifikasi pertanyaan dengan skor rendah.
 * 4. Mengambil rekomendasi berdasarkan pertanyaan.
 * 5. Menentukan tingkat risiko keamanan pengguna.
 *
 * Skala penilaian:
 * Likert 1-5
 *
 * Klasifikasi risiko:
 * 80-100 = Low Risk
 * 60-79.9 = Medium Risk
 * 0-59.9 = High Risk
 *
 * Catatan:
 * normalized_score diasumsikan sudah dihitung
 * dan disesuaikan dengan reverse scoring di backend.
 */


/**
 * ============================================================
 * 1. PEMBULATAN NILAI
 * ============================================================
 */

export function roundOne(value) {

  // Membulatkan angka menjadi satu angka di belakang koma.
  //
  // Contoh:
  // 85.678 menjadi 85.7
  // 75.444 menjadi 75.4
  //
  // Rumus:
  // ROUND(x, 1)

  return Math.round(value * 10) / 10
}


/**
 * ============================================================
 * 2. ANALISIS HASIL ASSESSMENT
 * ============================================================
 */

export function analyze(record) {

  // Map digunakan untuk mengelompokkan jawaban
  // berdasarkan category_id.
  //
  // Tujuan:
  // Jawaban dari kategori yang sama akan dihitung
  // dalam satu kelompok.

  const grouped = new Map()


  // Mengulang seluruh jawaban assessment pengguna.
  //
  // record.answers merupakan daftar jawaban
  // yang diperoleh dari database.

  for (const answer of record.answers || []) {


    /**
     * --------------------------------------------------------
     * 2.1 VALIDASI DATA KATEGORI
     * --------------------------------------------------------
     */

    // Memastikan setiap jawaban memiliki identitas kategori.
    // Jika category_id atau category_name tidak tersedia,
    // proses analisis dihentikan.

    if (answer.category_id == null || !answer.category_name) {
      throw new Error(
        'Assessment answer is missing database category data.'
      )
    }


    /**
     * --------------------------------------------------------
     * 2.2 MENGAMBIL IDENTITAS DAN NILAI PERTANYAAN
     * --------------------------------------------------------
     */

    // ID kategori digunakan sebagai kunci pengelompokan.

    const key = answer.category_id

    // Mengubah normalized_score menjadi angka.
    //
    // normalized_score adalah skor jawaban yang sudah
    // disesuaikan dengan aturan normalisasi.

    const normalized = Number(answer.normalized_score)

    // Mengambil bobot pertanyaan dari database.

    const weight = Number(answer.weight)


    /**
     * --------------------------------------------------------
     * 2.3 VALIDASI SKOR DAN BOBOT
     * --------------------------------------------------------
     */

    // Memastikan skor dan bobot merupakan angka valid.
    // Bobot harus lebih besar dari nol.

    if (
      !Number.isFinite(normalized) ||
      !Number.isFinite(weight) ||
      weight <= 0
    ) {
      throw new Error(
        'Assessment answer has invalid score data.'
      )
    }


    /**
     * --------------------------------------------------------
     * 2.4 MEMBUAT KELOMPOK KATEGORI
     * --------------------------------------------------------
     */

    // Jika kategori belum pernah ditemukan,
    // buat objek kategori baru.
    //
    // weightedScore = total skor berbobot.
    // maxScore      = total skor maksimal berbobot.
    // flagged       = daftar pertanyaan yang perlu perhatian.

    const category = grouped.get(key) || {
      key: String(key),
      name: answer.category_name,
      weightedScore: 0,
      maxScore: 0,
      flagged: []
    }


    /**
     * --------------------------------------------------------
     * 2.5 MENGHITUNG SKOR BERBOBOT
     * --------------------------------------------------------
     */

    // Menambahkan hasil perkalian skor normalisasi
    // dengan bobot pertanyaan.
    //
    // Rumus:
    // Weighted Score = Normalized Score x Weight
    //
    // Contoh:
    // Normalized Score = 4
    // Weight = 1
    // Weighted Score = 4 x 1 = 4

    category.weightedScore += normalized * weight


    // Menghitung total skor maksimal kategori.
    //
    // Skala Likert memiliki skor maksimal 5.
    //
    // Rumus:
    // Maximum Score = 5 x Weight
    //
    // Contoh:
    // Weight = 1
    // Maximum Score = 5 x 1 = 5

    category.maxScore += 5 * weight


    /**
     * --------------------------------------------------------
     * 2.6 IDENTIFIKASI PERTANYAAN DENGAN SKOR RENDAH
     * --------------------------------------------------------
     */

    // Pertanyaan dengan normalized_score <= 2
    // ditandai sebagai pertanyaan yang membutuhkan perhatian.
    //
    // Skor 1 = membutuhkan perhatian.
    // Skor 2 = membutuhkan perhatian.
    // Skor 3-5 = tidak ditandai.
    //
    // Catatan:
    // Ini menggunakan skor setelah normalisasi,
    // bukan selalu skor jawaban mentah.

    if (normalized <= 2) {

      category.flagged.push({

        // Menyimpan teks pertanyaan dan rekomendasinya.

        q: {
          t: answer.question_text,
          rec: answer.recommendation_text
        },

        // Menyimpan skor pertanyaan.

        score: normalized
      })
    }


    // Menyimpan hasil perhitungan kategori
    // ke dalam Map berdasarkan category_id.

    grouped.set(key, category)
  }


  /**
   * ==========================================================
   * 3. MENGHITUNG PERSENTASE SETIAP KATEGORI
   * ==========================================================
   */

  const cats = [...grouped.values()].map((category) => ({

    // Mempertahankan informasi kategori.

    ...category,

    // Menghitung persentase skor kategori.
    //
    // Rumus:
    //
    // Category Score =
    // (Weighted Score / Maximum Weighted Score) x 100
    //
    // Contoh:
    // Weighted Score = 16
    // Maximum Score = 20
    //
    // Category Score = (16 / 20) x 100
    // Category Score = 80%

    pct: roundOne(
      (category.weightedScore / category.maxScore) * 100
    ),

    // Mengambil rekomendasi pertama yang tersedia
    // dari pertanyaan yang ditandai.
    //
    // Jika tidak ada rekomendasi,
    // hasilnya adalah null.

    recommendation:
      category.flagged.find((item) => item.q.rec)?.q.rec || null

  }))


  /**
   * ==========================================================
   * 4. MENGHITUNG SKOR KESELURUHAN ASSESSMENT
   * ==========================================================
   */

  // Menghitung rata-rata persentase seluruh kategori.
  //
  // Rumus:
  //
  // Total Score = (S1 + S2 + ... + Sn) / n
  //
  // Keterangan:
  // S1, S2, ... Sn = persentase setiap kategori.
  // n = jumlah kategori.
  //
  // Contoh:
  // Kategori 1 = 80
  // Kategori 2 = 70
  // Kategori 3 = 90
  // Kategori 4 = 60
  // Kategori 5 = 80
  // Kategori 6 = 80
  //
  // Total Score = 460 / 6
  // Total Score = 76.7

  const calculatedScore = cats.length
    ? roundOne(
        cats.reduce(
          (sum, category) => sum + category.pct,
          0
        ) / cats.length
      )
    : 0


  /**
   * ==========================================================
   * 5. MENENTUKAN SKOR AKHIR
   * ==========================================================
   */

  // Jika total_score tersedia dan valid di database,
  // gunakan nilai tersebut.
  //
  // Jika tidak tersedia, gunakan calculatedScore.
  //
  // Catatan:
  // Perlu memastikan total_score tidak null,
  // karena Number(null) menghasilkan 0.

  const score = Number.isFinite(Number(record.total_score))
    ? roundOne(Number(record.total_score))
    : calculatedScore


  /**
   * ==========================================================
   * 6. MENENTUKAN TINGKAT RISIKO
   * ==========================================================
   */

  // Jika risk_level sudah tersedia di database,
  // nilai tersebut akan digunakan.
  //
  // Jika tidak, sistem menentukan risiko berdasarkan score.
  //
  // Score >= 80 = Low Risk
  // Score >= 60 = Medium Risk
  // Score < 60  = High Risk

  const risk = record.risk_level || (
    score >= 80
      ? 'Low'
      : score >= 60
        ? 'Medium'
        : 'High'
  )


  /**
   * ==========================================================
   * 7. MENGEMBALIKAN HASIL ANALISIS
   * ==========================================================
   */

  return {

    // Skor keseluruhan assessment.

    score,

    // Klasifikasi risiko pengguna.

    risk,

    // Hasil perhitungan setiap kategori.

    cats,

    // Mengurutkan kategori dari skor terendah
    // hingga tertinggi.
    //
    // Tujuan:
    // Menampilkan kategori terlemah terlebih dahulu.

    weak: cats.slice().sort(
      (a, b) => a.pct - b.pct
    )

  }
}


/**
 * ============================================================
 * 8. KLASIFIKASI STATUS RISIKO UNTUK TAMPILAN
 * ============================================================
 */

export function riskLevel(score) {

  // Mengubah nilai skor menjadi kode status UI.
  //
  // >= 80 = ok  (Low Risk)
  // >= 60 = mid (Medium Risk)
  // < 60  = bad (High Risk)

  return score >= 80
    ? 'ok'
    : score >= 60
      ? 'mid'
      : 'bad'
}


/**
 * ============================================================
 * 9. PESAN PENJELASAN BERDASARKAN RISIKO
 * ============================================================
 */

export function riskMessage(score) {

  // Menampilkan pesan berbeda sesuai skor assessment.

  return score >= 80

    // LOW RISK

    ? 'Your security awareness and practices are generally strong. Keep reviewing and maintaining them.'

    : score >= 60

      // MEDIUM RISK

      ? 'Some security practices need improvement. Review the category-specific guidance and take the recommended actions.'

      // HIGH RISK

      : 'Several security practices need attention. Start with the specific recommendations below and strengthen your everyday habits.'
}
