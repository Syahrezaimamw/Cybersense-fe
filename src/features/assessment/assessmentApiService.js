// import { api } from '../../services/api'

// export async function getAssessmentQuestions() {
//   const response = await api.get('/assessments/questions')
//   return response.data.data
// }

// export async function createAssessment(answers, questions, attemptId) {
//   if (answers.length !== questions.length) {
//     throw new Error('Assessment answers do not match the database questions.')
//   }
//   const payload = answers.map((rawScore, index) => ({
//     questionId: questions[index].id,
//     rawScore
//   }))
//   const response = await api.post('/assessments', { attemptId, answers: payload })
//   return response.data.data
// }

// export async function getAssessmentHistory() {
//   const response = await api.get('/assessments')
//   return response.data.data
// }

// export async function getAssessmentDetail(id) {
//   const response = await api.get(`/assessments/${encodeURIComponent(id)}`)
//   return response.data.data
// }

// export async function printAssessmentPdf(id) {
//   const printWindow = window.open('', '_blank')
//   if (printWindow) printWindow.opener = null

//   try {
//     const response = await api.get(`/assessments/${encodeURIComponent(id)}/pdf`, {
//       responseType: 'blob'
//     })
//     const pdfUrl = URL.createObjectURL(response.data)
//     if (printWindow) {
//       printWindow.location.href = pdfUrl
//       window.setTimeout(() => URL.revokeObjectURL(pdfUrl), 60_000)
//       return
//     }

//     const link = document.createElement('a')
//     link.href = pdfUrl
//     link.download = `assessment-${id}.pdf`
//     document.body.append(link)
//     link.click()
//     link.remove()
//     URL.revokeObjectURL(pdfUrl)
//   } catch (error) {
//     if (printWindow && !printWindow.closed) printWindow.close()
//     throw error
//   }
// }


// -----------------------------------------------------------------------------------


/**
 * ============================================================
 * CYBERSENSE - ASSESSMENT API SERVICE
 * ============================================================
 *
 * Tujuan:
 * Menghubungkan frontend dengan backend untuk kebutuhan
 * pengelolaan data assessment.
 *
 * Fungsi utama:
 * 1. Mengambil pertanyaan assessment.
 * 2. Mengirim jawaban assessment.
 * 3. Mengambil riwayat assessment.
 * 4. Mengambil detail hasil assessment.
 * 5. Membuka dan mengunduh laporan PDF.
 *
 * Teknologi:
 * - JavaScript ES Modules
 * - Axios melalui konfigurasi API
 * - REST API
 */


/**
 * ============================================================
 * 1. IMPORT API CLIENT
 * ============================================================
 */

// Mengimpor konfigurasi API dari services/api.js.
//
// File tersebut biasanya berisi:
// - Base URL backend.
// - Konfigurasi Axios.
// - Authorization token.
// - Interceptor request dan response.
//
// Dengan demikian, setiap request menggunakan
// konfigurasi API yang sama.

import { api } from '../../services/api'


/**
 * ============================================================
 * 2. MENGAMBIL DAFTAR PERTANYAAN ASSESSMENT
 * ============================================================
 */

export async function getAssessmentQuestions() {

  // Mengirim HTTP GET Request ke backend.
  //
  // Endpoint:
  // GET /assessments/questions
  //
  // Tujuan:
  // Mengambil seluruh pertanyaan assessment
  // yang tersedia dan aktif pada sistem.

  const response = await api.get('/assessments/questions')


  // Mengembalikan data pertanyaan dari response API.
  //
  // response.data = seluruh response backend.
  // response.data.data = bagian data utama.
  //
  // Data ini kemudian dapat digunakan
  // untuk menampilkan pertanyaan pada halaman assessment.

  return response.data.data
}


/**
 * ============================================================
 * 3. MENGIRIM JAWABAN ASSESSMENT
 * ============================================================
 */

export async function createAssessment(
  answers,
  questions,
  attemptId
) {

  /**
   * ----------------------------------------------------------
   * 3.1 VALIDASI JUMLAH JAWABAN
   * ----------------------------------------------------------
   */

  // Memastikan jumlah jawaban sama dengan jumlah pertanyaan.
  //
  // Tujuan:
  // Mencegah pengiriman assessment yang tidak lengkap.
  //
  // Contoh:
  // Jumlah pertanyaan = 18
  // Jumlah jawaban = 18
  // Hasil = valid.

  if (answers.length !== questions.length) {

    // Jika jumlah tidak sesuai, proses dihentikan.

    throw new Error(
      'Assessment answers do not match the database questions.'
    )
  }


  /**
   * ----------------------------------------------------------
   * 3.2 MEMBENTUK PAYLOAD JAWABAN
   * ----------------------------------------------------------
   */

  // Mengubah array jawaban menjadi format
  // yang dibutuhkan oleh backend.
  //
  // questionId = ID pertanyaan dari database.
  // rawScore = skor jawaban asli pengguna.
  //
  // Contoh:
  //
  // [
  //   { questionId: 1, rawScore: 5 },
  //   { questionId: 2, rawScore: 3 },
  //   { questionId: 3, rawScore: 4 }
  // ]

  const payload = answers.map((rawScore, index) => ({

    // Mengambil ID pertanyaan berdasarkan indeks.

    questionId: questions[index].id,

    // Menyimpan skor mentah yang dipilih pengguna.

    rawScore

  }))


  /**
   * ----------------------------------------------------------
   * 3.3 MENGIRIM DATA KE BACKEND
   * ----------------------------------------------------------
   */

  // Mengirim HTTP POST Request.
  //
  // Endpoint:
  // POST /assessments
  //
  // Data yang dikirim:
  // - attemptId: identitas percobaan assessment.
  // - answers: daftar ID pertanyaan dan skor mentah.
  //
  // Backend bertanggung jawab untuk memproses
  // normalisasi skor, reverse scoring, perhitungan,
  // klasifikasi risiko, dan penyimpanan hasil
  // sesuai implementasi backend.

  const response = await api.post('/assessments', {

    attemptId,

    answers: payload

  })


  // Mengembalikan hasil assessment dari backend.

  return response.data.data
}


