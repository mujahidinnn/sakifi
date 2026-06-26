import type { Article, ArticleChapterMeta, ShariaCitation } from "@/types";

export const CHAPTER_META: ArticleChapterMeta[] = [
  { id: "fiqh-muamalah",       title: "Fiqh Muamalah",             description: "Hukum Islam yang mengatur hubungan antar manusia dalam transaksi dan urusan duniawi.", icon: "scale",          color: "emerald" },
  { id: "riba",                title: "Riba & Larangan",           description: "Pembahasan mendalam tentang riba, bentuk-bentuknya, dan dalil pengharamannya.",         icon: "ban",            color: "red"     },
  { id: "gharar-maysir",       title: "Gharar & Maysir",           description: "Ketidakpastian berlebihan dan perjudian dalam perspektif syariah.",                      icon: "alert-triangle", color: "amber"   },
  { id: "islamic-banking",     title: "Perbankan Islam Modern",    description: "Instrumen dan praktik perbankan syariah kontemporer.",                                   icon: "building-2",     color: "blue"    },
  { id: "zakat-wakaf",         title: "Zakat & Wakaf",             description: "Kewajiban zakat, nisab, dan pengelolaan wakaf produktif.",                               icon: "heart-handshake",color: "green"   },
  { id: "hibah-wasiat",        title: "Hibah & Wasiat",            description: "Hukum pemberian dan wasiat dalam fikih Islam.",                                          icon: "gift",           color: "purple"  },
  { id: "asuransi-syariah",    title: "Asuransi Syariah (Takaful)",description: "Prinsip tolong-menolong dalam sistem takaful modern.",                                  icon: "shield-check",   color: "teal"    },
  { id: "pasar-modal-syariah", title: "Pasar Modal Syariah",       description: "Saham, sukuk, dan reksa dana dalam kerangka syariah.",                                  icon: "trending-up",    color: "indigo"  },
];

export const COVER_COLORS: Record<string, string> = {
  "fiqh-muamalah":       "from-emerald-700 to-emerald-900",
  "riba":                "from-red-700 to-red-900",
  "gharar-maysir":       "from-amber-600 to-amber-800",
  "islamic-banking":     "from-blue-700 to-blue-900",
  "zakat-wakaf":         "from-green-700 to-teal-800",
  "hibah-wasiat":        "from-purple-700 to-purple-900",
  "asuransi-syariah":    "from-teal-600 to-teal-800",
  "pasar-modal-syariah": "from-indigo-700 to-indigo-900",
};

// ── Authenticated Citations ────────────────────────────────────────────────
const ribaVerse: ShariaCitation = {
  id: "cit-001a",
  type: "quran",
  arabicText: "وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا",
  transliteration: "Wa ahallallahu al-bay'a wa harrama ar-riba",
  translation: "Dan Allah telah menghalalkan jual beli dan mengharamkan riba.",
  source: "QS Al-Baqarah: 275",
};

const ribaWarningVerse: ShariaCitation = {
  id: "cit-001b",
  type: "quran",
  arabicText: "يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَذَرُوا مَا بَقِيَ مِنَ الرِّبَا إِن كُنتُم مُّؤْمِنِينَ",
  transliteration: "Ya ayyuhal-ladhina amanu ittaqullaha wa dharu ma baqiya minar-riba in kuntum mu'minin",
  translation: "Wahai orang-orang yang beriman! Bertakwalah kepada Allah dan tinggalkan sisa riba jika kamu orang beriman.",
  source: "QS Al-Baqarah: 278",
};

const ribaHadith: ShariaCitation = {
  id: "cit-002",
  type: "hadith",
  arabicText: "لَعَنَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ آكِلَ الرِّبَا وَمُوكِلَهُ وَكَاتِبَهُ وَشَاهِدَيْهِ وَقَالَ هُمْ سَوَاءٌ",
  translation: "Rasulullah melaknat pemakan riba, pemberi makan riba, penulisnya, dan dua saksinya. Beliau bersabda: mereka semua sama.",
  source: "HR. Muslim No. 1598",
  narrator: "Jabir bin Abdillah",
};

const ghararVerse: ShariaCitation = {
  id: "cit-003",
  type: "quran",
  arabicText: "يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَأْكُلُوا أَمْوَالَكُمْ بَيْنَكُمْ بِالْبَاطِلِ",
  transliteration: "Ya ayyuhal-ladhina amanu la ta'kulu amwalakum baynakum bil-batil",
  translation: "Wahai orang-orang yang beriman, janganlah kamu memakan harta sesamamu dengan cara yang batil.",
  source: "QS An-Nisa: 29",
};

const ghararHadith: ShariaCitation = {
  id: "cit-003b",
  type: "hadith",
  arabicText: "نَهَى رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ عَنْ بَيْعِ الْغَرَرِ",
  translation: "Rasulullah melarang jual beli yang mengandung gharar (ketidakpastian).",
  source: "HR. Muslim No. 1513",
  narrator: "Abu Hurairah",
};

const mudharabahHadith: ShariaCitation = {
  id: "cit-004",
  type: "hadith",
  arabicText: "ثَلَاثٌ فِيهِنَّ الْبَرَكَةُ: الْبَيْعُ إِلَى أَجَلٍ، وَالْمُقَارَضَةُ، وَخَلْطُ الْبُرِّ بِالشَّعِيرِ لِلْبَيْتِ لَا لِلْبَيْعِ",
  translation: "Tiga hal yang mengandung berkah: jual beli secara tangguh, muqaradhah (mudharabah), dan mencampur gandum dengan jelai untuk keperluan rumah, bukan untuk dijual.",
  source: "HR. Ibnu Majah No. 2289",
  narrator: "Shuhaib al-Rumi",
};

const mudharabahFatwa: ShariaCitation = {
  id: "cit-004b",
  type: "fatwa",
  arabicText: "اَلْمُضَارَبَةُ عَقْدٌ بَيْنَ طَرَفَيْنِ يَشْتَرِكَانِ فِي الرِّبْحِ وَيَتَحَمَّلُ أَحَدُهُمَا الْخَسَارَةَ الْمَالِيَّةَ",
  translation: "Pembiayaan Mudharabah adalah pembiayaan yang disalurkan oleh LKS kepada pihak lain untuk suatu usaha yang produktif.",
  source: "Fatwa DSN-MUI No. 07/DSN-MUI/IV/2000",
  scholar: "Dewan Syariah Nasional MUI",
};

const zakatVerse: ShariaCitation = {
  id: "cit-005",
  type: "quran",
  arabicText: "وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ وَارْكَعُوا مَعَ الرَّاكِعِينَ",
  transliteration: "Wa aqimus-salata wa atuz-zakata war-ka'u ma'ar-raki'in",
  translation: "Dan dirikanlah shalat, tunaikanlah zakat, dan rukuklah beserta orang-orang yang rukuk.",
  source: "QS Al-Baqarah: 43",
};

const zakatGoldVerse: ShariaCitation = {
  id: "cit-005b",
  type: "quran",
  arabicText: "وَالَّذِينَ يَكْنِزُونَ الذَّهَبَ وَالْفِضَّةَ وَلَا يُنفِقُونَهَا فِي سَبِيلِ اللَّهِ فَبَشِّرْهُم بِعَذَابٍ أَلِيمٍ",
  translation: "Dan orang-orang yang menyimpan emas dan perak dan tidak menginfakkannya di jalan Allah, maka berikanlah kabar gembira kepada mereka (berupa) azab yang pedih.",
  source: "QS At-Tawbah: 34",
};

const mlmHadith: ShariaCitation = {
  id: "cit-006",
  type: "hadith",
  arabicText: "مَنْ غَشَّنَا فَلَيْسَ مِنَّا",
  transliteration: "Man ghashana fa laysa minna",
  translation: "Barangsiapa menipu kami, maka ia bukan bagian dari kami.",
  source: "HR. Muslim No. 101",
  narrator: "Abu Hurairah",
};

const waqfVerse: ShariaCitation = {
  id: "cit-007",
  type: "quran",
  arabicText: "لَن تَنَالُوا الْبِرَّ حَتَّىٰ تُنفِقُوا مِمَّا تُحِبُّونَ",
  transliteration: "Lan tanalul-birra hatta tunfiqu mimma tuhibbun",
  translation: "Kamu sekali-kali tidak akan mencapai kebajikan (yang sempurna) sebelum kamu menginfakkan sebagian harta yang kamu cintai.",
  source: "QS Ali Imran: 92",
};

const cryptoFatwa: ShariaCitation = {
  id: "cit-008",
  type: "fatwa",
  arabicText: "اَلْأَصْلُ فِي الْمُعَامَلَاتِ الْإِبَاحَةُ إِلَّا مَا دَلَّ الدَّلِيلُ عَلَى تَحْرِيمِهِ",
  translation: "Hukum asal dalam muamalah adalah boleh, kecuali ada dalil yang mengharamkannya.",
  source: "Kaidah Fiqhiyah — Al-Ashlu Fil Muamalati Al-Ibahah",
  scholar: "Imam Izzuddin bin Abdissalam",
};

// ── New Citations for Art-011 to Art-020 ─────────────────────────────────
const musyarakahVerse: ShariaCitation = {
  id: "cit-009",
  type: "quran",
  arabicText: "وَإِنَّ كَثِيرًا مِّنَ الْخُلَطَاءِ لَيَبْغِي بَعْضُهُمْ عَلَىٰ بَعْضٍ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ",
  transliteration: "Wa inna kathiran minal-khulata'i la yabghi ba'duhum 'ala ba'din illal-ladhina amanu wa 'amilus-salihat",
  translation: "Dan sesungguhnya kebanyakan dari orang-orang yang berserikat itu sebagian mereka berbuat zalim kepada sebagian yang lain, kecuali orang-orang yang beriman dan mengerjakan kebajikan.",
  source: "QS Sad: 24",
};

const musyarakahFatwa: ShariaCitation = {
  id: "cit-009b",
  type: "fatwa",
  arabicText: "الْمُشَارَكَةُ هِيَ اجْتِمَاعُ اثْنَيْنِ أَوْ أَكْثَرَ عَلَى التَّصَرُّفِ فِي الْأَمْوَالِ الْمُجْتَمَعَةِ",
  translation: "Pembiayaan musyarakah adalah akad kerja sama antara dua pihak atau lebih untuk suatu usaha tertentu, di mana masing-masing pihak memberikan kontribusi dana dengan ketentuan bahwa keuntungan dan risiko ditanggung bersama.",
  source: "Fatwa DSN-MUI No. 08/DSN-MUI/IV/2000",
  scholar: "Dewan Syariah Nasional MUI",
};

const ijarahVerse: ShariaCitation = {
  id: "cit-010",
  type: "quran",
  arabicText: "إِنَّ خَيْرَ مَنِ اسْتَأْجَرْتَ الْقَوِيُّ الْأَمِينُ",
  transliteration: "Inna khayra mani ista'jarta al-qawiyyu al-amin",
  translation: "Sesungguhnya orang yang paling baik yang kamu ambil untuk bekerja (pada kita) ialah orang yang kuat lagi dapat dipercaya.",
  source: "QS Al-Qasas: 26",
};

const ijarahHadith: ShariaCitation = {
  id: "cit-010b",
  type: "hadith",
  arabicText: "أَعْطُوا الْأَجِيرَ أَجْرَهُ قَبْلَ أَنْ يَجِفَّ عَرَقُهُ",
  transliteration: "A'thu al-ajira ajrahu qabla an yajiffa 'araquhu",
  translation: "Berikanlah kepada pekerja upahnya sebelum keringatnya kering.",
  source: "HR. Ibnu Majah No. 2443",
  narrator: "Abdullah bin Umar",
};

const ijarahFatwa: ShariaCitation = {
  id: "cit-010c",
  type: "fatwa",
  arabicText: "الْإِجَارَةُ عَقْدٌ عَلَى الْمَنَافِعِ بِعِوَضٍ",
  translation: "Ijarah adalah akad pemindahan hak guna (manfaat) atas suatu barang atau jasa, dalam waktu tertentu dengan pembayaran upah atau sewa, tanpa diikuti dengan pemindahan kepemilikan barang itu sendiri.",
  source: "Fatwa DSN-MUI No. 09/DSN-MUI/IV/2000",
  scholar: "Dewan Sya riah Nasional MUI",
};

const sukukVerse: ShariaCitation = {
  id: "cit-011",
  type: "quran",
  arabicText: "يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ",
  transliteration: "Ya ayyuhal-ladhina amanu aufu bil-'uqud",
  translation: "Wahai orang-orang yang beriman! Penuhilah janji-janji (akad).",
  source: "QS Al-Ma'idah: 1",
};

const sukukFatwa: ShariaCitation = {
  id: "cit-011b",
  type: "fatwa",
  arabicText: "الصُّكُوكُ هِيَ وَثَائِقُ مُتَسَاوِيَةُ الْقِيمَةِ تُمَثِّلُ حِصَصًا شَائِعَةً فِي مِلْكِيَّةِ أَعْيَانٍ أَوْ مَنَافِعَ أَوْ خِدْمَاتٍ",
  translation: "Sukuk adalah surat berharga jangka panjang berdasarkan prinsip syariah yang dikeluarkan emiten kepada pemegang obligasi syariah yang mewajibkan emiten untuk membayar pendapatan kepada pemegang obligasi berupa bagi hasil/margin/fee.",
  source: "Fatwa DSN-MUI No. 32/DSN-MUI/IX/2002",
  scholar: "Dewan Syariah Nasional MUI",
};

const sukukAAOIFI: ShariaCitation = {
  id: "cit-011c",
  type: "fatwa",
  arabicText: "الصُّكُوكُ أَوْرَاقٌ مَالِيَّةٌ اسْمِيَّةٌ مُتَسَاوِيَةُ الْقِيمَةِ",
  translation: "Sukuk adalah sertifikat bernilai sama yang merepresentasikan bagian kepemilikan tidak terbagi atas aset berwujud, manfaat dan jasa atau kepemilikan atas aset dari proyek atau kegiatan investasi tertentu.",
  source: "AAOIFI Shari'ah Standard No. 17 — Investment Sukuk",
  scholar: "Accounting and Auditing Organization for Islamic Financial Institutions",
};

const hibahHadith: ShariaCitation = {
  id: "cit-012",
  type: "hadith",
  arabicText: "تَهَادَوْا تَحَابُّوا",
  transliteration: "Tahadaw tahabbaw",
  translation: "Saling memberi hadiahlah kalian, niscaya kalian akan saling mencintai.",
  source: "HR. Al-Bukhari dalam Al-Adab Al-Mufrad No. 594",
  narrator: "Abu Hurairah",
};

const hibahVerse: ShariaCitation = {
  id: "cit-012b",
  type: "quran",
  arabicText: "لَّيْسَ الْبِرَّ أَن تُوَلُّوا وُجُوهَكُمْ قِبَلَ الْمَشْرِقِ وَالْمَغْرِبِ وَلَٰكِنَّ الْبِرَّ مَنْ آمَنَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ... وَآتَى الْمَالَ عَلَىٰ حُبِّهِ",
  translation: "Kebajikan itu bukanlah menghadapkan wajahmu ke arah timur dan barat, akan tetapi sesungguhnya kebajikan itu ialah beriman kepada Allah... dan memberikan harta yang dicintainya.",
  source: "QS Al-Baqarah: 177",
};

const hibahFatwa: ShariaCitation = {
  id: "cit-012c",
  type: "fatwa",
  arabicText: "الْهِبَةُ عَقْدٌ يُفِيدُ التَّمْلِيكَ بِلَا عِوَضٍ حَالَ الْحَيَاةِ",
  translation: "Hibah adalah akad pemberian hak milik tanpa imbalan yang dilakukan pada masa hidup pemberi hibah.",
  source: "Fatwa DSN-MUI No. 86/DSN-MUI/XII/2012",
  scholar: "Dewan Syariah Nasional MUI",
};

const wasiatVerse: ShariaCitation = {
  id: "cit-013",
  type: "quran",
  arabicText: "كُتِبَ عَلَيْكُمْ إِذَا حَضَرَ أَحَدَكُمُ الْمَوْتُ إِن تَرَكَ خَيْرًا الْوَصِيَّةُ لِلْوَالِدَيْنِ وَالْأَقْرَبِينَ بِالْمَعْرُوفِ",
  transliteration: "Kutiba 'alaykum idha hadara ahadakumul-mawtu in taraka khayran al-wasiyyatu lil-walidayni wal-aqrabina bil-ma'ruf",
  translation: "Diwajibkan atas kamu, apabila maut hendak menjemput seseorang di antara kamu, jika dia meninggalkan harta, berwasiat untuk kedua orang tua dan karib kerabat dengan cara yang patut.",
  source: "QS Al-Baqarah: 180",
};

const wasiatHadith: ShariaCitation = {
  id: "cit-013b",
  type: "hadith",
  arabicText: "مَا حَقُّ امْرِئٍ مُسْلِمٍ لَهُ شَيْءٌ يُوصِي فِيهِ يَبِيتُ لَيْلَتَيْنِ إِلَّا وَوَصِيَّتُهُ مَكْتُوبَةٌ عِنْدَهُ",
  translation: "Tidaklah layak bagi seorang muslim yang memiliki sesuatu yang perlu diwasiatkan, ia bermalam dua malam kecuali wasiatnya telah tertulis di sisinya.",
  source: "HR. Muslim No. 1627",
  narrator: "Abdullah bin Umar",
};

