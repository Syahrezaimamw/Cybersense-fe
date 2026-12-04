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
    en: 'I use the same password for several different accounts.',
    id: 'Saya menggunakan password yang sama untuk beberapa akun berbeda.',
    aliases: ['Saya menggunakan kata sandi yang sama untuk beberapa akun berbeda.']
  },
  {
    en: 'I use long, unique passwords or passphrases that are difficult to guess.',
    id: 'Saya menggunakan password atau frasa sandi yang panjang dan unik sehingga sulit ditebak.'
  },
  {
    en: 'I click links in emails or messages before checking where they lead.',
    id: 'Saya mengeklik tautan di email atau pesan sebelum memeriksa tujuan tautan tersebut.'
  },
  {
    en: 'I check the sender’s full email address before opening unexpected links or attachments.',
    id: 'Saya memeriksa alamat email lengkap pengirim sebelum membuka tautan atau lampiran yang tidak terduga.'
  },
  {
    en: 'I recognize urgent or threatening messages as possible phishing attempts.',
    id: 'Saya mengenali pesan mendesak atau bernada ancaman sebagai kemungkinan upaya phishing.'
  },
  {
    en: 'I access sensitive accounts over public Wi-Fi without using a trusted protection method.',
    id: 'Saya mengakses akun sensitif melalui Wi-Fi publik tanpa menggunakan perlindungan yang tepercaya.'
  },
  {
    en: 'I check that a website uses HTTPS before entering personal information.',
    id: 'Saya memastikan situs menggunakan HTTPS sebelum memasukkan informasi pribadi.'
  },
  {
    en: 'I turn off automatic connections to unknown or unfamiliar Wi-Fi networks.',
    id: 'Saya menonaktifkan koneksi otomatis ke jaringan Wi-Fi yang tidak dikenal.'
  },
  {
    en: 'I limit who can view my social media posts and personal profile information.',
    id: 'Saya membatasi siapa yang dapat melihat unggahan dan informasi profil pribadi saya di media sosial.'
  },
  {
    en: 'I share personal information such as my address, phone number, or student ID publicly on social media.',
    id: 'Saya membagikan informasi pribadi seperti alamat, nomor telepon, atau nomor mahasiswa secara publik di media sosial.'
  },
  {
    en: 'I share my real-time location publicly on social media.',
    id: 'Saya membagikan lokasi waktu nyata saya secara publik di media sosial.'
  },
  {
    en: 'I lock my phone and computer with a PIN, password, or biometric protection.',
    id: 'Saya mengunci ponsel dan komputer dengan PIN, password, atau perlindungan biometrik.'
  },
  {
    en: 'I install applications from unofficial or untrusted sources.',
    id: 'Saya memasang aplikasi dari sumber tidak resmi atau tidak tepercaya.'
  },
  {
    en: 'I keep my operating system and applications up to date.',
    id: 'Saya selalu memperbarui sistem operasi dan aplikasi.'
  },
  {
    en: 'I know the official steps for reporting or recovering an account that has been compromised.',
    id: 'Saya mengetahui langkah resmi untuk melaporkan atau memulihkan akun yang telah diretas.'
  },
  {
    en: 'I report suspicious emails or messages using the platform’s reporting feature.',
    id: 'Saya melaporkan email atau pesan mencurigakan menggunakan fitur pelaporan pada platform.'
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
  { en: 'Email & Links', id: 'Email & Tautan' },
  {
    en: 'Internet & Public WiFi',
    id: 'Internet & Wi-Fi Publik',
    aliases: ['Internet & WiFi Publik', 'Internet dan Wi-Fi Publik']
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
  return String(text).trim().toLocaleLowerCase().replace(/[.!?]+$/, '').replace(/\s+/g, ' ')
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