/**
 * ============================================================
 * 4. MENGAMBIL RIWAYAT ASSESSMENT
 * ============================================================
 */

export async function getAssessmentHistory() {

  // Mengirim HTTP GET Request.
  //
  // Endpoint:
  // GET /assessments
  //
  // Tujuan:
  // Mengambil daftar riwayat assessment
  // yang dimiliki pengguna.
  //
  // Data dapat digunakan pada halaman:
  // Assessment History / Riwayat Assessment.

  const response = await api.get('/assessments')


  // Mengembalikan daftar riwayat assessment.

  return response.data.data
}


/**
 * ============================================================
 * 5. MENGAMBIL DETAIL HASIL ASSESSMENT
 * ============================================================
 */

export async function getAssessmentDetail(id) {

  // Mengirim HTTP GET Request berdasarkan ID assessment.
  //
  // Endpoint:
  // GET /assessments/:id
  //
  // encodeURIComponent(id):
  // Mengamankan nilai ID ketika dimasukkan ke URL.
  //
  // Tujuan:
  // Mengambil detail hasil assessment tertentu,
  // termasuk skor, kategori, dan rekomendasi
  // sesuai data yang dikirimkan backend.

  const response = await api.get(
    `/assessments/${encodeURIComponent(id)}`
  )


  // Mengembalikan detail hasil assessment.

  return response.data.data
}


/**
 * ============================================================
 * 6. MEMBUKA DAN MENGUNDUH LAPORAN PDF
 * ============================================================
 */

export async function printAssessmentPdf(id) {

  /**
   * ----------------------------------------------------------
   * 6.1 MEMBUKA TAB BARU
   * ----------------------------------------------------------
   */

  // Membuka tab kosong untuk menampilkan dokumen PDF.
  //
  // Tab dibuka sebelum request API agar tidak
  // mudah diblokir oleh popup blocker browser.

  const printWindow = window.open('', '_blank')


  // Memutus akses window.opener dari tab baru
  // sebagai langkah keamanan.

  if (printWindow) printWindow.opener = null


  try {

    /**
     * --------------------------------------------------------
     * 6.2 MEMINTA FILE PDF KE BACKEND
     * --------------------------------------------------------
     */

    // Mengirim HTTP GET Request.
    //
    // Endpoint:
    // GET /assessments/:id/pdf
    //
    // responseType: 'blob'
    // Digunakan agar respons diperlakukan
    // sebagai data file biner, bukan JSON.

    const response = await api.get(
      `/assessments/${encodeURIComponent(id)}/pdf`,
      {
        responseType: 'blob'
      }
    )


    /**
     * --------------------------------------------------------
     * 6.3 MEMBUAT URL SEMENTARA UNTUK PDF
     * --------------------------------------------------------
     */

    // Membuat URL sementara dari file PDF
    // yang diterima melalui response API.
    //
    // URL ini digunakan browser untuk menampilkan PDF.

    const pdfUrl = URL.createObjectURL(response.data)


    /**
     * --------------------------------------------------------
     * 6.4 MENAMPILKAN PDF DI TAB BARU
     * --------------------------------------------------------
     */

    if (printWindow) {

      // Mengarahkan tab baru ke file PDF.

      printWindow.location.href = pdfUrl


      // Menghapus URL sementara setelah 60 detik
      // untuk membantu membersihkan penggunaan memori.

      window.setTimeout(
        () => URL.revokeObjectURL(pdfUrl),
        60_000
      )

      return
    }


    /**
     * --------------------------------------------------------
     * 6.5 ALTERNATIF MENGUNDUH PDF
     * --------------------------------------------------------
     */

    // Jika browser tidak mengizinkan tab baru,
    // sistem membuat elemen link sementara.

    const link = document.createElement('a')


    // Menentukan alamat file PDF.

    link.href = pdfUrl


    // Menentukan nama file hasil unduhan.

    link.download = `assessment-${id}.pdf`


    // Memasukkan link ke dokumen HTML.

    document.body.append(link)


    // Menjalankan proses download.

    link.click()


    // Menghapus elemen link setelah digunakan.

    link.remove()


    // Membersihkan URL sementara.

    URL.revokeObjectURL(pdfUrl)


  } catch (error) {

    /**
     * --------------------------------------------------------
     * 6.6 PENANGANAN ERROR
     * --------------------------------------------------------
     */

    // Jika request PDF gagal dan tab baru
    // masih terbuka, tutup tab tersebut.

    if (printWindow && !printWindow.closed) {
      printWindow.close()
    }


    // Meneruskan error agar dapat ditangani
    // oleh komponen atau halaman yang memanggil fungsi ini.

    throw error
  }
}