const wasiatVerse2: ShariaCitation = {
  id: "cit-013c",
  type: "quran",
  arabicText: "مِن بَعْدِ وَصِيَّةٍ يُوصِي بِهَا أَوْ دَيْنٍ",
  translation: "Sesudah dipenuhi wasiat yang dibuatnya atau sesudah dibayarkan utangnya.",
  source: "QS An-Nisa: 11",
};

const forexHadith1: ShariaCitation = {
  id: "cit-014",
  type: "hadith",
  arabicText: "الذَّهَبُ بِالذَّهَبِ وَالْفِضَّةُ بِالْفِضَّةِ وَالْبُرُّ بِالْبُرِّ وَالشَّعِيرُ بِالشَّعِيرِ وَالتَّمْرُ بِالتَّمْرِ وَالْمِلْحُ بِالْمِلْحِ مِثْلًا بِمِثْلٍ سَوَاءً بِسَوَاءٍ يَدًا بِيَدٍ",
  translation: "Emas ditukar dengan emas, perak dengan perak, gandum dengan gandum, jelai dengan jelai, kurma dengan kurma, garam dengan garam — sama takaran, sama timbangan, serah terima di tempat.",
  source: "HR. Muslim No. 1587",
  narrator: "Ubadah bin al-Samit",
};

const forexHadith2: ShariaCitation = {
  id: "cit-014b",
  type: "hadith",
  arabicText: "فَإِذَا اخْتَلَفَتْ هَذِهِ الْأَصْنَافُ فَبِيعُوا كَيْفَ شِئْتُمْ إِذَا كَانَ يَدًا بِيَدٍ",
  translation: "Apabila jenis berbeda, maka juallah sesuka kalian, asalkan serah terima di tempat (yadan bi yadin).",
  source: "HR. Muslim No. 1587 (lanjutan)",
  narrator: "Ubadah bin al-Samit",
};

const forexFatwa: ShariaCitation = {
  id: "cit-014c",
  type: "fatwa",
  arabicText: "الصَّرْفُ هُوَ جَعْلُ مَالٍ نَقْدِيٍّ ثَمَنًا لِمَالٍ نَقْدِيٍّ آخَرَ",
  translation: "Jual beli mata uang (sharf) adalah pertukaran antara satu mata uang dengan mata uang lain, yang wajib dilakukan secara tunai (spot) untuk menghindari riba.",
  source: "Fatwa DSN-MUI No. 28/DSN-MUI/III/2002",
  scholar: "Dewan Syariah Nasional MUI",
};

const reksadanaVerse: ShariaCitation = {
  id: "cit-015",
  type: "quran",
  arabicText: "وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ وَلَا تَعَاوَنُوا عَلَى الْإِثْمِ وَالْعُدْوَانِ",
  transliteration: "Wa ta'awanu 'alal-birri wat-taqwa wa la ta'awanu 'alal-ithmi wal-'udwan",
  translation: "Dan tolong-menolonglah kamu dalam (mengerjakan) kebajikan dan takwa, dan jangan tolong-menolong dalam berbuat dosa dan permusuhan.",
  source: "QS Al-Ma'idah: 2",
};

const reksadanaFatwa: ShariaCitation = {
  id: "cit-015b",
  type: "fatwa",
  arabicText: "صَنَادِيقُ الاِسْتِثْمَارِ الإِسْلَامِيَّةُ هِيَ أَوْعِيَةٌ لِتَجْمِيعِ الأَمْوَالِ وَاسْتِثْمَارِهَا فِي أَدَوَاتٍ مُتَوَافِقَةٍ مَعَ الشَّرِيعَةِ",
  translation: "Reksa Dana Syariah adalah reksa dana yang beroperasi menurut ketentuan dan prinsip syariah Islam, baik dalam bentuk akad antara pemodal sebagai pemilik harta dengan Manajer Investasi sebagai wakil, maupun antara Manajer Investasi dengan pengguna investasi.",
  source: "Fatwa DSN-MUI No. 20/DSN-MUI/IV/2001",
  scholar: "Dewan Syariah Nasional MUI",
};

const zakatProfesiVerse: ShariaCitation = {
  id: "cit-016",
  type: "quran",
  arabicText: "يَا أَيُّهَا الَّذِينَ آمَنُوا أَنفِقُوا مِن طَيِّبَاتِ مَا كَسَبْتُمْ",
  transliteration: "Ya ayyuhal-ladhina amanu anfiqu min tayyibati ma kasabtum",
  translation: "Wahai orang-orang yang beriman! Infakkanlah sebagian dari hasil usahamu yang baik-baik.",
  source: "QS Al-Baqarah: 267",
};

const zakatProfesiFatwa: ShariaCitation = {
  id: "cit-016b",
  type: "fatwa",
  arabicText: "زَكَاةُ الْمِهْنَةِ وَاجِبَةٌ عَلَى كُلِّ مُسْلِمٍ بَلَغَ نِصَابُ دَخْلِهِ",
  translation: "Zakat penghasilan/profesi wajib atas setiap muslim yang penghasilannya telah mencapai nisab, yaitu senilai 85 gram emas per tahun atau 653 kilogram beras per tahun, dengan kadar zakat 2,5%.",
  source: "Fatwa MUI No. 3 Tahun 2003 tentang Zakat Penghasilan",
  scholar: "Majelis Ulama Indonesia",
};

const salamVerse: ShariaCitation = {
  id: "cit-017",
  type: "quran",
  arabicText: "يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا تَدَايَنتُم بِدَيْنٍ إِلَىٰ أَجَلٍ مُّسَمًّى فَاكْتُبُوهُ",
  transliteration: "Ya ayyuhal-ladhina amanu idha tadayantum bidaynin ila ajalin musamma faktubuhu",
  translation: "Wahai orang-orang yang beriman! Apabila kamu bermuamalah tidak secara tunai untuk waktu yang ditentukan, hendaklah kamu menuliskannya.",
  source: "QS Al-Baqarah: 282",
};

const salamHadith: ShariaCitation = {
  id: "cit-017b",
  type: "hadith",
  arabicText: "مَنْ أَسْلَفَ فِي شَيْءٍ فَفِي كَيْلٍ مَعْلُومٍ وَوَزْنٍ مَعْلُومٍ إِلَى أَجَلٍ مَعْلُومٍ",
  translation: "Barangsiapa melakukan akad salam, hendaklah ia melakukannya dengan ukuran yang jelas, timbangan yang jelas, dan hingga batas waktu yang jelas.",
  source: "HR. Al-Bukhari No. 2240",
  narrator: "Ibnu Abbas",
};

const salamFatwa: ShariaCitation = {
  id: "cit-017c",
  type: "fatwa",
  arabicText: "السَّلَمُ هُوَ بَيْعُ شَيْءٍ مَوْصُوفٍ فِي الذِّمَّةِ بِثَمَنٍ مُعَجَّلٍ",
  translation: "Jual beli salam adalah jual beli barang yang diserahkan kemudian hari (berjangka) sementara harga dibayar di muka, dengan syarat spesifikasi barang harus jelas meliputi jenis, kualitas, dan jumlah.",
  source: "Fatwa DSN-MUI No. 05/DSN-MUI/IV/2000",
  scholar: "Dewan Syariah Nasional MUI",
};

const qardhVerse: ShariaCitation = {
  id: "cit-018",
  type: "quran",
  arabicText: "مَّن ذَا الَّذِي يُقْرِضُ اللَّهَ قَرْضًا حَسَنًا فَيُضَاعِفَهُ لَهُ أَضْعَافًا كَثِيرَةً",
  transliteration: "Man dhal-ladhi yuqridullaha qardan hasanan fa yuda'ifahu lahu ad'afan kathira",
  translation: "Siapakah yang mau memberi pinjaman kepada Allah, pinjaman yang baik (membelanjakan harta di jalan Allah), maka Allah akan melipat gandakan pembayaran itu untuknya dengan lipatan yang banyak.",
  source: "QS Al-Baqarah: 245",
};

const qardhHadith: ShariaCitation = {
  id: "cit-018b",
  type: "hadith",
  arabicText: "مَا مِنْ مُسْلِمٍ يُقْرِضُ مُسْلِمًا قَرْضًا مَرَّتَيْنِ إِلَّا كَانَ كَصَدَقَتِهَا مَرَّةً",
  translation: "Tidaklah seorang muslim meminjamkan kepada muslim lain dua kali pinjaman, kecuali seolah-olah ia telah bersedekah satu kali.",
  source: "HR. Ibnu Majah No. 2430",
  narrator: "Ibnu Mas'ud",
};

const qardhFatwa: ShariaCitation = {
  id: "cit-018c",
  type: "fatwa",
  arabicText: "الْقَرْضُ هُوَ تَمْلِيكُ شَيْءٍ لِآخَرَ عَلَى أَنْ يَرُدَّ مِثْلَهُ",
  translation: "Qardh adalah pinjaman yang diberikan kepada nasabah (muqtaridh) yang memerlukan. Nasabah wajib mengembalikan jumlah pokok yang diterima pada waktu yang telah disepakati tanpa imbalan.",
  source: "Fatwa DSN-MUI No. 19/DSN-MUI/IV/2001",
  scholar: "Dewan Syariah Nasional MUI",
};

// ── Articles (20 total) ───────────────────────────────────────────────────

