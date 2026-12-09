export const LIKERT = {
  en: ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'],
  id: ['Sangat Tidak Setuju', 'Tidak Setuju', 'Netral', 'Setuju', 'Sangat Setuju']
}

const questionTranslations = [
  {
    en: 'I enable multi-factor authentication (MFA) on my important accounts.',
    id: 'Saya mengaktifkan autentikasi multifaktor (MFA) pada akun penting saya.'
  },
  {
    en: 'I enable two-step verification (2FA/MFA) on my important accounts.',
    id: 'Saya mengaktifkan verifikasi dua langkah (2FA/MFA) di akun-akun penting saya.'
  },
  {
    en: 'I use the same password for several different accounts.',
    id: 'Saya menggunakan password yang sama untuk beberapa akun berbeda.',
    aliases: [
      'Saya menggunakan kata sandi yang sama untuk beberapa akun berbeda.'
    ]
  },
  {
    en: 'Do you often use the same password?',
    id: 'Apakah kamu sering menggunakan password yang sama?'
  },
  {
    en: 'I use long, unique passwords or passphrases that are difficult to guess.',
    id: 'Saya menggunakan password atau frasa sandi yang panjang dan unik sehingga sulit ditebak.'
  },
  {
    en: 'I store passwords somewhere others can easily access, such as an unlocked note on my phone.',
    id: 'Saya menyimpan password di tempat yang mudah diakses orang lain, seperti catatan di HP tanpa kunci.'
  },
  {
    en: 'I change my passwords regularly, especially for important accounts.',
    id: 'Saya mengganti password secara berkala, terutama untuk akun penting.'
  },
  {
    en: 'I click links in emails or messages before checking where they lead.',
    id: 'Saya mengeklik tautan di email atau pesan sebelum memeriksa tujuan tautan tersebut.',
    aliases: [
      'Saya langsung klik link yang dikirim lewat email/WA tanpa memeriksanya dulu.'
    ]
  },
  {
    en: 'I check the sender’s full email address before opening unexpected links or attachments.',
    id: 'Saya memeriksa alamat email lengkap pengirim sebelum membuka tautan atau lampiran yang tidak terduga.'
  },
  {
    en: 'I check the sender’s address before opening links or attachments from an email.',
    id: 'Saya mengecek alamat pengirim sebelum membuka link atau lampiran dari email.'
  },
  {
    en: 'I recognize urgent or threatening messages as possible phishing attempts.',
    id: 'Saya mengenali pesan mendesak atau bernada ancaman sebagai kemungkinan upaya phishing.'
  },
  {
    en: 'I know the signs of phishing emails or messages, such as typos, urgent language, or requests for personal information.',
    id: 'Saya tahu ciri-ciri email atau pesan phishing (misalnya salah ketik, mendesak, minta data pribadi).'
  },
  {
    en: 'I access sensitive accounts over public Wi-Fi without using a trusted protection method.',
    id: 'Saya mengakses akun sensitif melalui Wi-Fi publik tanpa menggunakan perlindungan yang tepercaya.'
  },
  {
    en: 'I use public Wi-Fi to access important accounts (such as email or mobile banking) without a VPN.',
    id: 'Saya menggunakan WiFi publik untuk mengakses akun penting (email, m-banking) tanpa VPN.'
  },
  {
    en: 'I check that a website uses HTTPS before entering personal information.',
    id: 'Saya memastikan situs menggunakan HTTPS sebelum memasukkan informasi pribadi.',
    aliases: [
      'Saya memeriksa apakah sebuah website menggunakan koneksi aman (https/gembok) sebelum memasukkan data pribadi.'
    ]
  },
  {
    en: 'I turn off automatic connections to unknown or unfamiliar Wi-Fi networks.',
    id: 'Saya menonaktifkan koneksi otomatis ke jaringan Wi-Fi yang tidak dikenal.'
  },
  {
    en: 'I regularly update the apps and operating system on my devices.',
    id: 'Saya memperbarui (update) aplikasi dan sistem di perangkat saya secara rutin.'
  },
  {
    en: 'I limit who can view my social media posts and personal profile information.',
    id: 'Saya membatasi siapa yang dapat melihat unggahan dan informasi profil pribadi saya di media sosial.',
    aliases: [
      'Saya mengatur privasi akun media sosial saya (siapa yang bisa melihat postingan/data saya).'
    ]
  },
  {
    en: 'I share personal information such as my address, phone number, or student ID publicly on social media.',
    id: 'Saya membagikan informasi pribadi seperti alamat, nomor telepon, atau nomor mahasiswa secara publik di media sosial.'
  },
  {
    en: 'I think twice before sharing personal information (such as my date of birth or phone number) publicly.',
    id: 'Saya berpikir dua kali sebelum membagikan info pribadi (tanggal lahir, nomor telepon) secara publik.'
  },
  {
    en: 'I share my real-time location publicly on social media.',
    id: 'Saya membagikan lokasi waktu nyata saya secara publik di media sosial.'
  },
  {
    en: 'I share my real-time location on social media.',
    id: 'Saya membagikan lokasi real-time saya di media sosial.'
  },
  {
    en: 'I lock my phone and computer with a PIN, password, or biometric protection.',
    id: 'Saya mengunci ponsel dan komputer dengan PIN, password, atau perlindungan biometrik.'
  },
  {
    en: 'I lock my phone or laptop screen when it is not in use.',
    id: 'Saya mengunci layar HP/laptop saya saat tidak digunakan.'
  },
  {
    en: 'I install applications from unofficial or untrusted sources.',
    id: 'Saya memasang aplikasi dari sumber tidak resmi atau tidak tepercaya.',
    aliases: [
      'Saya menginstal aplikasi dari sumber tidak resmi (di luar Play Store/App Store).'
    ]
  },
  {
    en: 'I keep my operating system and applications up to date.',
    id: 'Saya selalu memperbarui sistem operasi dan aplikasi.'
  },
  {
    en: 'I let other people borrow my phone without monitoring what they access.',
    id: 'Saya membiarkan orang lain meminjam HP saya tanpa mengawasi apa yang mereka akses.'
  },
  {
    en: 'I know the official steps for reporting or recovering an account that has been compromised.',
    id: 'Saya mengetahui langkah resmi untuk melaporkan atau memulihkan akun yang telah diretas.'
  },
  {
    en: 'I know where to report if my account is hacked or I suspect my information has been exposed.',
    id: 'Saya tahu harus melapor ke mana kalau akun saya diretas atau dicurigai bocor.'
  },
  {
    en: 'I report suspicious emails or messages using the platform’s reporting feature.',
    id: 'Saya melaporkan email atau pesan mencurigakan menggunakan fitur pelaporan pada platform.'
  },
  {
    en: 'When I receive a suspicious message, I report it to the platform or the appropriate authority instead of ignoring it.',
    id: 'Kalau saya menerima pesan mencurigakan, saya melaporkannya (ke platform/orang berwenang) daripada mengabaikannya.'
  },
  {
    en: 'I can recognize common signs of phishing and social engineering.',
    id: 'Saya dapat mengenali tanda-tanda umum phishing dan rekayasa sosial.'
  }
]