// ── Citations for Art-021 to Art-030 ─────────────────────────────────────
const hkiFatwa: ShariaCitation = {
  id: "cit-019",
  type: "fatwa",
  arabicText: "حُقُوقُ الْمُؤَلِّفِ وَالاِخْتِرَاعَاتِ وَالْعَلَامَاتِ التِّجَارِيَّةِ وَنَحْوِهَا هِيَ حُقُوقٌ خَاصَّةٌ لِأَصْحَابِهَا",
  translation: "Hak cipta, hak paten, merek dagang, dan sejenisnya adalah hak khusus milik pemiliknya, yang wajib dihormati dan dilindungi secara syariah.",
  source: "Fatwa MUI No. 1/MUNAS VII/MUI/5/2005 tentang Perlindungan Hak Kekayaan Intelektual",
  scholar: "Majelis Ulama Indonesia",
};
const muamalahWriteVerse: ShariaCitation = {
  id: "cit-019b",
  type: "quran",
  arabicText: "يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا تَدَايَنتُم بِدَيْنٍ إِلَىٰ أَجَلٍ مُّسَمًّى فَاكْتُبُوهُ",
  translation: "Wahai orang-orang yang beriman! Apabila kamu bermuamalah tidak secara tunai untuk waktu yang ditentukan, hendaklah kamu menuliskannya.",
  source: "QS Al-Baqarah: 282",
};
const maqashidKaidah: ShariaCitation = {
  id: "cit-019c",
  type: "fatwa",
  arabicText: "الْأُمُورُ بِمَقَاصِدِهَا",
  translation: "Setiap perkara dinilai berdasarkan tujuannya.",
  source: "Kaidah Fiqhiyah — Al-Umuru Bi Maqashidiha",
  scholar: "Ulama Ushul Fiqh",
};
const ribaFadhlHadith: ShariaCitation = {
  id: "cit-020",
  type: "hadith",
  arabicText: "الذَّهَبُ بِالذَّهَبِ وَالْفِضَّةُ بِالْفِضَّةِ وَالْبُرُّ بِالْبُرِّ وَالشَّعِيرُ بِالشَّعِيرِ وَالتَّمْرُ بِالتَّمْرِ وَالْمِلْحُ بِالْمِلْحِ مِثْلًا بِمِثْلٍ سَوَاءً بِسَوَاءٍ يَدًا بِيَدٍ فَمَنْ زَادَ أَوِ اسْتَزَادَ فَقَدْ أَرْبَى",
  translation: "Emas dengan emas, perak dengan perak, gandum dengan gandum, jelai dengan jelai, kurma dengan kurma, garam dengan garam — sama jenis, sama timbangan, serah terima di tempat. Barangsiapa menambah atau meminta tambahan, maka ia telah melakukan riba.",
  source: "HR. Muslim No. 1584",
  narrator: "Ubadah bin al-Samit",
};
const ribaGoldHadith: ShariaCitation = {
  id: "cit-020b",
  type: "hadith",
  arabicText: "لَا تَبِيعُوا الذَّهَبَ بِالذَّهَبِ إِلَّا مِثْلًا بِمِثْلٍ وَلَا تُشِفُّوا بَعْضَهَا عَلَى بَعْضٍ",
  translation: "Janganlah kalian menjual emas dengan emas kecuali sama timbangan dan jangan kalian lebihkan sebagian atas sebagian yang lain.",
  source: "HR. Bukhari No. 2177",
  narrator: "Abu Sa'id al-Khudri",
};
const halalHaramVerse: ShariaCitation = {
  id: "cit-020c",
  type: "quran",
  arabicText: "وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا",
  translation: "Dan Allah telah menghalalkan jual beli dan mengharamkan riba.",
  source: "QS Al-Baqarah: 275",
};
const ghararBanHadith: ShariaCitation = {
  id: "cit-021",
  type: "hadith",
  arabicText: "نَهَى رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ عَنْ بَيْعِ الْغَرَرِ",
  translation: "Rasulullah SAW melarang jual beli yang mengandung gharar (ketidakpastian).",
  source: "HR. Muslim No. 1513",
  narrator: "Abu Hurairah",
};
const sellOwnedHadith: ShariaCitation = {
  id: "cit-021b",
  type: "hadith",
  arabicText: "لَا تَبِعْ مَا لَيْسَ عِنْدَكَ",
  translation: "Janganlah kamu menjual sesuatu yang tidak ada padamu.",
  source: "HR. Abu Dawud No. 3503",
  narrator: "Hakim bin Hizam",
};
const bathilTradingVerse: ShariaCitation = {
  id: "cit-021c",
  type: "quran",
  arabicText: "يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَأْكُلُوا أَمْوَالَكُمْ بَيْنَكُمْ بِالْبَاطِلِ إِلَّا أَن تَكُونَ تِجَارَةً عَن تَرَاضٍ مِّنكُمْ",
  translation: "Wahai orang-orang yang beriman! Janganlah kamu saling memakan harta sesamamu dengan cara yang batil, kecuali dalam perdagangan yang berlaku atas dasar suka sama suka di antara kamu.",
  source: "QS An-Nisa: 29",
};
const imbtFatwa: ShariaCitation = {
  id: "cit-022",
  type: "fatwa",
  arabicText: "الْإِيجَارُ الْمُنْتَهِي بِالتَّمْلِيكِ هُوَ عَقْدُ إِيجَارٍ يَنْتَهِي بِتَمَلُّكِ الْمُسْتَأْجِرِ لِلْعَيْنِ الْمُؤَجَّرَةِ إِمَّا بِالشِّرَاءِ أَوِ الْهِبَةِ",
  translation: "Al-Ijarah Al-Muntahiyah Bi Al-Tamlik adalah akad sewa-menyewa yang berakhir dengan kepemilikan penyewa atas aset yang disewa, baik melalui jual beli maupun hibah, sesuai kesepakatan di awal akad.",
  source: "Fatwa DSN-MUI No. 27/DSN-MUI/III/2002 tentang Al-Ijarah Al-Muntahiyah Bi Al-Tamlik",
  scholar: "Dewan Syariah Nasional MUI",
};
const hireworkVerse: ShariaCitation = {
  id: "cit-022b",
  type: "quran",
  arabicText: "إِنَّ خَيْرَ مَنِ اسْتَأْجَرْتَ الْقَوِيُّ الْأَمِينُ",
  translation: "Sesungguhnya orang yang paling baik yang kamu ambil untuk bekerja (pada kita) ialah orang yang kuat lagi dapat dipercaya.",
  source: "QS Al-Qasas: 26",
};
const ijarahDefinFatwa: ShariaCitation = {
  id: "cit-022c",
  type: "fatwa",
  arabicText: "الْإِجَارَةُ عَقْدٌ عَلَى الْمَنَافِعِ بِعِوَضٍ مَعْلُومٍ",
  translation: "Ijarah adalah akad atas manfaat (hak guna) dengan imbalan yang diketahui.",
  source: "Fatwa DSN-MUI No. 09/DSN-MUI/IV/2000 tentang Pembiayaan Ijarah",
  scholar: "Dewan Syariah Nasional MUI",
};
const zakatTakingVerse: ShariaCitation = {
  id: "cit-023",
  type: "quran",
  arabicText: "خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا وَصَلِّ عَلَيْهِمْ",
  translation: "Ambillah zakat dari harta mereka, guna membersihkan dan menyucikan mereka, dan doakanlah mereka.",
  source: "QS At-Tawbah: 103",
};
const goodEarningsVerse: ShariaCitation = {
  id: "cit-023b",
  type: "quran",
  arabicText: "يَا أَيُّهَا الَّذِينَ آمَنُوا أَنفِقُوا مِن طَيِّبَاتِ مَا كَسَبْتُمْ وَمِمَّا أَخْرَجْنَا لَكُم مِّنَ الْأَرْضِ",
  translation: "Wahai orang-orang yang beriman! Infakkanlah sebagian dari hasil usahamu yang baik-baik dan sebagian dari apa yang Kami keluarkan dari bumi untukmu.",
  source: "QS Al-Baqarah: 267",
};
const urudhTijarahFatwa: ShariaCitation = {
  id: "cit-023c",
  type: "fatwa",
  arabicText: "عُرُوضُ التِّجَارَةِ تَجِبُ فِيهَا الزَّكَاةُ إِذَا بَلَغَتِ النِّصَابَ وَحَالَ عَلَيْهَا الْحَوْلُ",
  translation: "Urudh at-tijarah (barang dagangan) wajib dizakati apabila nilainya mencapai nisab dan telah berlalu satu haul, dengan kadar zakat 2,5% dari nilai pasar.",
  source: "Majma' Al-Fiqh Al-Islami — Resolusi No. 3 (1986) tentang Zakat Urudh At-Tijarah",
  scholar: "Akademi Fiqh Islam OKI",
};
const equalGiftsHadith: ShariaCitation = {
  id: "cit-024",
  type: "hadith",
  arabicText: "اتَّقُوا اللَّهَ وَاعْدِلُوا بَيْنَ أَوْلَادِكُمْ",
  translation: "Bertakwalah kepada Allah dan berlaku adillah di antara anak-anak kalian.",
  source: "HR. Bukhari No. 2587",
  narrator: "Nu'man bin Bashir",
};
const noInjusticeWitnessHadith: ShariaCitation = {
  id: "cit-024b",
  type: "hadith",
  arabicText: "لَا أَشْهَدُ عَلَى جَوْرٍ",
  translation: "Aku tidak akan menjadi saksi atas sebuah kezaliman.",
  source: "HR. Muslim No. 1623",
  narrator: "Nu'man bin Bashir",
};
const justiceVerse: ShariaCitation = {
  id: "cit-024c",
  type: "quran",
  arabicText: "يَا أَيُّهَا الَّذِينَ آمَنُوا كُونُوا قَوَّامِينَ بِالْقِسْطِ",
  translation: "Wahai orang-orang yang beriman! Jadilah kamu penegak keadilan.",
  source: "QS An-Nisa: 135",
};
const taawunVerse: ShariaCitation = {
  id: "cit-025",
  type: "quran",
  arabicText: "وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ وَلَا تَعَاوَنُوا عَلَى الْإِثْمِ وَالْعُدْوَانِ",
  translation: "Dan tolong-menolonglah kamu dalam (mengerjakan) kebajikan dan takwa, dan jangan tolong-menolong dalam berbuat dosa dan permusuhan.",
  source: "QS Al-Ma'idah: 2",
};
const takafulFatwa: ShariaCitation = {
  id: "cit-025b",
  type: "fatwa",
  arabicText: "التَّأْمِينُ التَّعَاوُنِيُّ هُوَ نِظَامٌ يَتَعَاوَنُ فِيهِ الْمُشْتَرِكُونَ عَلَى تَأْمِينِ بَعْضِهِمْ بَعْضًا مِنَ الأَخْطَارِ الَّتِي يَتَعَرَّضُونَ لَهَا",
  translation: "Takaful (asuransi syariah) adalah sistem tolong-menolong di antara para peserta untuk saling melindungi dari risiko yang mereka hadapi, melalui dana tabarru' yang dikelola secara amanah.",
  source: "Fatwa DSN-MUI No. 21/DSN-MUI/X/2001 tentang Pedoman Umum Asuransi Syariah",
  scholar: "Dewan Syariah Nasional MUI",
};
const oneBodyHadith: ShariaCitation = {
  id: "cit-025c",
  type: "hadith",
  arabicText: "مَثَلُ الْمُؤْمِنِينَ فِي تَوَادِّهِمْ وَتَرَاحُمِهِمْ وَتَعَاطُفِهِمْ مَثَلُ الْجَسَدِ إِذَا اشْتَكَى مِنْهُ عُضْوٌ تَدَاعَى لَهُ سَائِرُ الْجَسَدِ بِالسَّهَرِ وَالْحُمَّى",
  translation: "Perumpamaan orang-orang mukmin dalam hal kasih sayang, saling menyayangi, dan saling merasakan ibarat satu tubuh — apabila satu anggota tubuh mengadu sakit, seluruh tubuh ikut merasakan dengan tidak tidur dan demam.",
  source: "HR. Bukhari No. 6011 dan HR. Muslim No. 2586",
  narrator: "Nu'man bin Bashir",
};
const stockScreenFatwa: ShariaCitation = {
  id: "cit-026",
  type: "fatwa",
  arabicText: "يَجُوزُ شِرَاءُ أَسْهُمِ الشَّرِكَاتِ الَّتِي تَقُومُ بِأَنْشِطَةٍ مُبَاحَةٍ أَصَالَةً بِشَرْطِ أَلَّا تَتَجَاوَزَ نِسْبَةُ دُيُونِهَا الرِّبَوِيَّةِ 45% مِنْ مَجْمُوعِ أَصْوِلِهَا",
  translation: "Diperbolehkan membeli saham perusahaan yang bergerak dalam kegiatan yang mubah secara asal, dengan syarat rasio utang berbasis riba tidak melebihi 45% dari total asetnya.",
  source: "Fatwa DSN-MUI No. 80/DSN-MUI/III/2011 tentang Penerapan Prinsip Syariah dalam Mekanisme Perdagangan Efek Bersifat Ekuitas di Pasar Reguler Bursa Efek",
  scholar: "Dewan Syariah Nasional MUI",
};
const ribaProhibitionVerse: ShariaCitation = {
  id: "cit-026b",
  type: "quran",
  arabicText: "وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا",
  translation: "Dan Allah telah menghalalkan jual beli dan mengharamkan riba.",
  source: "QS Al-Baqarah: 275",
};
const halalHaramClearHadith: ShariaCitation = {
  id: "cit-026c",
  type: "hadith",
  arabicText: "إِنَّ الْحَلَالَ بَيِّنٌ وَإِنَّ الْحَرَامَ بَيِّنٌ وَبَيْنَهُمَا مُشْتَبِهَاتٌ لَا يَعْلَمُهُنَّ كَثِيرٌ مِنَ النَّاسِ",
  translation: "Sesungguhnya yang halal itu jelas dan yang haram itu jelas, dan di antara keduanya ada perkara-perkara yang samar yang tidak diketahui oleh kebanyakan orang.",
  source: "HR. Bukhari No. 52 dan HR. Muslim No. 1599",
  narrator: "Nu'man bin Bashir",
};
const gameAssetVerse: ShariaCitation = {
  id: "cit-027",
  type: "quran",
  arabicText: "يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَأْكُلُوا أَمْوَالَكُمْ بَيْنَكُمْ بِالْبَاطِلِ إِلَّا أَن تَكُونَ تِجَارَةً عَن تَرَاضٍ مِّنكُمْ",
  translation: "Wahai orang-orang yang beriman! Janganlah kamu saling memakan harta sesamamu dengan cara yang batil, kecuali dalam perdagangan yang berlaku atas dasar suka sama suka.",
  source: "QS An-Nisa: 29",
};
const honestTraderHadith: ShariaCitation = {
  id: "cit-027b",
  type: "hadith",
  arabicText: "التَّاجِرُ الصَّدُوقُ الْأَمِينُ مَعَ النَّبِيِّينَ وَالصِّدِّيقِينَ وَالشُّهَدَاءِ",
  translation: "Pedagang yang jujur dan amanah akan bersama para nabi, orang-orang yang jujur, dan para syuhada.",
  source: "HR. Tirmidzi No. 1209",
  narrator: "Abu Sa'id al-Khudri",
};
const ibahahKaidah: ShariaCitation = {
  id: "cit-027c",
  type: "fatwa",
  arabicText: "الْأَصْلُ فِي الْمُعَامَلَاتِ الْإِبَاحَةُ إِلَّا مَا دَلَّ الدَّلِيلُ عَلَى تَحْرِيمِهِ",
  translation: "Hukum asal dalam muamalah adalah boleh, kecuali ada dalil yang mengharamkannya.",
  source: "Kaidah Fiqhiyah — Al-Ashlu Fil Muamalati Al-Ibahah",
  scholar: "Imam Izzuddin bin Abdissalam",
};
const cwlsFatwa: ShariaCitation = {
  id: "cit-028",
  type: "fatwa",
  arabicText: "الصُّكُوكُ الْمَرْتَبِطَةُ بِالْوَقْفِ النَّقْدِيِّ هِيَ أَدَاةٌ مَالِيَّةٌ إِسْلَامِيَّةٌ تَجْمَعُ بَيْنَ مُزَايَا الْوَقْفِ النَّقْدِيِّ وَالسُّكُوكِ الْإِسْلَامِيَّة",
  translation: "Cash Waqf Linked Sukuk (CWLS) adalah instrumen keuangan Islam yang menggabungkan keunggulan wakaf uang dan sukuk syariah, di mana pokok wakaf diinvestasikan ke sukuk dan imbal hasilnya disalurkan untuk program sosial yang ditetapkan nazhir.",
  source: "Fatwa DSN-MUI No. 131/DSN-MUI/X/2019 tentang Skema Pembiayaan Musyarakah Mutanaqisah untuk Sukuk yang Berbasis Wakaf",
  scholar: "Dewan Syariah Nasional MUI",
};
const sadaqahJariyahHadith: ShariaCitation = {
  id: "cit-028b",
  type: "hadith",
  arabicText: "إِذَا مَاتَ الْإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلَّا مِنْ ثَلَاثَةٍ: إِلَّا مِنْ صَدَقَةٍ جَارِيَةٍ أَوْ عِلْمٍ يُنْتَفَعُ بِهِ أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ",
  translation: "Apabila manusia meninggal dunia, terputuslah amalnya kecuali tiga hal: sedekah jariyah, ilmu yang bermanfaat, dan anak shalih yang mendoakannya.",
  source: "HR. Muslim No. 1631",
  narrator: "Abu Hurairah",
};
const seedGrowthVerse: ShariaCitation = {
  id: "cit-028c",
  type: "quran",
  arabicText: "مَّثَلُ الَّذِينَ يُنفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنبَتَتْ سَبْعَ سَنَابِلَ فِي كُلِّ سُنبُلَةٍ مِّائَةُ حَبَّةٍ",
  translation: "Perumpamaan orang-orang yang menginfakkan hartanya di jalan Allah seperti sebutir biji yang menumbuhkan tujuh tangkai, pada setiap tangkai ada seratus biji.",
  source: "QS Al-Baqarah: 261",
};


// ── Citations for Art-031 to Art-032 ─────────────────────────────────────
const workerWageHadith: ShariaCitation = {
  id: "cit-029",
  type: "hadith",
  arabicText: "أَعْطُوا الْأَجِيرَ أَجْرَهُ قَبْلَ أَنْ يَجِفَّ عَرَقُهُ",
  translation: "Berikanlah kepada pekerja upahnya sebelum keringatnya kering.",
  source: "HR. Ibnu Majah No. 2443",
  narrator: "Abdullah bin Umar",
};
const honestTradeVerse2: ShariaCitation = {
  id: "cit-029b",
  type: "quran",
  arabicText: "يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَأْكُلُوا أَمْوَالَكُمْ بَيْنَكُمْ بِالْبَاطِلِ إِلَّا أَن تَكُونَ تِجَارَةً عَن تَرَاضٍ مِّنكُمْ",
  translation: "Wahai orang-orang yang beriman! Janganlah kamu saling memakan harta sesamamu dengan cara yang batil, kecuali dalam perdagangan yang berlaku atas dasar suka sama suka di antara kamu.",
  source: "QS An-Nisa: 29",
};
const samsarahKaidah: ShariaCitation = {
  id: "cit-029c",
  type: "fatwa",
  arabicText: "السِّمْسَارُ هُوَ الَّذِي يَدُلُّ عَلَى السِّلْعَةِ وَيُوَسِّطُ بَيْنَ الْبَائِعِ وَالْمُشْتَرِي وَيَأْخُذُ أُجْرَةً عَلَى ذَلِكَ وَهَذَا جَائِزٌ شَرْعًا",
  translation: "Samsarah (perantara dagang) adalah orang yang menunjukkan barang dan menjadi perantara antara penjual dan pembeli, mengambil upah atas jasanya — dan ini diperbolehkan secara syariah.",
  source: "Fatwa DSN-MUI No. 93/DSN-MUI/IV/2014 tentang Keagenan dan Samsarah dalam Bisnis Properti Syariah",
  scholar: "Dewan Syariah Nasional MUI",
};
const marginProhibFatwa: ShariaCitation = {
  id: "cit-030",
  type: "fatwa",
  arabicText: "يُحَرَّمُ عَلَى الْمُتَعَامِلِينَ فِي سُوقِ الْأَوْرَاقِ الْمَالِيَّةِ الشِّرَاءُ بِالْهَامِشِ لِمَا فِيهِ مِنَ الرِّبَا وَالْغَرَرِ الْفَاحِشِ",
  translation: "Dilarang bagi pelaku pasar efek melakukan transaksi margin (short selling maupun pembelian dengan dana pinjaman berbunga) karena mengandung unsur riba dan gharar yang berlebihan.",
  source: "Fatwa DSN-MUI No. 80/DSN-MUI/III/2011 tentang Penerapan Prinsip Syariah dalam Mekanisme Perdagangan Efek Bersifat Ekuitas di Pasar Reguler Bursa Efek",
  scholar: "Dewan Syariah Nasional MUI",
};
const ribaLeverageVerse: ShariaCitation = {
  id: "cit-030b",
  type: "quran",
  arabicText: "يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَذَرُوا مَا بَقِيَ مِنَ الرِّبَا إِن كُنتُم مُّؤْمِنِينَ",
  translation: "Wahai orang-orang yang beriman! Bertakwalah kepada Allah dan tinggalkan sisa riba (yang belum dipungut) jika kamu orang beriman.",
  source: "QS Al-Baqarah: 278",
};
const speculationGhararHadith: ShariaCitation = {
  id: "cit-030c",
  type: "hadith",
  arabicText: "نَهَى رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ عَنْ بَيْعِ الْغَرَرِ",
  translation: "Rasulullah SAW melarang jual beli yang mengandung gharar (ketidakpastian berlebihan).",
  source: "HR. Muslim No. 1513",
  narrator: "Abu Hurairah",
};

export const MOCK_ARTICLES: Article[] = [
  // ── INDEX 0 — DO NOT MUTATE ──────────────────────────────────────────
  {
    id: "art-001",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/featured-riba_6132914a.png",
    title: "Bahaya Riba dalam Pinjaman Online (Pinjol)",
    slug: "bahaya-riba-pinjaman-online-pinjol",
    chapter: "riba",
    summary: "Di era digital, praktik riba hadir dalam wajah baru bernama pinjaman online. Bunga harian yang mencekik, denda berganda, hingga teror penagihan menjadi wajah kelam industri yang tidak diawasi syariah.",
    content: "Pinjaman online (Pinjol) telah berkembang pesat di Indonesia. Di balik kemudahannya, mayoritas Pinjol beroperasi dengan sistem bunga (interest) yang jelas termasuk kategori riba nasi'ah.\n\nApa bedanya dengan bank konvensional biasa? Pinjol yang tidak terdaftar OJK bahkan lebih berbahaya: bunga bisa mencapai 1–2% per hari, artinya 365–730% per tahun. Bayangkan meminjam Rp1 juta, sebulan kemudian menjadi Rp1,3 juta, lalu terus berlipat jika tidak sanggup bayar.\n\nBagaimana Islam memandang ini?\n\nIslam dengan tegas mengharamkan setiap tambahan atas pokok pinjaman yang disyaratkan. Tidak ada bedanya apakah itu disebut 'bunga', 'biaya layanan', atau 'admin fee' — selama ada kelebihan yang wajib dibayar atas pokok utang, itulah riba.\n\nAlternatif syariah yang tersedia:\n\n1. Koperasi Syariah — Pengelolaan dana berbasis bagi hasil, bukan bunga.\n2. BMT (Baitul Maal wa Tamwil) — Lembaga keuangan mikro syariah dengan akad qardh atau murabahah.\n3. Pinjaman Keluarga/Komunitas — Islam sangat menganjurkan qardh hasan (pinjaman tanpa bunga) sebagai bentuk ibadah sosial.\n4. Fintech Syariah — Platform yang sudah terdaftar dan diawasi DSN-MUI dengan akad wakalah bil ujrah.",
    citations: [ribaVerse, ribaHadith, ribaWarningVerse],
    tags: ["riba", "pinjol", "fintech", "haram", "bunga"],
    readTime: 9,
    publishedAt: "2024-01-10",
    author: "Tim Redaksi Sakifi",
    featured: false,
  },
  // ── INDEX 1 — DO NOT MUTATE ──────────────────────────────────────────
  {
    id: "art-002",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/featured-contract_d775af7c.png",
    title: "Mengenal Akad Mudharabah secara Mendalam",
    slug: "mengenal-akad-mudharabah-mendalam",
    chapter: "islamic-banking",
    summary: "Mudharabah adalah salah satu pilar terpenting dalam keuangan syariah. Akad bagi hasil ini menjadi dasar deposito syariah, investasi, hingga pembiayaan modal kerja.",
    content: "Mudharabah (المضاربة) adalah akad kerja sama usaha antara dua pihak: pemilik modal (shahibul maal) yang menyediakan seluruh modal, dan pengelola (mudharib) yang menyumbangkan keahlian dan tenaga.\n\nKeuntungan dibagi sesuai nisbah yang disepakati bersama di awal akad, misalnya 60% untuk mudharib dan 40% untuk shahibul maal. Jika terjadi kerugian bukan karena kelalaian mudharib, maka kerugian ditanggung oleh shahibul maal sepenuhnya.\n\nDua Jenis Utama Mudharabah:\n\n1. Mudharabah Mutlaqah — Pengelola bebas mengelola modal di bidang usaha apa pun yang halal tanpa pembatasan dari pemilik modal.\n\n2. Mudharabah Muqayyadah — Pengelola dibatasi pada jenis usaha, lokasi, atau kondisi tertentu yang ditetapkan pemilik modal.\n\nImplementasi Modern:\n\nBank syariah menerapkan mudharabah dalam dua posisi: (a) ketika menghimpun dana nasabah — bank sebagai mudharib, nasabah sebagai shahibul maal; (b) ketika menyalurkan pembiayaan — bank sebagai shahibul maal, nasabah pengusaha sebagai mudharib.\n\nPerbedaan dengan Deposito Konvensional:\n\nDeposito konvensional menjanjikan bunga tetap tanpa peduli untung-rugi bank. Mudharabah sejati berbagi keuntungan nyata — jika bank rugi, nisbah bagi hasil nasabah pun turun. Inilah keadilan ekonomi Islam.",
    citations: [mudharabahHadith, mudharabahFatwa],
    tags: ["mudharabah", "bagi hasil", "perbankan syariah", "investasi", "deposito"],
    readTime: 10,
    publishedAt: "2024-01-18",
    author: "Ustadz Hasan Bashri",
    featured: false,
  },
  // ── INDEX 2 — UNIQUE COVER ───────────────────────────────────────────
  {
    id: "art-003",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-zakat-saham_eef2d014.png",
    title: "Zakat Saham dan Investasi Modern",
    slug: "zakat-saham-investasi-modern",
    chapter: "zakat-wakaf",
    summary: "Seiring berkembangnya pasar modal syariah, pertanyaan tentang zakat saham menjadi semakin relevan. Bagaimana cara menghitung nisab dan haul untuk portofolio investasi?",
    content: "Saham merupakan instrumen investasi yang relatif baru dalam sejarah Islam, namun para ulama kontemporer telah memberikan panduan yang jelas mengenai zakatnya.\n\nApakah Saham Wajib Dizakati?\n\nJawaban mayoritas ulama kontemporer termasuk DSN-MUI: ya, saham syariah yang dimiliki selama satu haul (tahun) dan nilainya melampaui nisab wajib dizakati.\n\nDua Pendekatan Perhitungan:\n\n1. Pendekatan Aset Bersih (Net Asset) — Zakat dihitung dari nilai aset bersih perusahaan yang diatribusikan pada saham yang dimiliki.\n\n2. Pendekatan Nilai Pasar (Market Value) — Zakat dihitung dari total nilai pasar saham yang dimiliki pada akhir haul.\n\nContoh Perhitungan:\n\nMisalkan Anda memiliki 10.000 lembar saham dengan harga Rp4.500/lembar. Total nilai = Rp45.000.000. Asumsi nisab 85 gram emas, harga emas Rp1.000.000/gram, maka nisab = Rp85.000.000. Karena Rp45 juta di bawah nisab, tidak wajib zakat tahun ini.\n\nJika nilai saham Anda Rp100.000.000, maka zakat = 2,5% x Rp100.000.000 = Rp2.500.000.\n\nSaham Campuran (Mixed Stocks):\n\nUntuk saham yang terdaftar dalam DES (Daftar Efek Syariah), ulama menggunakan metode purifikasi (tashfiyah) untuk memisahkan bagian yang tidak halal sebelum menghitung zakat.",
    citations: [zakatVerse, zakatGoldVerse],
    tags: ["zakat", "saham", "investasi", "pasar modal", "nisab"],
    readTime: 11,
    publishedAt: "2024-02-05",
    author: "Dr. Mahmud Arafah",
    featured: false,
  },
  // ── INDEX 3 ──────────────────────────────────────────────────────────
  {
    id: "art-004",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-gharar-fog_0696713b.png",
    title: "Gharar: Ketidakpastian yang Dilarang Islam",
    slug: "gharar-ketidakpastian-dilarang-islam",
    chapter: "gharar-maysir",
    summary: "Gharar adalah unsur ketidakpastian berlebihan dalam sebuah transaksi. Dari asuransi konvensional hingga kontrak berjangka spekulatif, gharar hadir dalam banyak produk keuangan modern.",
    content: "Gharar (الغرر) secara harfiah berarti bahaya, risiko, atau penipuan. Dalam terminologi fiqh, gharar merujuk pada ketidakpastian yang melekat dalam suatu akad sehingga salah satu pihak berpotensi mengalami kerugian besar.\n\nTiga Kategori Gharar:\n\n1. Gharar Fahish (Besar/Fatal) — Ketidakpastian yang langsung membatalkan akad. Contoh: menjual ikan yang masih di laut, atau menjual barang yang tidak ada.\n\n2. Gharar Yasir (Ringan) — Ketidakpastian kecil yang tidak terhindarkan dan dimaafkan syariah. Contoh: membeli apel tanpa mengupas kulitnya terlebih dahulu.\n\n3. Gharar Mutawassith (Sedang) — Ulama berbeda pendapat; bergantung konteks dan kebiasaan masyarakat.\n\nContoh Gharar dalam Produk Modern:\n\nAsuransi Konvensional — Premi dibayar, namun tidak diketahui kapan dan apakah klaim akan diterima. Ini termasuk gharar fahish.\n\nKontrak Futures Spekulatif — Membeli komoditas untuk diserahkan di masa depan tanpa underlying asset yang nyata mengandung gharar karena barang belum tentu ada.\n\nSolusi Islam:\n\nIslam tidak melarang risiko bisnis secara umum. Yang dilarang adalah ketidakpastian yang struktural dalam akad itu sendiri, berpotensi memunculkan perselisihan.",
    citations: [ghararVerse, ghararHadith],
    tags: ["gharar", "ketidakpastian", "asuransi", "futures", "spekulasi"],
    readTime: 8,
    publishedAt: "2024-02-20",
    author: "Dr. Mahmud Arafah",
    featured: false,
  },
  // ── INDEX 4 ──────────────────────────────────────────────────────────
  {
    id: "art-005",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-murabahah-house_e4480270.png",
    title: "Murabahah vs Kredit Konvensional: Apa Bedanya?",
    slug: "murabahah-vs-kredit-konvensional",
    chapter: "fiqh-muamalah",
    summary: "Banyak yang menganggap murabahah dan kredit berbunga adalah hal yang sama. Padahal keduanya berbeda secara fundamental dari sisi akad, risiko, dan implikasi syariah.",
    content: "Pertanyaan ini sangat sering muncul: 'Bukankah cicilan murabahah sama saja dengan kredit berbunga? Sama-sama bayar lebih dari harga aslinya?'\n\nJawaban singkatnya: tidak sama, meskipun angsurannya bisa mirip secara nominal.\n\nPerbedaan Fundamental:\n\nDalam kredit konvensional, akadnya adalah hutang-piutang uang. Bank meminjamkan uang, Anda wajib mengembalikan pokok plus bunga. Jika Anda terlambat, bunga terus berjalan — itulah riba nasi'ah.\n\nDalam murabahah, akadnya adalah jual beli barang. Bank terlebih dahulu MEMBELI barang yang Anda inginkan, lalu menjualnya kepada Anda dengan harga yang sudah disepakati (termasuk margin). Harga final ini TETAP dan tidak berubah meski Anda terlambat bayar.\n\nPerbandingan Praktis:\n\nObjek Akad — Murabahah: Barang nyata; Kredit: Uang. Kelebihan Harga — Murabahah: Margin jual beli (halal); Kredit: Bunga (riba, haram). Harga — Murabahah: Tetap; Kredit: Bisa floating. Risiko Bank — Murabahah: Menanggung risiko barang sebelum diserahkan; Kredit: Tidak ada risiko barang.\n\nMengapa Harganya Bisa Sama?\n\nKarena margin murabahah wajar dihitung dengan mempertimbangkan nilai waktu uang dan risiko. Namun perbedaannya bukan di angka — melainkan di akad dan struktur hukumnya.",
    citations: [ribaVerse, ghararVerse],
    tags: ["murabahah", "kredit", "jual beli", "pembiayaan", "KPR"],
    readTime: 9,
    publishedAt: "2024-03-01",
    author: "Tim Redaksi Sakifi",
    featured: false,
  },
  // ── INDEX 5 ──────────────────────────────────────────────────────────
  {
    id: "art-006",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-crypto-digital_90c3f30c.png",
    title: "Crypto & NFT dalam Pandangan Islam",
    slug: "crypto-nft-pandangan-islam",
    chapter: "pasar-modal-syariah",
    summary: "Bitcoin, Ethereum, dan NFT menjadi topik hangat di kalangan ulama. Apakah aset digital ini halal untuk diperdagangkan? Jawaban tergantung pada fungsi dan cara penggunaannya.",
    content: "Aset kripto telah menjadi fenomena global. Namun hukumnya dalam Islam masih diperdebatkan karena sifatnya yang sangat baru dan kompleks.\n\nPendapat Ulama yang Mengharamkan:\n\nSebagian ulama berpendapat kripto haram karena: (1) tidak memiliki underlying asset yang nyata, (2) harganya sangat fluktuatif sehingga mengandung gharar fahish, (3) mayoritas penggunaannya bersifat spekulatif/maysir, dan (4) sering digunakan untuk aktivitas haram.\n\nPendapat Ulama yang Membolehkan dengan Syarat:\n\nSebagian ulama membolehkan dengan syarat: (1) digunakan sebagai alat tukar, bukan spekulasi; (2) tidak mengandung riba; (3) tidak digunakan untuk tujuan haram.\n\nPosisi DSN-MUI (Fatwa No. 116/DSN-MUI/IX/2017):\n\nKripto tidak diperbolehkan sebagai mata uang di Indonesia. Namun sebagai 'aset komoditas', DSN-MUI dalam beberapa forum menyatakan boleh diperdagangkan dengan syarat memenuhi ketentuan komoditas syariah: ada underlying, tidak spekulatif murni, dan bebas dari riba/gharar/maysir.\n\nKesimpulan Praktis:\n\nJika ingin berinvestasi di kripto: pilih exchange yang transparan, hindari leverage/margin trading, jangan bersifat gambling murni, dan pertimbangkan hanya kripto yang memiliki use-case nyata.",
    citations: [cryptoFatwa, ghararVerse, ghararHadith],
    tags: ["kripto", "bitcoin", "NFT", "investasi digital", "fatwa"],
    readTime: 12,
    publishedAt: "2024-03-15",
    author: "Dr. Mahmud Arafah",
    featured: false,
  },
  // ── INDEX 6 ──────────────────────────────────────────────────────────
  {
    id: "art-007",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-mlm-network_9b2e2721.png",
    title: "Multi-Level Marketing dalam Timbangan Syariah",
    slug: "mlm-multi-level-marketing-syariah",
    chapter: "gharar-maysir",
    summary: "MLM hadir dalam berbagai wajah. Ada yang murni menjual produk berkualitas, ada yang hanya merekrut tanpa produk nyata (money game). Islam membedakan keduanya dengan tegas.",
    content: "Multi-Level Marketing (MLM) atau pemasaran jaringan telah menjadi salah satu model bisnis paling kontroversial dalam Islam. Fatwa MUI No. 75 Tahun 2009 telah memberikan panduan yang cukup lengkap.\n\nMLM yang Diperbolehkan (Syariah MLM):\n\n1. Produk nyata dan halal — Bukan sekadar 'membership' atau 'paket joinan', tapi produk atau layanan yang memiliki nilai guna riil.\n\n2. Komisi dari penjualan produk, bukan dari rekrutmen — Jika keuntungan utama berasal dari merekrut anggota baru (bukan menjual produk), ini termasuk money game.\n\n3. Tidak ada passive income dari downline tanpa kerja nyata — Sistem yang memberikan komisi berlapis hanya dari bergabungnya anggota baru adalah pyramid scheme, haram.\n\n4. Harga produk wajar — Jika harga produk jauh di atas harga pasar hanya untuk menutupi margin komisi, ini mengandung penipuan.\n\nTanda MLM Haram (Money Game/Pyramid Scheme):\n\n- Investasi dengan imbal hasil tetap dan pasti: ini riba.\n- Komisi terus mengalir dari rekrutmen, bukan penjualan produk nyata.\n- Produk tidak memiliki nilai guna sebenarnya, hanya kamuflase.\n- Sistem tidak bisa bertahan tanpa rekrutmen anggota baru terus-menerus.",
    citations: [mlmHadith, ghararVerse],
    tags: ["MLM", "multi-level", "money game", "pyramid", "halal"],
    readTime: 8,
    publishedAt: "2024-04-01",
    author: "Ustadz Hasan Bashri",
    featured: false,
  },
  // ── INDEX 7 ──────────────────────────────────────────────────────────
  {
    id: "art-008",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-wakaf-mosque_c48a1315.png",
    title: "Wakaf Produktif di Era Digital",
    slug: "wakaf-produktif-era-digital",
    chapter: "zakat-wakaf",
    summary: "Wakaf tidak lagi terbatas pada tanah dan masjid. Era digital memungkinkan wakaf uang, wakaf saham, bahkan wakaf aset digital untuk memberdayakan ekonomi umat secara luas.",
    content: "Wakaf (الوقف) adalah menahan pokok aset dan menyalurkan manfaatnya untuk kepentingan kebaikan secara permanen. Tradisi wakaf produktif sudah ada sejak zaman Umar bin Khattab yang mewakafkan tanahnya di Khaibar.\n\nWakaf Kontemporer yang Diperbolehkan:\n\n1. Wakaf Uang (Cash Waqf) — Ditetapkan DSN-MUI Fatwa No. 54/DSN-MUI/X/2006. Uang wakaf diinvestasikan dan hasil investasi disalurkan untuk kepentingan umat.\n\n2. Wakaf Saham — Mewakafkan kepemilikan saham di perusahaan halal. Dividen yang diterima menjadi manfaat wakaf.\n\n3. Wakaf Digital/Crowdfunding — Platform wakaf online memungkinkan wakaf dengan nominal sangat kecil.\n\n4. Wakaf Properti — Pokok tetap dipertahankan, hanya hasil sewa yang disalurkan.\n\nDampak Ekonomi Wakaf:\n\nBadan Wakaf Indonesia (BWI) mencatat potensi wakaf uang Indonesia mencapai Rp180 triliun per tahun, namun baru sekitar 1% yang terealisasi. Jika dioptimalkan, wakaf bisa membiayai pendidikan, kesehatan, dan infrastruktur umat secara mandiri.\n\nWakaf vs Donasi Biasa:\n\nPerbedaan utama: dalam donasi/sedekah, pokok habis digunakan. Dalam wakaf, pokok dipertahankan — hanya manfaatnya yang disalurkan. Ini membuatnya berkelanjutan dan jauh lebih berdampak jangka panjang.",
    citations: [waqfVerse, zakatVerse],
    tags: ["wakaf", "wakaf uang", "wakaf produktif", "digital", "BWI"],
    readTime: 10,
    publishedAt: "2024-04-15",
    author: "Tim Redaksi Sakifi",
    featured: false,
  },
  // ── INDEX 8 ──────────────────────────────────────────────────────────
  {
    id: "art-009",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-takaful-shield_a3152415.png",
    title: "Asuransi Syariah (Takaful): Beda dengan Asuransi Biasa",
    slug: "asuransi-syariah-takaful-beda",
    chapter: "asuransi-syariah",
    summary: "Takaful bukan sekadar asuransi konvensional 'berbaju syariah'. Ada perbedaan fundamental pada akad, pengelolaan dana, dan distribusi surplus yang membuatnya benar-benar berbeda.",
    content: "Takaful berasal dari kata kafala (menanggung). Model takaful sejati adalah peserta saling menanggung risiko satu sama lain — bukan mentransfer risiko ke perusahaan seperti asuransi konvensional.\n\nMasalah Utama Asuransi Konvensional dalam Islam:\n\n1. Gharar — Premi dibayar tapi tidak jelas kapan dan apakah manfaat akan diterima.\n2. Maysir — Unsur perjudian: bagi yang tidak pernah mengklaim, mereka 'kalah'.\n3. Riba — Investasi premi konvensional umumnya ke instrumen berbunga.\n\nBagaimana Takaful Mengatasi Ini:\n\nAkad tabarru' (sumbangan): Premi diperlakukan sebagai sumbangan sukarela ke dana kolektif peserta, bukan bayar ke perusahaan.\n\nDana peserta dan dana perusahaan dipisah secara ketat. Perusahaan hanya bertindak sebagai pengelola (wakil) dengan ujrah (fee) yang jelas.\n\nSurplus underwriting dikembalikan ke peserta atau disedekahkan, bukan menjadi keuntungan perusahaan.\n\nDana diinvestasikan ke instrumen halal saja (sukuk, deposito syariah, saham syariah).\n\nJenis Takaful di Indonesia:\n\n- Takaful Jiwa: Prudential Syariah, BNI Life Syariah, dll.\n- Takaful Umum: Asuransi Asei Syariah, Tugu Pratama Syariah, dll.\n- Takaful Kesehatan: program berbasis syariah yang semakin berkembang.",
    citations: [ghararVerse, ghararHadith],
    tags: ["takaful", "asuransi syariah", "gharar", "maysir", "riba"],
    readTime: 9,
    publishedAt: "2024-05-01",
    author: "Dr. Mahmud Arafah",
    featured: false,
  },
  // ── INDEX 9 ──────────────────────────────────────────────────────────
  {
    id: "art-010",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-zakat-mal-gold_40365783.png",
    title: "Zakat Mal: Panduan Lengkap Nisab, Haul, dan Cara Hitung",
    slug: "zakat-mal-panduan-lengkap",
    chapter: "zakat-wakaf",
    summary: "Zakat mal adalah kewajiban atas harta yang telah memenuhi nisab dan haul. Panduan lengkap ini membantu Anda menghitung zakat dari berbagai jenis harta dengan benar.",
    content: "Zakat mal (zakat harta) merupakan salah satu dari lima rukun Islam yang wajib ditunaikan oleh setiap muslim yang mampu.\n\nSyarat Wajib Zakat Mal:\n\n1. Islam dan merdeka.\n2. Kepemilikan penuh (al-milkut-tam).\n3. Harta berkembang (al-nama).\n4. Mencapai nisab — senilai 85 gram emas.\n5. Telah haul — dimiliki selama satu tahun Hijriyah penuh.\n6. Lebih dari kebutuhan pokok.\n\nJenis Harta yang Wajib Dizakati:\n\nEmas & Perak — Nisab 85 gram emas / 595 gram perak, haul 1 tahun, kadar 2,5%.\nUang Tunai & Tabungan — Setara nisab emas, haul 1 tahun, kadar 2,5%.\nHarta Dagang — Nilai inventori + piutang - hutang, kadar 2,5%.\nSaham — Nilai pasar akhir haul, kadar 2,5%.\n\nContoh Perhitungan:\n\nTotal aset: Tabungan Rp150 juta + saham Rp50 juta + emas 50 gram = Rp250 juta (asumsi emas Rp1 juta/gram). Hutang: Rp30 juta. Harta bersih: Rp220 juta. Nisab: 85 gram x Rp1 juta = Rp85 juta. Karena Rp220 juta > Rp85 juta, wajib zakat. Zakat = 2,5% x Rp220 juta = Rp5.500.000.",
    citations: [zakatVerse, zakatGoldVerse],
    tags: ["zakat mal", "nisab", "haul", "hitung zakat", "kewajiban"],
    readTime: 12,
    publishedAt: "2024-05-15",
    author: "Tim Redaksi Sakifi",
    featured: false,
  },
  // ── INDEX 10 — NEW ───────────────────────────────────────────────────
  {
    id: "art-011",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-musyarakah-partner_760436c1.png",
    title: "Akad Musyarakah: Kemitraan Usaha Berbasis Syariah",
    slug: "akad-musyarakah-kemitraan-usaha-syariah",
    chapter: "islamic-banking",
    summary: "Musyarakah adalah akad kemitraan di mana dua pihak atau lebih bergabung dalam suatu usaha dengan kontribusi modal bersama, berbagi keuntungan sesuai porsi modal, dan menanggung kerugian secara proporsional.",
    content: "Musyarakah (المشاركة) secara harfiah berarti persekutuan atau kemitraan. Dalam fiqh muamalah, musyarakah adalah kontrak di mana dua pihak atau lebih menggabungkan modal mereka untuk menjalankan suatu usaha, dengan keuntungan dibagi sesuai kesepakatan dan kerugian ditanggung sebanding dengan modal yang disetor.\n\nEmpat Jenis Musyarakah Klasik:\n\n1. Syirkah 'Inan — Persekutuan modal di mana masing-masing pihak berkontribusi modal dan berhak mengelola usaha. Ini adalah bentuk paling umum dan paling banyak diterapkan di perbankan syariah modern.\n\n2. Syirkah Mufawwadah — Persekutuan penuh di mana seluruh pihak memiliki modal, keuntungan, dan wewenang yang sama dan tidak terbatas. Ini lebih ketat syaratnya.\n\n3. Syirkah Abdan (Wujuh) — Persekutuan berdasarkan keahlian atau reputasi, tanpa modal uang, misalnya dua pengacara yang berbagi klien dan penghasilan.\n\n4. Syirkah Mudharabah — Sebenarnya ini adalah bentuk khusus di mana satu pihak hanya modal dan pihak lain hanya kerja (ini sudah dibahas di artikel Mudharabah).\n\nMusyarakah Mutanaqisah (Diminishing Partnership):\n\nIni adalah inovasi paling populer dalam pembiayaan properti syariah modern. Bank dan nasabah bersama-sama membeli properti. Secara bertahap, porsi kepemilikan bank 'berkurang' karena nasabah terus membeli bagian bank hingga akhirnya menjadi pemilik tunggal. Ini menggantikan KPR konvensional.\n\nContoh Aplikasi:\n\nBank memiliki 80% saham properti Rp1 miliar = Rp800 juta. Nasabah memiliki 20% = Rp200 juta. Setiap bulan nasabah membayar: (1) sewa atas porsi milik bank + (2) cicilan beli saham bank. Sewa turun setiap kali porsi bank berkurang. Tidak ada bunga — hanya sewa dan jual beli.",
    citations: [musyarakahVerse, musyarakahFatwa],
    tags: ["musyarakah", "kemitraan", "syirkah", "pembiayaan properti", "KPR syariah"],
    readTime: 11,
    publishedAt: "2024-06-01",
    author: "Tim Redaksi Sakifi",
    featured: false,
  },
  // ── INDEX 11 — NEW ───────────────────────────────────────────────────
  {
    id: "art-012",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-ijarah-keys_d512a38e.png",
    title: "Ijarah: Akad Sewa-Menyewa dalam Fikih Islam",
    slug: "ijarah-akad-sewa-menyewa-fikih-islam",
    chapter: "fiqh-muamalah",
    summary: "Ijarah adalah akad pemindahan hak guna atas suatu barang atau jasa dalam waktu tertentu melalui pembayaran sewa. Dasar hukumnya kuat dalam Al-Qur'an dan Sunnah, serta menjadi fondasi leasing syariah modern.",
    content: "Ijarah (الإجارة) berasal dari kata ajr yang berarti upah atau imbalan. Secara syariah, ijarah adalah akad pemindahan hak manfaat (bukan kepemilikan) atas suatu barang atau jasa dalam jangka waktu tertentu dengan pembayaran ujrah (upah/sewa).\n\nDua Kategori Ijarah:\n\n1. Ijarah 'Ayn (Sewa Barang) — Pemindahan hak guna atas barang fisik, seperti menyewa rumah, kendaraan, atau mesin. Penyewa (musta'jir) membayar sewa kepada pemilik (mu'ajjir).\n\n2. Ijarah Amal (Sewa Jasa/Upah) — Pemindahan hak atas jasa seseorang, seperti mempekerjakan dokter, arsitek, atau pekerja.\n\nIjarah Muntahiyyah bit-Tamlik (IMBT):\n\nIni adalah ijarah dengan opsi kepemilikan di akhir masa sewa, mirip leasing dengan hak opsi beli. Setelah masa sewa berakhir, nasabah dapat membeli aset dengan harga nominal atau dihibahkan. Ini berbeda dengan leasing konvensional karena:\n\n- Tidak ada unsur bunga pada angsuran sewa.\n- Kepemilikan dipindahkan melalui akad hibah atau jual beli terpisah, bukan otomatis.\n- Risiko kerusakan barang sebelum serah terima tetap pada pemilik (bank/perusahaan leasing).\n\nContoh Praktis — Leasing Motor Syariah:\n\nBank membeli motor seharga Rp20 juta. Bank menyewakan kepada nasabah Rp500.000/bulan selama 48 bulan = total Rp24 juta. Di akhir masa sewa, bank menghibahkan motor kepada nasabah. Tidak ada bunga — yang ada hanya ujrah (biaya sewa) yang wajar.",
    citations: [ijarahVerse, ijarahHadith, ijarahFatwa],
    tags: ["ijarah", "sewa", "leasing syariah", "IMBT", "upah"],
    readTime: 10,
    publishedAt: "2024-06-15",
    author: "Ustadz Hasan Bashri",
    featured: false,
  },
  // ── INDEX 12 — NEW ───────────────────────────────────────────────────
  {
    id: "art-013",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-sukuk-bond_d78466c0.png",
    title: "Sukuk: Obligasi Syariah Pengganti Obligasi Konvensional",
    slug: "sukuk-obligasi-syariah-pasar-modal",
    chapter: "pasar-modal-syariah",
    summary: "Sukuk adalah surat berharga syariah yang mewakili kepemilikan atas aset nyata, bukan sekadar klaim atas utang. Perbedaan mendasar ini membuat sukuk sepenuhnya bebas dari riba.",
    content: "Sukuk (صكوك) adalah bentuk jamak dari kata sakk yang berarti sertifikat atau dokumen. Berbeda dengan obligasi konvensional yang pada hakikatnya adalah instrumen utang (debt instrument), sukuk mewakili kepemilikan proporsional atas aset nyata, proyek, atau kegiatan investasi.\n\nMengapa Obligasi Konvensional Haram?\n\nObligasi konvensional bekerja seperti ini: investor 'meminjamkan' uang ke perusahaan/pemerintah, dan dijanjikan bunga tetap setiap tahun. Ini adalah riba yang jelas — kelebihan atas pokok pinjaman yang diperjanjikan.\n\nBagaimana Sukuk Berbeda?\n\nSukuk tidak mewakili klaim atas utang, melainkan kepemilikan atas aset underlying. Imbal hasil (return) bukan bunga, melainkan: (1) bagi hasil dari keuntungan aset (sukuk mudharabah/musyarakah), (2) sewa dari aset (sukuk ijarah), atau (3) margin dari jual beli (sukuk murabahah).\n\nJenis-Jenis Sukuk:\n\n1. Sukuk Ijarah — Paling umum di Indonesia. Investor memiliki bagian aset yang disewakan, menerima pendapatan sewa.\n2. Sukuk Mudharabah — Return berupa bagi hasil dari usaha yang dibiayai.\n3. Sukuk Musyarakah — Kepemilikan bersama atas proyek tertentu.\n4. Sukuk Negara (SBSN) — Dikeluarkan Pemerintah RI, diatur UU No. 19/2008.\n\nInvestasi Sukuk untuk Ritel:\n\nSaat ini pemerintah Indonesia menerbitkan Sukuk Ritel (SR) dan Sukuk Tabungan (ST) yang dapat dibeli mulai dari Rp1 juta oleh investor ritel. Ini alternatif halal dari deposito konvensional maupun obligasi biasa.",
    citations: [sukukVerse, sukukFatwa, sukukAAOIFI],
    tags: ["sukuk", "obligasi syariah", "SBSN", "pasar modal", "investasi"],
    readTime: 12,
    publishedAt: "2024-07-01",
    author: "Dr. Mahmud Arafah",
    featured: false,
  },
  // ── INDEX 13 — NEW ───────────────────────────────────────────────────
  {
    id: "art-014",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-hibah-gift_51ce2a35.png",
    title: "Hibah dalam Hukum Islam: Pemberian yang Mengikat",
    slug: "hibah-hukum-islam-pemberian-mengikat",
    chapter: "hibah-wasiat",
    summary: "Hibah adalah pemberian harta secara sukarela tanpa imbalan dari seseorang kepada orang lain semasa hidup pemberi. Islam menganjurkan hibah sebagai sarana mempererat kasih sayang dan menghindari perselisihan waris.",
    content: "Hibah (الهبة) adalah akad pemberian kepemilikan harta dari seseorang (wahib) kepada orang lain (mawhub lahu) tanpa ada imbalan, yang dilakukan semasa masih hidup. Hibah berbeda dari wasiat (diberikan setelah wafat) dan shadaqah (biasanya untuk fakir miskin dengan niat ibadah).\n\nRukun dan Syarat Hibah:\n\n1. Wahib (Pemberi) — Harus berakal, baligh, dan memiliki hak penuh atas harta yang dihibahkan.\n2. Mawhub Lahu (Penerima) — Siapa pun bisa menjadi penerima, termasuk non-muslim menurut pendapat mayoritas ulama.\n3. Mawhub (Harta yang Dihibahkan) — Harus nyata, dapat diserahkan, dan milik sah pemberi.\n4. Ijab dan Qabul — Serah terima yang jelas.\n\nApakah Hibah Bisa Dicabut?\n\nIni adalah pertanyaan penting. Secara umum, mencabut kembali hibah adalah makruh (tidak disukai), kecuali hibah dari orang tua kepada anak — dan bahkan itu pun sebaiknya tidak dicabut kecuali ada alasan kuat. Hadits Nabi mengibaratkan menarik kembali hibah seperti anjing yang muntah lalu memakannya kembali (HR. Bukhari No. 2589).\n\nHibah dalam Perencanaan Waris Modern:\n\nHibah sering digunakan sebagai instrumen legal untuk mengalihkan harta kepada ahli waris tertentu selagi masih hidup, guna menghindari potensi konflik waris. Namun para ulama mengingatkan agar hibah dilakukan secara adil kepada semua anak untuk mencegah kedengkian.\n\nHibah dalam Perbankan Syariah:\n\nBank syariah menggunakan akad hibah dalam beberapa produk, seperti memberikan bonus kepada nasabah tabungan (bukan bunga, melainkan hibah sukarela dari bank) sesuai Fatwa DSN-MUI No. 86.",
    citations: [hibahHadith, hibahVerse, hibahFatwa],
    tags: ["hibah", "pemberian", "harta", "perencanaan waris", "fiqh"],
    readTime: 9,
    publishedAt: "2024-07-15",
    author: "Ustadz Hasan Bashri",
    featured: false,
  },
  // ── INDEX 14 — NEW ───────────────────────────────────────────────────
  {
    id: "art-015",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-wasiat-will_55c0a80f.png",
    title: "Wasiat Syariah: Panduan Lengkap Membuat Surat Wasiat Islami",
    slug: "wasiat-syariah-panduan-surat-wasiat-islami",
    chapter: "hibah-wasiat",
    summary: "Wasiat adalah pesan seseorang kepada pihak lain untuk melaksanakan sesuatu setelah ia meninggal. Islam memiliki aturan khusus tentang wasiat — termasuk batas maksimal sepertiga harta dan larangan wasiat kepada ahli waris.",
    content: "Wasiat (الوصية) adalah pernyataan seseorang tentang apa yang harus dilakukan terhadap harta atau urusannya setelah ia meninggal dunia. Islam mengatur wasiat dengan sangat detail karena dampaknya yang besar terhadap keharmonisan keluarga.\n\nHukum Wasiat:\n\nWasiat hukumnya sunnah muakkadah (sangat dianjurkan) bagi siapa pun yang memiliki harta dan urusan yang perlu diselesaikan. Beberapa kondisi bahkan mewajibkannya, misalnya jika memiliki utang yang hanya diketahui oleh saksi tertentu.\n\nBatasan Wasiat — Aturan Sepertiga:\n\nBerdasarkan HR. Bukhari No. 2742 dan HR. Muslim No. 1628, wasiat hanya boleh diberikan maksimal sepertiga (1/3) dari total harta yang ditinggalkan. Tujuannya adalah melindungi hak ahli waris yang sudah ditetapkan Al-Qur'an.\n\nLarangan Wasiat kepada Ahli Waris:\n\nBerdasarkan hadits yang diriwayatkan Abu Dawud, Tirmidzi, dan Ibnu Majah — 'Tidak ada wasiat bagi ahli waris' (la wasiyyata li warith) — seseorang tidak boleh berwasiat kepada ahli warisnya yang sudah mendapat bagian dari harta waris. Kecuali jika seluruh ahli waris lain menyetujuinya setelah si pewaris meninggal.\n\nKomponen Surat Wasiat Syariah yang Baik:\n\n1. Pengakuan tauhid dan permohonan ampun.\n2. Daftar harta dan kejelasan kepemilikan.\n3. Daftar utang dan piutang.\n4. Pelaksanaan kewajiban agama yang tertunda (qadha puasa, haji, dll.).\n5. Wasiat harta maksimal 1/3 untuk pihak yang dituju.\n6. Penunjukan wali untuk anak yang masih di bawah umur.\n7. Penunjukan pelaksana wasiat (washi).",
    citations: [wasiatVerse, wasiatHadith, wasiatVerse2],
    tags: ["wasiat", "waris", "surat wasiat", "hukum Islam", "perencanaan"],
    readTime: 10,
    publishedAt: "2024-08-01",
    author: "Dr. Mahmud Arafah",
    featured: false,
  },
  // ── INDEX 15 — NEW ───────────────────────────────────────────────────
  {
    id: "art-016",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-forex-exchange_270f41e8.png",
    title: "Hukum Trading Forex dalam Pandangan Fikih Islam",
    slug: "hukum-trading-forex-fikih-islam",
    chapter: "pasar-modal-syariah",
    summary: "Trading forex (valuta asing) adalah salah satu aktivitas investasi yang paling diperdebatkan dalam Islam. Jawabannya bergantung pada jenis transaksi: apakah spot, forward, atau margin trading?",
    content: "Perdagangan valuta asing (forex/sharf) memiliki landasan hukum yang jelas dalam Islam. Namun praktik trading forex modern jauh lebih kompleks dari sekadar menukar uang di money changer.\n\nDasar Hukum Pertukaran Mata Uang:\n\nIslam membolehkan penukaran mata uang (sharf) dengan syarat: (1) dilakukan secara tunai (yadan bi yadin — tangan ke tangan), (2) jika berbeda jenis, boleh berbeda jumlah, (3) tidak ada unsur penundaan dari salah satu pihak.\n\nAnalisis Hukum Berbagai Jenis Trading Forex:\n\n1. Spot Trading (Serah Terima dalam 2 Hari Kerja) — Para ulama berbeda pendapat. Mayoritas ulama kontemporer membolehkan karena penyelesaian T+2 dianggap sama dengan 'tunai' dalam konteks perbankan modern. Ini sesuai Fatwa DSN-MUI No. 28.\n\n2. Forward Contract — Haram menurut mayoritas ulama karena penundaan penyerahan dari kedua sisi (ta'khir al-badalain). Ini termasuk bay' al-kali bil kali (jual beli hutang dengan hutang) yang dilarang.\n\n3. Margin/Leverage Trading — Haram karena melibatkan pinjaman berbunga dari broker. Seorang trader dengan modal Rp1 juta yang menggunakan leverage 1:100 berarti 'meminjam' Rp99 juta dari broker dengan biaya swap/overnight yang jelas ribawi.\n\n4. Options dan Derivatives Forex — Haram karena mengandung gharar fahish dan maysir.\n\nKesimpulan Praktis:\n\nJika Anda ingin melakukan pertukaran mata uang untuk keperluan riil (traveling, bisnis impor-ekspor) — halal. Jika untuk trading spekulatif dengan leverage — hindari. Cari platform yang menawarkan 'swap-free' atau 'Islamic account' yang bebas overnight interest.",
    citations: [forexHadith1, forexHadith2, forexFatwa],
    tags: ["forex", "valuta asing", "trading", "sharf", "swap"],
    readTime: 13,
    publishedAt: "2024-08-15",
    author: "Dr. Mahmud Arafah",
    featured: false,
  },
  // ── INDEX 16 — NEW ───────────────────────────────────────────────────
  {
    id: "art-017",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-reksadana-fund_71e1ea5c.png",
    title: "Reksa Dana Syariah: Investasi Kolektif yang Halal",
    slug: "reksa-dana-syariah-investasi-kolektif-halal",
    chapter: "pasar-modal-syariah",
    summary: "Reksa dana syariah adalah wadah kolektif yang menghimpun dana investor untuk dikelola manajer investasi secara syariah. Ini adalah instrumen investasi halal yang cocok bagi investor pemula.",
    content: "Reksa dana syariah (Islamic mutual fund) adalah instrumen investasi kolektif yang beroperasi sesuai prinsip syariah Islam. Uang investor dikumpulkan, lalu dikelola oleh manajer investasi (MI) profesional dan diinvestasikan ke portofolio efek yang memenuhi kriteria syariah.\n\nPerbedaan dengan Reksa Dana Konvensional:\n\n1. Screening portofolio — Efek yang dibeli hanya dari emiten yang memenuhi kriteria halal: tidak bergerak di bidang alkohol, perjudian, rokok, senjata, dan keuangan berbasis riba.\n\n2. Proses purifikasi — Jika ada pendapatan yang berasal dari aktivitas non-halal (walaupun kecil), harus dikeluarkan sebagai sedekah (tashfiyah).\n\n3. Dewan Pengawas Syariah — Setiap produk reksa dana syariah wajib memiliki DPS yang mengawasi kepatuhan syariah secara berkala.\n\n4. Tidak ada investasi ke obligasi konvensional — Portfolio hanya boleh mengandung sukuk, saham syariah, dan instrumen pasar uang syariah.\n\nJenis Reksa Dana Syariah:\n\n1. Reksa Dana Saham Syariah — Portfolio dominan saham dari DES (Daftar Efek Syariah). Risiko tinggi, potensi return tinggi.\n2. Reksa Dana Pendapatan Tetap Syariah — Dominan sukuk/obligasi syariah. Risiko lebih rendah.\n3. Reksa Dana Campuran Syariah — Kombinasi saham dan sukuk.\n4. Reksa Dana Pasar Uang Syariah — Paling rendah risiko, cocok untuk dana darurat.\n\nCara Memulai:\n\nMinimum investasi mulai Rp10.000 di beberapa platform seperti Bibit, Bareksa, atau aplikasi bank syariah. Pilih yang sudah terdaftar OJK dan memiliki label syariah resmi.",
    citations: [reksadanaVerse, reksadanaFatwa],
    tags: ["reksa dana syariah", "mutual fund", "investasi", "pasar modal", "DES"],
    readTime: 11,
    publishedAt: "2024-09-01",
    author: "Tim Redaksi Sakifi",
    featured: false,
  },
  // ── INDEX 17 — NEW ───────────────────────────────────────────────────
  {
    id: "art-018",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-zakat-salary_aa3d4a42.png",
    title: "Zakat Penghasilan (Profesi): Wajib bagi Karyawan dan Pengusaha",
    slug: "zakat-penghasilan-profesi-karyawan-pengusaha",
    chapter: "zakat-wakaf",
    summary: "Zakat profesi atau zakat penghasilan adalah kewajiban zakat atas pendapatan yang diperoleh dari pekerjaan, baik karyawan, wirausaha, maupun freelancer, yang telah mencapai nisab.",
    content: "Zakat penghasilan (zakat profesi) adalah konsep fikih kontemporer yang berkembang karena adanya jenis penghasilan baru yang tidak secara eksplisit disebutkan dalam kitab-kitab fikih klasik — yaitu gaji karyawan, honorarium profesional, dan keuntungan usaha yang diterima secara berkala.\n\nDasar Hukum:\n\nArgumen utama kewajiban zakat profesi bersandar pada QS Al-Baqarah: 267 yang menyebutkan 'hasil usahamu' (ma kasabtum) secara umum, termasuk hasil kerja profesi. Mayoritas ulama kontemporer, termasuk Syaikh Yusuf al-Qaradhawi dalam kitabnya Fiqh az-Zakat, menegaskan kewajiban ini.\n\nDua Metode Perhitungan:\n\n1. Metode Haul Penuh — Penghasilan dikumpulkan selama setahun. Jika total penghasilan setahun mencapai nisab (85 gram emas), barulah dizakati 2,5%.\n\n2. Metode Setiap Terima (Istinbath Langsung) — Zakat dikeluarkan setiap kali menerima penghasilan jika mencapai nisab, tanpa menunggu haul. Ini pendapat Syaikh al-Qaradhawi dan yang diadopsi Fatwa MUI No. 3/2003.\n\nNisab Zakat Profesi:\n\nSetara 85 gram emas per tahun, atau sekitar 653 kg beras per tahun. Berdasarkan harga emas tahun 2024 sekitar Rp1.050.000/gram, nisab = Rp89.250.000/tahun atau sekitar Rp7.437.500/bulan.\n\nContoh Praktis:\n\nGaji bersih (setelah pajak dan kebutuhan pokok) = Rp10.000.000/bulan. Karena melampaui nisab bulanan, zakat = 2,5% x Rp10.000.000 = Rp250.000/bulan. Banyak aplikasi zakat yang memudahkan pembayaran rutin ini.",
    citations: [zakatProfesiVerse, zakatProfesiFatwa, zakatVerse],
    tags: ["zakat profesi", "zakat penghasilan", "gaji", "karyawan", "nisab"],
    readTime: 10,
    publishedAt: "2024-09-15",
    author: "Tim Redaksi Sakifi",
    featured: false,
  },
  // ── INDEX 18 — NEW ───────────────────────────────────────────────────
  {
    id: "art-019",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-salam-harvest_d9d8808c.png",
    title: "Bay' Salam: Jual Beli Pesanan dalam Fikih Muamalah",
    slug: "bay-salam-jual-beli-pesanan-fikih-muamalah",
    chapter: "fiqh-muamalah",
    summary: "Bay' salam adalah akad jual beli di mana pembayaran dilakukan di muka secara tunai, sementara barang diserahkan kemudian pada waktu yang disepakati. Ini adalah bentuk kontrak pesanan yang diizinkan secara khusus oleh Nabi SAW.",
    content: "Bay' Salam (بيع السلم) atau sering disebut bay' salaf adalah akad jual beli di mana pembeli (rabb al-salam) membayar harga secara penuh di muka, dan penjual (muslam ilayhi) menyerahkan barang yang dipesan pada waktu yang telah disepakati.\n\nMengapa Salam Diizinkan?\n\nPada dasarnya, Islam melarang jual beli barang yang tidak ada (bay' ma'dum). Namun salam diizinkan secara khusus oleh Nabi SAW sebagai pengecualian (rukhshah) karena memiliki kemashlahatan besar — terutama bagi petani dan produsen yang membutuhkan modal di awal untuk berproduksi.\n\nSyarat Ketat Akad Salam:\n\n1. Pembayaran penuh di muka — Tidak boleh sebagian atau cicil.\n2. Barang harus dapat dijelaskan secara detail — Jenis, kualitas, ukuran, dan jumlah harus spesifik dan terukur.\n3. Waktu serah terima harus jelas — Minimal satu bulan ke depan menurut mayoritas ulama.\n4. Barang harus umumnya tersedia di pasaran saat jatuh tempo.\n5. Tempat serah terima harus disepakati.\n\nPerbedaan Salam dengan Istishna':\n\nSalam: Berlaku untuk barang yang diproduksi secara massal, pembayaran di muka penuh, tidak boleh dibatalkan sepihak.\nIstishna': Berlaku untuk barang yang dipesan/dibuat secara khusus (custom), pembayaran boleh dicicil, bisa dibatalkan dalam kondisi tertentu.\n\nAplikasi Modern:\n\nSalam kontemporer digunakan dalam pembiayaan pertanian (agricultural financing) di bank syariah. Bank membeli hasil panen petani di muka, petani mendapat modal untuk bercocok tanam. Ini menggantikan kredit modal kerja konvensional yang berbunga.",
    citations: [salamVerse, salamHadith, salamFatwa],
    tags: ["salam", "jual beli pesanan", "istishna", "pertanian", "pembiayaan"],
    readTime: 10,
    publishedAt: "2024-10-01",
    author: "Ustadz Hasan Bashri",
    featured: false,
  },
  // ── INDEX 19 — NEW ───────────────────────────────────────────────────
  {
    id: "art-020",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-qardh-hasan_770a9b2a.png",
    title: "Qardh Hasan: Pinjaman Kebaikan tanpa Bunga dalam Islam",
    slug: "qardh-hasan-pinjaman-kebaikan-tanpa-bunga",
    chapter: "fiqh-muamalah",
    summary: "Qardh hasan adalah pinjaman murni tanpa imbalan atau bunga apa pun — semata-mata sebagai bentuk tolong-menolong. Islam menempatkan qardh hasan sebagai salah satu amal terbaik dengan ganjaran berlipat ganda.",
    content: "Qardh Hasan (القرض الحسن) secara harfiah berarti 'pinjaman yang baik'. Dalam terminologi fiqh, qardh hasan adalah pinjaman yang diberikan semata-mata untuk membantu orang lain tanpa mengharapkan imbalan apa pun selain pengembalian pokok pinjaman.\n\nKedudukan Qardh Hasan dalam Islam:\n\nAl-Qur'an menyebut qardh hasan delapan kali, dan selalu dikaitkan dengan mendapatkan pahala berlipat dari Allah SWT. Ini menunjukkan betapa Islam memuliakan orang yang mau meminjamkan hartanya tanpa bunga.\n\nRukun dan Syarat Qardh:\n\n1. Muqridh (Pemberi Pinjaman) — Harus berakal, baligh, dan memiliki kebebasan atas hartanya.\n2. Muqtaridh (Peminjam) — Harus berakal dan baligh.\n3. Qardh (Harta yang Dipinjamkan) — Harus dapat diukur dan ditimbang.\n4. Ijab dan Qabul — Kesepakatan yang jelas.\n\nApa yang Dilarang dalam Qardh:\n\nKaidah fikih menyatakan: 'Setiap pinjaman yang mendatangkan manfaat (bagi pemberi pinjaman) adalah riba.' Oleh karena itu, dilarang:\n- Mensyaratkan bunga atau kompensasi apapun.\n- Mensyaratkan peminjam memberi hadiah tertentu sebelum atau sesudah meminjam.\n- Mensyaratkan penjaminan aset yang nilainya jauh melebihi jumlah pinjaman.\n\nQardh Hasan dalam Perbankan Syariah:\n\nBank syariah menawarkan qardh hasan dalam beberapa skema: (1) fasilitas darurat tanpa bunga untuk nasabah yang mengalami kesulitan, (2) pinjaman talangan haji (meskipun ini sekarang dibatasi oleh OJK), (3) kredit untuk UMKM mikro. Biaya administrasi riil diperbolehkan, namun tidak boleh berlipat atau dijadikan sumber keuntungan.\n\nPeran Sosial Qardh Hasan:\n\nQardh hasan adalah instrumen paling murni dalam keuangan Islam untuk mengentaskan kemiskinan — jauh lebih langsung dari zakat karena bisa digulirkan berkali-kali (revolving fund). Lembaga-lembaga seperti BMT, koperasi syariah, dan Baitul Maal mengelola dana qardh hasan untuk komunitas.",
    citations: [qardhVerse, qardhHadith, qardhFatwa],
    tags: ["qardh hasan", "pinjaman", "tanpa bunga", "tolong-menolong", "zakat"],
    readTime: 11,
    publishedAt: "2024-10-15",
    author: "Tim Redaksi Sakifi",
    featured: false,
  },
  // ── INDEX 20 — NEW ───────────────────────────────────────────────────
  {
    id: "art-021",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-adsense-digital_edb117aa.png",
    title: "Hukum Monetisasi Konten (AdSense) dan Hak Cipta Digital",
    slug: "hukum-monetisasi-konten-adsense-hak-cipta-digital",
    chapter: "fiqh-muamalah",
    summary: "Monetisasi konten melalui platform digital seperti iklan, sponsorship, dan lisensi karya kini menjadi sumber penghasilan jutaan orang. Islam memiliki pandangan jelas tentang hak kekayaan intelektual dan kehalalan penghasilan dari karya digital.",
    content: "Era digital telah melahirkan model penghasilan baru yang tidak pernah ada dalam kitab-kitab fiqh klasik: monetisasi konten. YouTuber, blogger, podcaster, dan kreator media sosial dapat menghasilkan pendapatan dari iklan, sponsorship, affiliate marketing, dan lisensi karya digital.\n\nLandasan Hukum Hak Cipta dalam Islam:\n\nIslam secara umum mengakui hak kekayaan intelektual (HKI) berdasarkan prinsip al-maslahah al-mursalah — kemaslahatan umum yang tidak secara eksplisit disebutkan dalam nash namun sejalan dengan tujuan syariah. Melindungi karya seseorang mendorong kreativitas, mengembangkan ilmu pengetahuan, dan mencegah pencurian intelektual yang merusak masyarakat.\n\nMUI dalam Fatwa No. 1/MUNAS VII/MUI/5/2005 menegaskan: Hak Kekayaan Intelektual adalah hak yang sah menurut syariah dan wajib dilindungi; pemiliknya berhak mendapatkan manfaat ekonomi dari karyanya.\n\nApakah Penghasilan AdSense Halal?\n\nPenghasilan dari iklan digital pada prinsipnya halal selama: (1) Konten yang dibuat tidak mengandung unsur haram (pornografi, perjudian, penipuan, dll.). (2) Produk/layanan yang diiklankan halal — kreator tidak memiliki kendali penuh atas semua iklan yang muncul secara otomatis, dan menurut mayoritas ulama ini dimaafkan selama kontennya sendiri halal. (3) Tidak ada unsur gharar berlebihan dalam sistem bagi hasil iklan.\n\nSponsorship dan Endorsement:\n\nMenerima bayaran untuk mempromosikan produk halal adalah wajar dan legal secara syariah, ini masuk kategori akad ijarah amal (menyewakan tenaga/keahlian). Namun mengendorse produk yang diragukan kehalalannya atau menipu konsumen adalah haram.\n\nHak Cipta dan Plagiarisme Digital:\n\nMenggunakan karya orang lain tanpa izin adalah bentuk ghasb (perampasan hak) yang dilarang Islam. Ini termasuk mengunduh software bajakan, menggunakan foto tanpa lisensi, atau mendistribusikan karya musik tanpa royalti.",
    citations: [hkiFatwa, muamalahWriteVerse, maqashidKaidah],
    tags: ["hak cipta", "adsense", "konten digital", "monetisasi", "HKI"],
    readTime: 10,
    publishedAt: "2024-11-01",
    author: "Tim Redaksi Sakifi",
    featured: false,
  },
  // ── INDEX 21 — NEW ───────────────────────────────────────────────────
  {
    id: "art-022",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-riba-fadhl-gold_07736bb6.png",
    title: "Membongkar Praktik Riba Fadhl dalam Tukar Tambah Gadget dan Emas",
    slug: "riba-fadhl-tukar-tambah-gadget-emas",
    chapter: "riba",
    summary: "Riba fadhl adalah riba yang terjadi dalam transaksi barter antar barang sejenis dengan kelebihan — bukan pinjaman. Praktik tukar tambah gadget, emas, dan komoditas ribawi lainnya sering mengandung jenis riba ini tanpa disadari.",
    content: "Kebanyakan orang memahami riba hanya dalam konteks pinjaman berbunga. Padahal Islam juga mengharamkan riba fadhl (رِبَا الْفَضْل) — riba dalam pertukaran barang sejenis dengan takaran yang tidak sama.\n\nApa itu Riba Fadhl?\n\nRiba fadhl terjadi ketika dua barang dari jenis yang sama (misalnya emas dengan emas, atau gandum dengan gandum) dipertukarkan dengan jumlah yang berbeda. Larangan ini didasarkan pada hadits shahih yang sangat jelas tentang enam komoditas ribawi.\n\nEnam Komoditas Ribawi (Al-Asnaf Al-Sittah):\n\nNabi SAW menyebutkan enam jenis komoditas yang wajib ditukar sama berat, sama takaran, dan tunai (yadan bi yadin): (1) Emas, (2) Perak, (3) Gandum (burr), (4) Jelai (sha'ir), (5) Kurma (tamr), (6) Garam (milh).\n\nBagaimana dengan Komoditas Modern?\n\nPara ulama mengqiyaskan (menganalogikan) komoditas modern dengan enam jenis di atas berdasarkan 'illah (alasan hukum) yang sama: (a) Mata uang = Emas/Perak (keduanya alat tukar); (b) Beras/jagung = Gandum/jelai (bahan pangan pokok).\n\nPraktik Tukar Tambah Gadget yang Bermasalah:\n\nSkema: iPhone lama + uang tambahan → iPhone baru. Ini bukan pertukaran barang sejenis (iPhone lama ≠ iPhone baru secara jenis), sehingga TIDAK termasuk riba fadhl. Hukumnya: boleh, selama tidak ada unsur penipuan kondisi barang.\n\nTukar Tambah Emas yang Bermasalah:\n\nSkema: Emas lama 10 gram → Toko emas memberikan emas baru 9,5 gram + keuntungan (atau emas baru 10 gram tapi dengan biaya 'ongkos ubah'). Ini HARAM karena pertukaran emas dengan emas dalam jumlah tidak sama, bahkan jika perbedaannya kecil.\n\nSolusi Syariah untuk Tukar Emas:\n\nLakukan dua transaksi terpisah: (1) Jual emas lama dengan harga pasar, terima uang tunai. (2) Beli emas baru dengan uang tersebut. Ini diperbolehkan karena pertukaran emas dengan uang (berbeda jenis), bukan emas dengan emas.",
    citations: [ribaFadhlHadith, ribaGoldHadith, halalHaramVerse],
    tags: ["riba fadhl", "tukar tambah", "emas", "gadget", "komoditas ribawi"],
    readTime: 11,
    publishedAt: "2024-11-05",
    author: "Dr. Mahmud Arafah",
    featured: false,
  },
  // ── INDEX 22 — NEW ───────────────────────────────────────────────────
  {
    id: "art-023",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-tiket-konser_56548149.png",
    title: "Skema Tiket Konser dan Sistem Pre-Order Berlebih: Syubhat & Gharar",
    slug: "tiket-konser-pre-order-syubhat-gharar",
    chapter: "gharar-maysir",
    summary: "Praktik scalping tiket konser, jastip, dan pre-order berlebih dengan harga premium mengandung unsur gharar dan maysir yang perlu ditelaah secara syariah. Kapan sebuah transaksi tiket dianggap sah dan kapan mengandung unsur terlarang?",
    content: "Musim konser artis internasional selalu diiringi fenomena scalping: membeli tiket hanya untuk dijual kembali dengan harga berlipat-lipat. Di sisi lain, sistem pre-order produk dengan down payment besar namun kepastian sangat minim juga menimbulkan pertanyaan fikih.\n\nMasalah Syariah dalam Scalping Tiket:\n\n1. Bay' Ma Laysa 'Indak (Menjual yang Tidak Dimiliki) — Jika seseorang menjual tiket sebelum tiket tersebut benar-benar dimilikinya (misalnya menjual slot antrian atau 'jasa beli' sebelum event dibuka), ini termasuk menjual barang yang belum dimiliki, yang dilarang Nabi SAW.\n\n2. Gharar Fahish — Jika tiket pre-order dijual dengan kepastian yang sangat rendah (misalnya 'kemungkinan dapat tiket 50%'), ketidakpastian ini terlalu tinggi dan masuk kategori gharar fahish.\n\n3. Ikhtikar (Penimbunan) — Membeli tiket dalam jumlah besar bukan untuk digunakan sendiri, melainkan untuk dimonopoli dan dijual dengan harga tinggi ketika langka, termasuk ihtikar yang dilarang Nabi SAW.\n\nBolehkah Reseller Tiket?\n\nMenjual tiket yang sudah benar-benar dimiliki dengan harga premium hukumnya diperdebatkan ulama. Jika tiket sudah secara fisik/digital ada di tangan penjual dan tidak ada unsur penipuan kondisi, mayoritas ulama membolehkan jual beli ini meskipun ada sebagian yang memakruhkannya karena dampak sosialnya.\n\nPre-Order Produk:\n\nPre-order yang sah harus memenuhi syarat akad salam: (1) Spesifikasi produk jelas dan terperinci; (2) Pembayaran penuh di muka atau sebagian dengan ketentuan jelas; (3) Waktu serah terima pasti. Pre-order dengan informasi minim, waktu tidak jelas, dan kemungkinan produk tidak jadi mengandung gharar yang tidak dapat dibenarkan.",
    citations: [ghararBanHadith, sellOwnedHadith, bathilTradingVerse],
    tags: ["tiket konser", "scalping", "pre-order", "gharar", "ihtikar"],
    readTime: 9,
    publishedAt: "2024-11-10",
    author: "Ustadz Hasan Bashri",
    featured: false,
  },
  // ── INDEX 23 — NEW ───────────────────────────────────────────────────
  {
    id: "art-024",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-imbt-lease_f291c4ad.png",
    title: "Perbedaan Akad IMBT (Ijarah Muntahiyah Bittamlik) vs Sewa Guna Usaha",
    slug: "imbt-ijarah-muntahiyah-bittamlik-vs-sewa-guna-usaha",
    chapter: "islamic-banking",
    summary: "IMBT adalah akad leasing syariah yang dirancang khusus untuk mengakomodasi kepemilikan aset di akhir masa sewa tanpa mengandung unsur bunga. Perbedaannya dengan sewa guna usaha konvensional terletak pada struktur akad dan perlakuan kepemilikan.",
    content: "Ijarah Muntahiyah Bittamlik (IMBT) — secara harfiah berarti 'sewa yang berakhir dengan kepemilikan' — adalah produk perbankan dan leasing syariah yang menggabungkan akad sewa (ijarah) dengan janji pengalihan kepemilikan (wa'd tamlik) di akhir periode.\n\nMengapa IMBT Berbeda dari Leasing Konvensional:\n\nDalam leasing konvensional, nasabah secara teknis 'meminjam uang' dari leasing company dan membayar cicilan + bunga. Ini adalah akad hutang berbunga (riba).\n\nDalam IMBT, perusahaan leasing/bank MEMBELI aset secara nyata terlebih dahulu, kemudian MENYEWAKAN aset tersebut kepada nasabah. Angsuran yang dibayar adalah ujrah (sewa) bukan cicilan hutang.\n\nDua Mekanisme Pengalihan di Akhir IMBT (sesuai Fatwa DSN-MUI No. 27):\n\n1. Janji Hibah (Wa'd Hibah) — Di akhir masa sewa, aset DIHIBAHKAN secara gratis kepada nasabah. Ini adalah cara paling umum di perbankan syariah Indonesia.\n\n2. Janji Jual Beli (Wa'd Ba'i) — Di akhir masa sewa, aset DIJUAL kepada nasabah dengan harga nominal yang sangat kecil (misalnya Rp1) atau harga pasar yang disepakati di awal.\n\nPerbedaan Penting vs Leasing Konvensional:\n\nKepemilikan selama periode sewa: Leasing Konvensional = secara hukum pada nasabah; IMBT = pada bank/lessor hingga akad pengalihan dilakukan.\n\nDenda keterlambatan: IMBT = denda masuk dana sosial, bukan pendapatan bank; Leasing Konvensional = denda menjadi pendapatan perusahaan (denda berupa bunga = riba).\n\nRisiko kerusakan: IMBT = ditanggung lessor (bank) jika bukan karena kelalaian nasabah; Leasing Konvensional = biasanya dibebankan ke nasabah seluruhnya.\n\nContoh Praktis — Pembiayaan Mobil Syariah:\n\nBank membeli mobil seharga Rp300 juta. Bank menyewakan kepada nasabah Rp6 juta/bulan selama 60 bulan = Rp360 juta total sewa. Di akhir periode, mobil dihibahkan kepada nasabah. Tidak ada bunga — yang ada hanya ujrah sewa senilai Rp60 juta sebagai kompensasi.",
    citations: [imbtFatwa, hireworkVerse, ijarahDefinFatwa],
    tags: ["IMBT", "ijarah", "leasing syariah", "sewa guna usaha", "kepemilikan"],
    readTime: 12,
    publishedAt: "2024-11-15",
    author: "Dr. Mahmud Arafah",
    featured: false,
  },
  // ── INDEX 24 — NEW ───────────────────────────────────────────────────
  {
    id: "art-025",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-zakat-crypto_eaa3ace1.png",
    title: "Zakat Cryptocurrency: Kapan dan Bagaimana Cara Menghitung Nisabnya?",
    slug: "zakat-cryptocurrency-nisab-cara-hitung",
    chapter: "zakat-wakaf",
    summary: "Aset kripto yang nilainya melampaui nisab dan dimiliki selama satu haul wajib dizakati sebagai zakat mal atas aset perdagangan. Panduan ini membantu Anda menghitung kewajiban zakat kripto secara akurat berdasarkan ijtihad ulama kontemporer.",
    content: "Pertanyaan 'apakah kripto wajib dizakati?' dijawab dengan tegas oleh mayoritas ulama kontemporer: ya, jika nilainya mencapai nisab dan telah dimiliki selama satu haul (tahun), wajib dizakati.\n\nLandasan Hukum:\n\nAyat QS At-Tawbah: 103 memerintahkan pengambilan zakat dari harta kaum beriman secara umum. QS Al-Baqarah: 267 menyebutkan 'dari hasil usahamu yang baik-baik' — ini mencakup keuntungan dari segala jenis aset yang menghasilkan pertambahan nilai.\n\nMenganalogikan Kripto dengan Urudh At-Tijarah:\n\nPara ulama menganalogikan kepemilikan kripto dengan urudh at-tijarah (barang dagangan), karena: (1) Kripto dimiliki dengan niat untuk diperjualbelikan/memperoleh keuntungan; (2) Nilainya terus berfluktuasi seperti komoditas dagang; (3) Tidak ada dalil yang secara eksplisit mengecualikannya dari kewajiban zakat.\n\nCara Menghitung Nisab Kripto:\n\nNisab mengacu pada nilai setara 85 gram emas. Langkah-langkah:\n\n1. Catat total nilai portofolio kripto (dalam IDR) pada tanggal haul (akhir tahun).\n2. Catat harga emas saat itu: misalnya Rp1.050.000/gram.\n3. Nisab = 85 gram x Rp1.050.000 = Rp89.250.000.\n4. Jika nilai portofolio > Rp89.250.000 dan sudah dimiliki 1 tahun, wajib zakat.\n5. Kadar zakat = 2,5% dari total nilai portofolio.\n\nContoh Konkret:\n\nPortofolio Bitcoin + Ethereum = Rp150.000.000 pada akhir haul. Nisab = Rp89.250.000. Karena Rp150 juta > Rp89,25 juta, wajib zakat. Zakat = 2,5% x Rp150.000.000 = Rp3.750.000.\n\nPerhatian Penting:\n\n- Gunakan nilai pasar pada akhir haul, bukan harga beli.\n- Kripto yang digunakan sebagai alat tukar (bukan investasi) diperlakukan seperti uang tunai.\n- Jika portofolio selalu berfluktuasi di bawah nisab, tidak wajib zakat.",
    citations: [zakatTakingVerse, goodEarningsVerse, urudhTijarahFatwa],
    tags: ["zakat kripto", "cryptocurrency", "bitcoin", "nisab", "zakat mal"],
    readTime: 11,
    publishedAt: "2024-11-20",
    author: "Tim Redaksi Sakifi",
    featured: false,
  },
  // ── INDEX 25 — NEW ───────────────────────────────────────────────────
  {
    id: "art-026",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-hibah-anak_e085591a.png",
    title: "Pemberian Hibah kepada Anak: Aturan Keadilan Menurut Fikih",
    slug: "hibah-kepada-anak-aturan-keadilan-fikih",
    chapter: "hibah-wasiat",
    summary: "Islam mewajibkan orang tua untuk berlaku adil ketika memberikan hibah atau hadiah kepada anak-anak mereka. Ketidakadilan dalam pemberian bukan hanya melanggar syariah, tetapi juga benih perselisihan waris di masa depan.",
    content: "Salah satu hadits paling terkenal dalam bab hibah adalah kisah Nu'man bin Bashir, di mana Rasulullah SAW menolak menjadi saksi atas pemberian yang tidak adil kepada anak-anak.\n\nHadits Nu'man bin Bashir — Dasar Wajibnya Keadilan:\n\nKisahnya: Bapak Nu'man bin Bashir (Bashir bin Sa'd) memberikan pemberian kepada anaknya Nu'man secara khusus. Ibunya meminta agar Rasulullah SAW menjadi saksi. Rasulullah bertanya: 'Apakah semua anakmu kamu beri seperti ini?' Bashir menjawab tidak. Rasulullah SAW bersabda: 'Kalau begitu carilah saksi selain aku,' atau dalam riwayat lain: 'Aku tidak akan menjadi saksi atas sebuah kezaliman.'\n\nDua Pendapat Ulama tentang Hukum Keadilan Hibah:\n\n1. Wajib (Mazhab Hambali dan sebagian Syafi'i) — Wajib memberikan hibah secara sama rata kepada semua anak. Ketidaksamaan adalah dosa.\n\n2. Sunnah Muakkadah (Jumhur/Mayoritas Ulama) — Keadilan dalam hibah sangat dianjurkan dan ketidakadilan makruh, namun hibah itu sendiri tetap sah secara hukum meskipun tidak merata.\n\nBolehkah Membedakan Berdasarkan Kebutuhan?\n\nSebagian ulama membolehkan perbedaan jika ada alasan yang sah: anak yang sedang sakit mendapat lebih banyak untuk biaya pengobatan, anak yang sedang kuliah mendapat lebih banyak untuk biaya pendidikan. Yang dilarang adalah perbedaan berbasis pilih kasih tanpa alasan.\n\nApakah Anak Perempuan Harus Diberi Sama dengan Anak Laki-laki?\n\nDalam hibah (berbeda dengan waris), mayoritas ulama mengatakan bahwa hibah harus SAMA antara laki-laki dan perempuan — berbeda dengan waris yang menggunakan sistem 2:1. Ini karena hibah bukan warisan; ia adalah pemberian atas kehendak bebas yang harus adil.",
    citations: [equalGiftsHadith, noInjusticeWitnessHadith, justiceVerse],
    tags: ["hibah anak", "keadilan", "pemberian", "waris", "orang tua"],
    readTime: 9,
    publishedAt: "2024-11-25",
    author: "Ustadz Hasan Bashri",
    featured: false,
  },
  // ── INDEX 26 — NEW ───────────────────────────────────────────────────
  {
    id: "art-027",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-tabarru-shield_748b3c2a.png",
    title: "Mekanisme Dana Tabarru' saat Terjadi Klaim Musibah",
    slug: "mekanisme-dana-tabarru-klaim-musibah",
    chapter: "asuransi-syariah",
    summary: "Ketika musibah terjadi dan peserta takaful mengajukan klaim, bagaimana mekanisme pembayaran dari dana tabarru' bekerja? Memahami alur klaim syariah membantu peserta mendapat hak mereka secara penuh dan transparan.",
    content: "Dana tabarru' adalah jantung dari sistem takaful. Berbeda dari premi konvensional yang menjadi aset perusahaan asuransi, tabarru' tetap menjadi milik kolektif seluruh peserta. Saat klaim terjadi, dana inilah yang digunakan untuk membantu sesama peserta yang tertimpa musibah.\n\nAlur Lengkap Mekanisme Klaim Tabarru':\n\n1. Pembayaran Kontribusi — Setiap peserta membayar kontribusi (bukan premi) yang terbagi: sebagian masuk dana tabarru', sebagian lagi sebagai ujrah (fee) pengelolaan untuk operator takaful.\n\n2. Investasi Dana Tabarru' — Operator takaful menginvestasikan dana tabarru' ke instrumen halal (sukuk, deposito syariah, saham syariah DES).\n\n3. Saat Musibah Terjadi — Peserta mengajukan klaim dengan melampirkan bukti musibah (surat keterangan kebakaran, kecelakaan, dsb.).\n\n4. Verifikasi Klaim — Tim adjuster takaful memverifikasi klaim. Tidak ada unsur spekulasi — klaim diajukan atas kerugian nyata.\n\n5. Pembayaran dari Dana Tabarru' — Klaim dibayar dari dana tabarru' kolektif, bukan dari modal perusahaan.\n\n6. Surplus Underwriting — Jika di akhir tahun dana tabarru' surplus (klaim lebih kecil dari kontribusi), surplus dibagikan kembali kepada peserta atau disedekahkan — sesuai kesepakatan di awal akad.\n\nPerbedaan Asuransi Konvensional vs Takaful saat Klaim:\n\nAsuransi Konvensional: Klaim diambil dari modal perusahaan; surplus menjadi keuntungan perusahaan. Takaful: Klaim dari dana kolektif peserta; surplus dikembalikan ke peserta.\n\nKriteria Dana Tabarru' yang Sah menurut DSN-MUI:\n\n- Akad tabarru' harus terpisah dari akad tijarah (komersial).\n- Operator tidak boleh menggunakan dana tabarru' untuk kepentingan sendiri.\n- Laporan keuangan dana tabarru' harus terpisah dan transparan.",
    citations: [taawunVerse, takafulFatwa, oneBodyHadith],
    tags: ["tabarru", "takaful", "klaim", "asuransi syariah", "surplus"],
    readTime: 10,
    publishedAt: "2024-12-01",
    author: "Tim Redaksi Sakifi",
    featured: false,
  },
  // ── INDEX 27 — NEW ───────────────────────────────────────────────────
  {
    id: "art-028",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-stock-screening_0be50c28.png",
    title: "Skrining Saham Syariah: Mengenal Rasio Utang Berbasis Riba",
    slug: "skrining-saham-syariah-rasio-utang-riba",
    chapter: "pasar-modal-syariah",
    summary: "Tidak semua saham yang terdaftar di bursa bisa dibeli oleh investor syariah. OJK dan DSN-MUI menetapkan kriteria skrining ketat, termasuk batas maksimal utang berbasis riba 45% dari total aset.",
    content: "Berinvestasi saham secara syariah bukan sekadar menghindari perusahaan rokok atau minuman keras. Ada skrining kuantitatif yang lebih teknis berdasarkan rasio keuangan — terutama terkait utang berbasis riba.\n\nDua Lapisan Skrining Saham Syariah:\n\n1. Skrining Kualitatif (Bidang Usaha) — Perusahaan tidak boleh bergerak di bidang: riba/perbankan konvensional, minuman beralkohol, rokok, perjudian, pornografi, senjata, atau produk haram lainnya.\n\n2. Skrining Kuantitatif (Rasio Keuangan) — Ini adalah lapisan yang sering diabaikan. DSN-MUI Fatwa No. 80 dan standar OJK menetapkan:\n\nRasio Utang Berbasis Riba / Total Aset ≤ 45%\n\nArtinya: jika lebih dari 45% aset perusahaan dibiayai oleh utang berbunga (pinjaman bank konvensional, obligasi konvensional), saham perusahaan tersebut tidak memenuhi syarat syariah, MESKIPUN bisnis intinya halal.\n\nMengapa 45%?\n\nAngka ini merupakan hasil ijtihad kolektif — sebuah ambang batas toleransi yang mempertimbangkan kenyataan bahwa hampir tidak ada perusahaan yang sepenuhnya bebas dari utang konvensional di lingkungan ekonomi modern. Namun jika utang ribawi mendominasi (>45%), perusahaan tersebut dianggap terlalu bergantung pada sistem riba.\n\nRasio Lain yang Diperhatikan:\n\n- Pendapatan Non-Halal / Total Pendapatan ≤ 10% (toleransi pendapatan tidak halal yang tidak disengaja, misalnya bunga tabungan perusahaan).\n\nCara Mengecek Status Syariah Saham:\n\n1. Daftar Efek Syariah (DES) OJK — Diterbitkan dua kali setahun, berisi semua saham yang lolos skrining syariah.\n2. Indeks Saham Syariah Indonesia (ISSI) — Seluruh saham DES yang tercatat di BEI.\n3. Jakarta Islamic Index (JII) — 30 saham syariah terlikuid.",
    citations: [stockScreenFatwa, ribaProhibitionVerse, halalHaramClearHadith],
    tags: ["skrining syariah", "saham", "DES", "rasio utang", "riba"],
    readTime: 12,
    publishedAt: "2024-12-05",
    author: "Dr. Mahmud Arafah",
    featured: false,
  },
  // ── INDEX 28 — NEW ───────────────────────────────────────────────────
  {
    id: "art-029",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-virtual-game_0be7c804.png",
    title: "Hukum Jual Beli Akun Game dan Aset Virtual Kontemporer",
    slug: "hukum-jual-beli-akun-game-aset-virtual",
    chapter: "fiqh-muamalah",
    summary: "Jual beli akun game, skin senjata, karakter langka, dan aset virtual lainnya semakin marak. Apakah aset virtual memiliki nilai yang diakui syariah? Kapan transaksi semacam ini halal dan kapan haram?",
    content: "Pasar aset virtual video game bernilai miliaran dolar — dari akun MOBA dengan rank tinggi, skin weapon langka di battle royale, hingga tanah virtual di metaverse. Apakah semua ini dapat diperjualbelikan secara syariah?\n\nApakah Aset Virtual adalah 'Maal' (Harta) Menurut Islam?\n\nKonsep maal (harta) dalam fiqh klasik memiliki syarat: memiliki nilai di mata manusia dan dapat dimanfaatkan secara nyata. Ulama kontemporer sebagian besar setuju bahwa aset virtual yang: (1) memiliki nilai pasar yang nyata, (2) dapat dipindahtangankan, dan (3) memberikan manfaat riil (hiburan, keunggulan kompetitif), dapat dikategorikan sebagai maal.\n\nFaktor-Faktor yang Mempengaruhi Kehalalan Transaksi:\n\n1. Kejelasan Objek Akad — Akun game yang dijual harus dapat dijelaskan spesifikasinya dengan jelas: rank, karakter, item, dsb. Ini memenuhi syarat spesifikasi dalam akad jual beli.\n\n2. Kepemilikan yang Sah — Masalah utama: secara hukum positif (Terms of Service), akun game sebenarnya milik developer, bukan pemain. Transaksi jual beli akun secara teknis melanggar TOS. Dari perspektif syariah ini bermasalah karena objek yang 'dijual' bukan milik penuh penjual (bay' ma laysa lahu).\n\n3. Tidak Ada Unsur Penipuan — Menjual akun 'bodong' (statistik dipalsukan), atau akun hasil cheating, jelas haram.\n\n4. Tidak Ada Unsur Maysir — Membeli 'lootbox' atau 'gacha' dengan uang nyata termasuk maysir (perjudian) karena hasilnya acak dan tidak dapat dipastikan.\n\nAset Virtual Tanpa Masalah TOS:\n\nBeberapa platform secara eksplisit memperbolehkan jual beli item antar pemain melalui marketplace resmi (misalnya Steam Marketplace, Roblox). Dalam kasus ini, jual beli diperbolehkan selama tidak ada unsur penipuan, produknya halal (tidak ada konten kekerasan ekstrem, pornografi, dsb.), dan proses transaksi transparan.",
    citations: [gameAssetVerse, honestTraderHadith, ibahahKaidah],
    tags: ["akun game", "aset virtual", "metaverse", "jual beli digital", "gacha"],
    readTime: 11,
    publishedAt: "2024-12-10",
    author: "Tim Redaksi Sakifi",
    featured: false,
  },
  // ── INDEX 29 — NEW ───────────────────────────────────────────────────
  {
    id: "art-030",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-cwls-infrastructure_430238db.png",
    title: "Mengenal Cash Waqf Linked Sukuk (CWLS) untuk Pembangunan Publik",
    slug: "cash-waqf-linked-sukuk-cwls-pembangunan-publik",
    chapter: "zakat-wakaf",
    summary: "Cash Waqf Linked Sukuk (CWLS) adalah instrumen inovatif yang menggabungkan wakaf tunai dengan sukuk negara untuk membiayai fasilitas publik seperti rumah sakit, pesantren, dan infrastruktur sosial secara berkelanjutan.",
    content: "Cash Waqf Linked Sukuk (CWLS) adalah terobosan brilian dalam keuangan syariah Indonesia: sebuah instrumen yang menyambungkan dua konsep besar — wakaf uang dan sukuk negara — untuk membiayai pembangunan fasilitas publik umat secara permanen dan berkelanjutan.\n\nApa itu CWLS?\n\nCWLS adalah sukuk yang diterbitkan Pemerintah RI (Kementerian Keuangan) dengan underlying asset berupa Barang Milik Negara, yang dananya berasal dari wakaf uang masyarakat. Dana yang terkumpul diinvestasikan ke instrumen sukuk negara, dan imbal hasil (kupon sukuk) digunakan untuk membiayai program sosial — sementara pokok wakaf tetap terjaga.\n\nMekanisme CWLS Secara Lengkap:\n\n1. Wakif (pemberi wakaf) menyetorkan dana wakaf tunai ke Lembaga Keuangan Syariah Penerima Wakaf Uang (LKS-PWU) seperti Bank Syariah Indonesia, CIMB Niaga Syariah, dll.\n\n2. LKS-PWU menginvestasikan dana tersebut ke Sukuk Negara (SBSN) yang diterbitkan pemerintah.\n\n3. Imbal hasil sukuk (kupon) diterima secara berkala dan disalurkan untuk membiayai program beneficiary yang sudah ditetapkan: rumah sakit, pesantren, beasiswa, atau infrastruktur sosial lainnya.\n\n4. Pokok wakaf tetap utuh dan terus bekerja menghasilkan imbal hasil untuk generasi mendatang.\n\nSeri CWLS yang Sudah Diterbitkan:\n\n- CWLS Seri 001 (2019): Untuk penyediaan layanan kesehatan bagi dhuafa di Rumah Sakit Islam.\n- CWLS Seri 002 (2020): Untuk program beasiswa pesantren.\n- CWLS Seri 003 (2021) dan seterusnya: Untuk berbagai program sosial berkelanjutan.\n\nMengapa CWLS Revolusioner?\n\nIni adalah manifestasi nyata dari konsep sadaqah jariyah (amal yang terus mengalir) dalam instrumen keuangan modern: uang Anda tidak habis digunakan, melainkan terus bekerja menghasilkan manfaat sosial secara permanen. Ini mengoptimalkan potensi wakaf Indonesia yang mencapai Rp180 triliun per tahun namun selama ini tidak termobilisasi.",
    citations: [cwlsFatwa, sadaqahJariyahHadith, seedGrowthVerse],
    tags: ["CWLS", "wakaf tunai", "sukuk", "sadaqah jariyah", "pembangunan sosial"],
    readTime: 12,
    publishedAt: "2024-12-15",
    author: "Tim Redaksi Sakifi",
    featured: false,
  },
  // ── INDEX 30 — NEW ───────────────────────────────────────────────────
  {
    id: "art-031",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-affiliate-commission_4d20b2c2.png",
    title: "Hukum Afiliasi (Affiliate Marketing) dan Transparansi Komisi Syariah",
    slug: "hukum-affiliate-marketing-transparansi-komisi-syariah",
    chapter: "fiqh-muamalah",
    summary: "Affiliate marketing menjadi salah satu sumber penghasilan digital terbesar. Islam memiliki kerangka fikih yang sangat relevan — akad samsarah (perantara) dan ju'alah (imbalan atas hasil) — untuk menilai keabsahannya, selama transparansi komisi dijaga.",
    content: "Affiliate marketing — model bisnis di mana seseorang mendapatkan komisi atas referral yang menghasilkan transaksi — telah menjadi salah satu sumber penghasilan digital terbesar. Pertanyaannya: bagaimana Islam menilai praktik ini?\n\nDua Akad Fikih yang Relevan:\n\n1. Samsarah (السِّمْسَارَة) — Perantara Dagang\n\nSamsarah adalah akad di mana seorang perantara (simsar/makelar) menjembatani transaksi antara penjual dan pembeli, dan berhak mendapatkan upah atas jasa perantaraan tersebut. Ini adalah akad yang telah lama dikenal dalam fikih Islam dan diperbolehkan oleh para ulama klasik.\n\nAffiliate marketing secara substansial mirip dengan samsarah: affiliater berperan sebagai simsar digital yang menghubungkan calon pembeli dengan merchant, dan mendapat komisi atas transaksi yang terjadi.\n\n2. Ju'alah (الجُعَالَة) — Imbalan atas Pekerjaan Tertentu\n\nJu'alah adalah akad di mana seseorang menjanjikan imbalan tertentu kepada siapapun yang berhasil menyelesaikan pekerjaan tertentu. Affiliate marketing juga bisa dikategorikan sebagai ju'alah: merchant menjanjikan komisi X% kepada siapapun yang berhasil mendatangkan pembeli.\n\nSyarat Kehalalan Affiliate Marketing:\n\n1. Transparansi Komisi — Affiliater wajib menginformasikan kepada calon pembeli bahwa ia adalah mitra afiliasi dan akan mendapatkan komisi. Menyembunyikan status ini berpotensi menimbulkan unsur penipuan (tadlis) yang dilarang.\n\n2. Produk/Layanan yang Dipromosikan Halal — Affiliater tidak boleh mempromosikan produk haram: pinjaman berbunga (riba), perjudian online, rokok, konten pornografi, dsb. Komisi dari produk haram ikut menjadi haram.\n\n3. Tidak Ada Klaim Berlebihan/Menyesatkan — Mempromosikan produk dengan klaim palsu atau berlebihan (misalnya menjanjikan hasil investasi tidak realistis) adalah bentuk gharar dan penipuan konsumen yang diharamkan.\n\n4. Komisi Jelas di Awal — Besaran komisi harus jelas dan disepakati di awal, sesuai prinsip ujrah ma'lum (upah yang diketahui) dalam akad ijarah dan samsarah.\n\nAffiliate MLM vs Affiliate Biasa:\n\nAffiliate biasa: satu level — hanya mendapat komisi dari penjualan langsung sendiri. Ini jelas halal.\n\nAffiliate MLM/multi-level: komisi mengalir dari jaringan di bawah (downline). Ini perlu dikaji lebih teliti karena berpotensi masuk dalam kategori MLM yang terlarang jika komisi utama berasal dari perekrutan member, bukan penjualan produk nyata.",
    citations: [workerWageHadith, honestTradeVerse2, samsarahKaidah],
    tags: ["affiliate marketing", "komisi", "samsarah", "ju'alah", "digital marketing"],
    readTime: 11,
    publishedAt: "2025-01-05",
    author: "Tim Redaksi Sakifi",
    featured: false,
  },
  // ── INDEX 31 — NEW ───────────────────────────────────────────────────
  {
    id: "art-032",
    coverImage: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100042178/art-margin-trading_7c38307e.png",
    title: "Mengenal Margin Trading dan Kenapa Dilarang dalam Pasar Modal Syariah",
    slug: "margin-trading-dilarang-pasar-modal-syariah",
    chapter: "pasar-modal-syariah",
    summary: "Margin trading memungkinkan investor membeli saham dengan dana pinjaman, melipatgandakan potensi untung sekaligus rugi. DSN-MUI secara tegas melarang praktik ini karena mengandung riba leverage, gharar fahish, dan akad yang saling bertentangan dalam satu transaksi.",
    content: "Margin trading adalah fasilitas yang ditawarkan broker kepada investor untuk membeli saham dengan modal yang melampaui kemampuan finansial mereka sendiri — menggunakan dana pinjaman dari broker. Contoh: modal Rp10 juta, margin 5x, maka bisa beli saham senilai Rp50 juta.\n\nMengapa Margin Trading Dilarang dalam Islam?\n\nFatwa DSN-MUI No. 80/DSN-MUI/III/2011 secara eksplisit melarang margin trading dalam pasar modal syariah karena mengandung tiga masalah utama:\n\n1. Riba Leverage (Pinjaman Berbunga)\n\nDana yang dipinjamkan broker kepada investor dalam margin trading dikenakan bunga (interest/margin rate). Ini adalah riba nasiah yang jelas-jelas diharamkan oleh QS Al-Baqarah: 278 dan hadits-hadits Nabi SAW.\n\n2. Gharar Fahish (Ketidakpastian Berlebihan)\n\nLeverage yang ekstrem menciptakan ketidakpastian hasil yang sangat besar — kenaikan saham 2% bisa berarti untung 10%, tapi penurunan 2% bisa berarti rugi 10% dari modal. Volatilitas buatan ini adalah gharar fahish yang dilarang HR. Muslim No. 1513.\n\n3. Ba'i Ma Laysa 'Indak (Menjual yang Belum Dimiliki — Short Selling)\n\nVariant dari margin trading yang paling populer adalah short selling: meminjam saham dari broker, menjualnya sekarang, berharap harganya turun, lalu membeli kembali dengan harga lebih murah untuk mengembalikan ke broker. Ini adalah menjual barang yang belum dimiliki, yang dilarang hadits HR. Abu Dawud No. 3503.\n\n4. Ta'addud al-'Uqud (Akad Berganda yang Bertentangan)\n\nDalam satu transaksi margin trading terdapat beberapa akad yang saling tumpang tindih: akad jual beli saham + akad pinjaman + akad jaminan + akad sewa (fee broker). Penggabungan akad-akad ini dalam satu transaksi yang tidak terpisah jelas disebut ba'i wa salaf (jual beli + pinjam) yang dilarang Nabi SAW.\n\nAlternatif Syariah yang Tersedia:\n\nInvestasi dengan modal sendiri di saham yang masuk Daftar Efek Syariah (DES) adalah cara paling sederhana dan aman secara syariah. Untuk leverage yang lebih besar, akad musyarakah dengan mitra investor bisa dipertimbangkan — bagi hasil, bukan bunga.\n\nPerbedaan dengan Transaksi Saham Normal:\n\nTransaksi saham reguler (beli tunai dengan uang sendiri, serah terima T+2) adalah halal dan diperbolehkan DSN-MUI selama sahamnya masuk DES. Margin trading haram, short selling haram, day trading berlebihan yang menyerupai maysir perlu kehati-hatian.",
    citations: [marginProhibFatwa, ribaLeverageVerse, speculationGhararHadith],
    tags: ["margin trading", "short selling", "riba leverage", "pasar modal", "DSN-MUI"],
    readTime: 12,
    publishedAt: "2025-01-10",
    author: "Dr. Mahmud Arafah",
    featured: false,
  },
];