const categoryTranslations = [
  {
    en: 'Password Management',
    id: 'Manajemen Password',
    aliases: ['Manajemen Kata Sandi']
  },
  {
    en: 'Email & Links',
    id: 'Email & Tautan',
    aliases: ['Penggunaan Email & Link']
  },
  {
    en: 'Internet & Public WiFi',
    id: 'Internet & Wi-Fi Publik',
    aliases: [
      'Internet & WiFi Publik',
      'Internet dan Wi-Fi Publik',
      'Penggunaan Internet & WiFi Publik'
    ]
  },
  { en: 'Social Media & Privacy', id: 'Media Sosial & Privasi' },
  {
    en: 'Devices & Physical Security',
    id: 'Perangkat & Keamanan Fisik',
    aliases: ['Perangkat dan Keamanan Fisik']
  },
  {
    en: 'Awareness & Incident Reporting',
    id: 'Kesadaran & Pelaporan Insiden',
    aliases: ['Kesadaran dan Pelaporan Insiden']
  }
]

function normalizeText(text) {
  return String(text)
    .trim()
    .toLocaleLowerCase()
    .replace(/\s*[.!?]+$/, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function createTranslationLookup(translations) {
  const lookup = new Map()
  for (const translation of translations) {
    for (const text of [translation.en, translation.id, ...(translation.aliases || [])]) {
      lookup.set(normalizeText(text), translation)
    }
  }
  return lookup
}

const questionLookup = createTranslationLookup(questionTranslations)
const categoryLookup = createTranslationLookup(categoryTranslations)


export function translateAssessmentQuestion(text, language) {
  // Bahasa Indonesia mengikuti teks terbaru dari database.
  if (language === 'id') return text

  return questionLookup.get(normalizeText(text))?.[language] || text
}

export function translateAssessmentCategory(text, language) {
  return categoryLookup.get(normalizeText(text))?.[language] || text
}
