import { asset } from "../libs/utils";
import { projectsData } from "./projects";
import { people } from "./people";

export const activityTypes = {
  competition: { tr: "Yarışma", en: "Competition" },
  event: { tr: "Etkinlik", en: "Event" },
  support: { tr: "Destek", en: "Support" },
  news: { tr: "Haber", en: "News" },
  project: { tr: "Proje", en: "Project" },
};

const img = (path) => asset(path);

const source = (title, url, logo, desc) => ({
  title: { tr: title, en: title },
  desc: {
    tr: desc || "Resmi haber ve bilgi kaynağı.",
    en: desc || "Official news and information source.",
  },
  label: { tr: "Kaynağı Aç", en: "Open Source" },
  logo: img(logo),
  url,
});

export const activities = [
  {
    id: "meta-student-hackathon",
    slug: "meta-student-hackathon-ikincilik",
    type: "competition",
    award: true,
    year: "2026",
    date: { tr: "Aralık 2026", en: "December 2026" },
    title: {
      tr: "YTU Startup House x Meta Student Hackathon'da İkincilik",
      en: "2nd Place at the YTU Startup House x Meta Student Hackathon",
    },
    summary: {
      tr: "Team Reptilians olarak YTU Startup House x Meta Student Hackathon'da ikinci olduk ve 3.000 $ ödül kazandık. Meta Glimmer ve SAM modelleriyle etkinlik planlaması için yapay zeka destekli bir ajan geliştirdik.",
      en: "As Team Reptilians, we took second place at the YTU Startup House x Meta Student Hackathon and won $3,000. We built an AI-powered agent for on-site event planning using Meta Glimmer and SAM models.",
    },
    body: {
      tr: "YTU Startup House x Meta Student Hackathon'da Team Reptilians olarak Abdullah Zeynel, Osman Efe Fidan, Aliberk Sandıkçı, Ensar Duner ve M. Ferit Avcı'dan oluşan ekibimizle ikinci olduk ve 3.000 $ ödül kazandık.\n\nMeta'nın Glimmer ve SAM modellerini kullanarak etkinlik planlaması için yapay zeka destekli bir ajan geliştirdik. Bu kadar kısa sürede bir fikri çalışan bir ürüne dönüştürmek harika bir deneyimdi.\n\nYTU Startup House ve Meta'ya bu fırsat için teşekkür ederiz. Hackathon boyunca değerli mentorluk ve destekleri için Neslihan Gunduz, Zehra Atmaca ve Cansu Kambur'a özel teşekkürler.\n\nEtkinlikte İTÜ ekibi de paydaş olarak yer aldı.",
      en: "At the YTU Startup House x Meta Student Hackathon, our Team Reptilians teammates Abdullah Zeynel, Osman Efe Fidan, Aliberk Sandıkçı, Ensar Duner and M. Ferit Avcı took second place and won $3,000.\n\nWe built an AI-powered agent for on-site event planning using Meta's Glimmer and SAM models. It was a great experience turning an idea into a working product in such a short time.\n\nWe thank YTU Startup House and Meta for this opportunity. Special thanks to Neslihan Gunduz, Zehra Atmaca and Cansu Kambur for their valuable mentorship and support throughout the hackathon.\n\nThe ITU team also took part in the event as a stakeholder.",
    },
    cover: img("/galeri/meta-hackathon-1.jpg"),
    imageFit: "object-cover",
    gallery: [
      img("/galeri/meta-hackathon-1.jpg"),
      img("/galeri/meta-hackathon-2.jpg"),
    ],
    sources: [
      {
        title: {
          tr: "Abdullah Zeynel LinkedIn",
          en: "Abdullah Zeynel LinkedIn",
        },
        desc: {
          tr: "Hackathon ikinciliğine ilişkin LinkedIn paylaşımı.",
          en: "LinkedIn post about the hackathon second place.",
        },
        label: { tr: "Gönderiyi Aç", en: "Open Post" },
        logo: img("/logolar/linkedin_logo.svg"),
        url: "https://www.linkedin.com/posts/abdullah-zeynel_hackathon-artificialintelligence-ugcPost-7535973893673762816-0xTy",
      },
    ],
    partners: [
      {
        name: "İTÜ",
        desc: { tr: "İTÜ ekibi", en: "ITU team" },
      },
    ],
    people: ["abdullah-zeynel", "aliperk-sandikci"],
    projects: [],
    tags: [
      "meta",
      "hackathon",
      "yapay-zeka",
      "team-reptilians",
      "odul",
    ],
    featured: true,
  },
  {
    id: "guardion-ankara-ai-cup",
    slug: "guardion-ankara-ai-cup",
    type: "competition",
    award: true,
    year: "2026",
    date: { tr: "2026", en: "2026" },
    title: {
      tr: "Guardion — Ankara AI Cup'ta İkincilik",
      en: "Guardion — 2nd Place at Ankara AI Cup",
    },
    summary: {
      tr: "Büyük dil modelleriyle saldırı verilerini yorumlayan yapay zeka destekli SOC ürünümüz Guardion, Ankara AI Cup girişimcilik hackathonunda ikincilik kazandı.",
      en: "Guardion, our AI-powered SOC product that interprets attack data with large language models, won second place at the Ankara AI Cup entrepreneurship hackathon.",
    },
    body: {
      tr: "Guardion, büyük dil modelleriyle saldırı verilerini yorumlayan yapay zeka destekli bir SOC ve tehdit avcılığı asistanıdır. Ankara AI Cup Yapay Zeka Yarışması kapsamında düzenlenen girişimcilik hackathonunun Demo Day etabında ikincilik elde ettik. Hekaton Ödülü kapsamında değerlendirilen projemiz, güvenlik ekiplerinin saldırı verilerini daha hızlı yorumlamasına ve tehdit avcılığı süreçlerini otomatikleştirmesine odaklanıyor.",
      en: "Guardion is an AI-powered SOC and threat hunting assistant that interprets attack data with large language models. We won second place at the Demo Day stage of the entrepreneurship hackathon organized within the Ankara AI Cup Artificial Intelligence Competition. Evaluated within the scope of the Hekaton Award, our project focuses on helping security teams interpret attack data faster and automate threat hunting processes.",
    },
    cover: img("/galeri/guardion.jpg"),
    imageFit: "object-cover",
    gallery: [img("/galeri/guardion.jpg")],
    sources: [],
    people: [],
    projects: [],
    tags: ["guardion", "ankara-ai-cup", "soc", "yapay-zeka", "odul"],
    featured: true,
  },
  {
    id: "e-safe-11",
    slug: "e-safe-11-ikincilik",
    type: "competition",
    award: true,
    year: "2026",
    date: { tr: "4 Kasım 2026", en: "November 4, 2026" },
    title: {
      tr: "E-Safe 11. Siber Güvenlik Zirvesi'nde İkincilik",
      en: "2nd Place at the E-Safe 11th Cybersecurity Summit",
    },
    summary: {
      tr: "GaziSiber'i temsil eden ekibimiz, E-Safe 11. Siber Güvenlik Zirvesi kapsamındaki yarışmada ikincilik elde etti.",
      en: "Our team representing GaziSiber achieved 2nd place at the competition within the E-Safe 11th Cybersecurity Summit.",
    },
    body: {
      tr: "4 Kasım 2026'da Ankara'da düzenlenen E-Safe 11. Siber Güvenlik Zirvesi kapsamındaki yarışmada GaziSiber'i temsil eden ekibimiz ikincilik elde etti. Abdullah Zeynel, Gökhan Tonkal, Ahmet Kılıç, Batuhan Canal ve Aliberk Sandıkçı'dan oluşan ekibimiz, siber güvenlik alanındaki yetkinliğini bir kez daha sahaya taşıdı.",
      en: "At the competition within the E-Safe 11th Cybersecurity Summit held in Ankara on November 4, 2026, our team representing GaziSiber achieved 2nd place. Our team of Abdullah Zeynel, Gökhan Tonkal, Ahmet Kılıç, Batuhan Canal and Aliberk Sandıkçı once again demonstrated its cybersecurity competence on stage.",
    },
    cover: img("/oduller/gazisiber/e-safe-11.webp"),
    imageFit: "object-cover",
    gallery: [
      img("/oduller/gazisiber/e-safe-11.webp"),
      img("/oduller/gazisiber/e-safe-11-1.webp"),
      img("/oduller/gazisiber/e-safe-11-5.webp"),
    ],
    sources: [
      source(
        "GaziSiber",
        "https://gazisiber.org/etkinlik-detay.html?id=e-safe-11-ikincilik",
        "/logolar/gazisiber_logo.png",
      ),
      {
        title: { tr: "GaziSiber LinkedIn", en: "GaziSiber LinkedIn" },
        desc: {
          tr: "E-Safe 11. Siber Güvenlik Zirvesi'ndeki ikinciliğimize ilişkin LinkedIn paylaşımı.",
          en: "LinkedIn post about our 2nd place at the E-Safe 11th Cybersecurity Summit.",
        },
        label: { tr: "Gönderiyi Aç", en: "Open Post" },
        logo: img("/logolar/linkedin_logo.svg"),
        url: "https://www.linkedin.com/feed/update/urn:li:activity:7528907193627308032",
      },
    ],
    people: ["abdullah-zeynel", "gokhan-tonkal", "aliperk-sandikci"],
    projects: [],
    tags: ["siber-guvenlik", "e-safe", "odul"],
    featured: true,
  },
  {
    id: "teknofest-26-pardus",
    slug: "teknofest-26-pardus-birincilik",
    type: "competition",
    award: true,
    year: "2026",
    date: { tr: "2026", en: "2026" },
    title: {
      tr: "TEKNOFEST 2026 Pardus'ta Birincilik",
      en: "1st Place at TEKNOFEST 2026 Pardus",
    },
    summary: {
      tr: "Anadolu Penguenleri Takımı, TEKNOFEST 2026 Pardus Hata Yakalama ve Öneri Yarışması'nda Geliştirme Kategorisi birinciliğini kazandı.",
      en: "The Anadolu Penguenleri Team won 1st place in the Development Category at the TEKNOFEST 2026 Pardus Bug Hunting and Suggestion Competition.",
    },
    body: {
      tr: "GaziSiber Özgür Yazılım ve Linux Ekibi bünyesindeki Anadolu Penguenleri Takımı, TÜBİTAK tarafından düzenlenen TEKNOFEST 2026 Pardus Hata Yakalama ve Öneri Yarışması'nda Geliştirme Kategorisi birinciliğini kazandı. Takım kaptanı Yunus Erdem Ergül, Murat Yalçın ve Eyyub Güler'in geliştirdiği Pardus Z Kütüphane ve akıllı kalem çözümleriyle üniversitemizi başarıyla temsil etti.",
      en: "The Anadolu Penguenleri Team within GaziSiber's Libre Software and Linux Crew won 1st place in the Development Category of the TEKNOFEST 2026 Pardus Bug Hunting and Suggestion Competition organized by TÜBİTAK. With the Pardus Z Library and smart pen solutions developed by team captain Yunus Erdem Ergül, Murat Yalçın and Eyyub Güler, the team successfully represented our university.",
    },
    cover: img("/oduller/gazisiber/anadolu-penguenleri.webp"),
    imageFit: "object-cover",
    gallery: [
      img("/oduller/gazisiber/anadolu-penguenleri.webp"),
      img("/oduller/gazisiber/anadolu-penguenleri-2.webp"),
      img("/oduller/gazisiber/anadolu-penguenleri-3.webp"),
    ],
    sources: [
      source(
        "Gazi Üniversitesi",
        "https://tyk.gazi.edu.tr/view/news/305057/universitemiz-anadolu-penguenleri-takimi-tubitak-teknofest-2026-pardus-hata-yakalama-ve-oneri-yarismasi-nda-gelistirme-kategorisi-birinciligini-elde-etti",
        "/logolar/gazi_logo.jpg",
      ),
      source(
        "GaziSiber",
        "https://gazisiber.org/etkinlik-detay.html?id=teknofest-26-pardus-birincilik",
        "/logolar/gazisiber_logo.png",
      ),
    ],
    people: [],
    projects: [],
    tags: ["teknofest", "pardus", "odul"],
    featured: true,
  },
  {
    id: "dataforge-26",
    slug: "dataforge-26-birincilik",
    type: "competition",
    award: true,
    year: "2026",
    date: { tr: "2026", en: "2026" },
    title: {
      tr: "DataForge'26'da Birincilik",
      en: "1st Place at DataForge'26",
    },
    summary: {
      tr: "Topluluğumuzdan Muhammed Emin Korkut, DataForge'26 yarışmasında birincilik elde etti.",
      en: "Muhammed Emin Korkut from our community won 1st place at the DataForge'26 competition.",
    },
    body: {
      tr: "Topluluğumuzdan Muhammed Emin Korkut, DataForge'26 yarışmasında birincilik elde etti. Veri odaklı çözümlerin ve yoğun rekabetin öne çıktığı organizasyonda kazanılan bu derece, topluluğumuzun veri ve yazılım alanındaki üretim gücünü bir kez daha gösterdi.",
      en: "Muhammed Emin Korkut from our community won 1st place at the DataForge'26 competition. This result, achieved in an event where data-driven solutions and intense competition stood out, once again demonstrated our community's strength in data and software.",
    },
    cover: img("/oduller/gazisiber/dataforge-26.webp"),
    imageFit: "object-contain",
    gallery: [
      img("/oduller/gazisiber/dataforge-26.webp"),
      img("/oduller/gazisiber/dataforge-26-2.webp"),
    ],
    sources: [
      source(
        "GaziSiber",
        "https://gazisiber.org/etkinlik-detay.html?id=dataforge-26-birincilik",
        "/logolar/gazisiber_logo.png",
      ),
    ],
    people: [],
    projects: [],
    tags: ["veri", "dataforge", "odul"],
    featured: true,
  },
  {
    id: "hackmetu-26",
    slug: "hackmetu-26-ikincilik",
    type: "competition",
    award: true,
    year: "2026",
    date: { tr: "2026", en: "2026" },
    title: {
      tr: "HACKMETU'26'da İkincilik",
      en: "2nd Place at HACKMETU'26",
    },
    summary: {
      tr: "Pardus LiderAhenk temalı HACKMETU'26'da GaziSiber ekibimiz ikincilik elde etti.",
      en: "Our GaziSiber team achieved 2nd place at HACKMETU'26, themed around Pardus LiderAhenk.",
    },
    body: {
      tr: "Pardus LiderAhenk temalı HACKMETU'26'da GaziSiber ekibimiz ikincilik elde etti. Edip Hazuri, Aliberk Sandıkçı ve Yunus Erdem Ergül'den oluşan ekibimiz, ODTÜ'de düzenlenen yarışmada açık kaynak ekosistemi ve yerli teknolojiler odağındaki çözümüyle jüri karşısında güçlü bir performans sergiledi.",
      en: "Our GaziSiber team achieved 2nd place at HACKMETU'26, themed around Pardus LiderAhenk. Our team of Edip Hazuri, Aliberk Sandıkçı and Yunus Erdem Ergül delivered a strong performance before the jury at the competition held at METU with a solution focused on the open-source ecosystem and indigenous technologies.",
    },
    cover: img("/oduller/gazisiber/hackmetu-26.webp"),
    imageFit: "object-contain",
    gallery: [img("/oduller/gazisiber/hackmetu-26.webp")],
    sources: [
      source(
        "GaziSiber",
        "https://gazisiber.org/etkinlik-detay.html?id=hackmetu-26-ikincilik",
        "/logolar/gazisiber_logo.png",
      ),
    ],
    people: ["edip-hazuri", "aliperk-sandikci"],
    projects: [],
    tags: ["hackmetu", "pardus", "odul"],
    featured: true,
  },
  {
    id: "onkoloji-3t-final",
    slug: "onkoloji-3t-final",
    type: "competition",
    award: false,
    year: "2026",
    date: { tr: "10 Ekim 2026", en: "October 10, 2026" },
    title: {
      tr: "Onkolojide 3T Yarışması Finali",
      en: "Oncology 3T Competition Final",
    },
    summary: {
      tr: "MERGEN projemizle TEKNOFEST Güneydoğu kapsamında düzenlenen Onkolojide 3T Yarışması'nın final etabına katıldık.",
      en: "We participated in the final stage of the Oncology 3T Competition organized within TEKNOFEST Southeast with our MERGEN project.",
    },
    body: {
      tr: "Ergenekon R&D Team olarak, Şanlıurfa'da düzenlenen TEKNOFEST Güneydoğu kapsamında, CANSAĞLIĞI Vakfı yürütücülüğünde gerçekleştirilen Onkolojide 3T Yarışması'nın final etabına MERGEN projemiz ile katıldık.\n\nFestival alanında geçirdiğimiz beş gün boyunca projemizi alanında uzman jüri üyelerine sunma ve değerli geri bildirimlerini dinleme fırsatı bulduk.\n\nBu süreçte emek veren takım üyelerimiz Batuhan Türkyılmaz, Yiğit Demirbağ, Abdullah Zeynel, Kerem Durgut ve Zeren Kavaz ile takım danışmanımız Doç. Dr. Fuat Türk'e teşekkür ediyoruz. Ortak emeğimizi final sahnesine taşımaktan mutluluk duyuyoruz.\n\nBizlere sağladıkları destek için Gazi Üniversitesi ve Gazi Üniversitesi TEKNOFEST Koordinatörlüğü'ne, bu deneyimi mümkün kılan CANSAĞLIĞI Vakfı ve TEKNOFEST ekiplerine, yol gösterici değerlendirmeleriyle çalışmalarımıza katkı sunan jüri üyelerimize ve organizasyonda emeği geçen herkese teşekkürlerimizi sunuyoruz.",
      en: "As Ergenekon R&D Team, we participated in the final stage of the Oncology 3T Competition, organized under TEKNOFEST Southeast in Şanlıurfa and executed by the CANSAĞLIĞI Foundation, with our MERGEN project.\n\nDuring the five days we spent at the festival area, we had the opportunity to present our project to expert jury members and receive their valuable feedback.\n\nWe thank our team members Batuhan Türkyılmaz, Yiğit Demirbağ, Abdullah Zeynel, Kerem Durgut and Zeren Kavaz, as well as our team advisor Assoc. Prof. Dr. Fuat Türk, for their efforts in this process. We are happy to carry our collective effort to the final stage.\n\nWe extend our thanks to Gazi University and the Gazi University TEKNOFEST Coordination Office for their support, to the CANSAĞLIĞI Foundation and TEKNOFEST teams who made this experience possible, to the jury members who contributed to our work with their guidance, and to everyone who contributed to the organization.",
    },
    cover: img("/galeri/onkoloji-3t-1.jpg"),
    imageFit: "object-cover",
    gallery: [
      img("/galeri/onkoloji-3t-1.jpg"),
      img("/galeri/onkoloji-3t-2.jpg"),
      img("/galeri/onkoloji-3t-3.jpg"),
      img("/galeri/onkoloji-3t-4.jpg"),
    ],
    sources: [
      {
        title: { tr: "Ergenekon LinkedIn", en: "Ergenekon LinkedIn" },
        desc: {
          tr: "Onkolojide 3T finaline ilişkin LinkedIn paylaşımı.",
          en: "LinkedIn post about the Oncology 3T final.",
        },
        label: { tr: "Gönderiyi Aç", en: "Open Post" },
        logo: img("/logolar/linkedin_logo.svg"),
        url: "https://www.linkedin.com/feed/update/urn:li:activity:7514775784092303360",
      },
    ],
    people: [
      "batuhan-turkyilmaz",
      "yigit-demirbag",
      "abdullah-zeynel",
      "kerem-durgut",
      "zeren-kavaz",
    ],
    projects: [],
    tags: ["onkoloji", "teknofest", "mergen", "saglik", "final"],
    featured: false,
  },
  {
    id: "udham-25",
    slug: "udham-25-mansiyon",
    type: "competition",
    award: true,
    year: "2025",
    date: { tr: "2025", en: "2025" },
    title: {
      tr: "UDHAM Ar-Ge Fikir Yarışması",
      en: "UDHAM R&D Idea Competition",
    },
    summary: {
      tr: "KUANT-US projemizle UDHAM 3. Ar-Ge Fikir Yarışması'nda Haberleşme alanında 'En Verimli' kategorisinde mansiyon ödülü kazandık.",
      en: "With our KUANT-US project, we won an honorable mention in the 'Most Efficient' category in the Communications field at the UDHAM 3rd R&D Idea Competition.",
    },
    body: {
      tr: "T.C. Ulaştırma ve Altyapı Bakanlığı (UDHAM) tarafından düzenlenen '3. Ulaşan ve Erişen Türkiye 2053 Üniversiteler Arası Ar-Ge Fikir Yarışması' kapsamında, Ergenekon R&D Team olarak Haberleşme alanında büyük bir başarıya imza attık. 65 üniversiteden 200 projenin yarıştığı organizasyonda; 'KUANT-US: Kuantum Dirençli, Otonom ve Donanım Uyumlu Uydu Güvenliği Sistemi' başlıklı projemizle 'En Verimli' kategorisinde Mansiyon Ödülüne layık görüldük. Ulusal ölçekteki bu prestijli yarışmada, kuantum sonrası siber güvenlik ve uydu teknolojileri üzerine geliştirdiğimiz yenilikçi çözümümüzle üniversitemizi ve takımımızı başarıyla temsil ettik.",
      en: "Within the '3rd Reaching and Accessing Türkiye 2053 Inter-University R&D Idea Competition' organized by the Republic of Türkiye Ministry of Transport and Infrastructure (UDHAM), we achieved a major success in the field of Communications as Ergenekon R&D Team. In an event where 200 projects from 65 universities competed, our project 'KUANT-US: Quantum-Resistant, Autonomous and Hardware-Compatible Satellite Security System' was awarded an Honorable Mention in the 'Most Efficient' category. In this prestigious national competition, we successfully represented our university and team with our innovative solution on post-quantum cyber security and satellite technologies.",
    },
    cover: img("/oduller/UDHAM_odul.jpeg"),
    imageFit: "object-cover",
    gallery: [img("/oduller/UDHAM_odul.jpeg")],
    sources: [
      source(
        "Gazi Üniversitesi",
        "https://tf-bm.gazi.edu.tr/view/news/301819/gazi-universitesi-ogrencilerinden-olusan-ergenekon-ekibine-udham-ar-ge-fikir-yarismasinda-mansiyon",
        "/logolar/gazi_logo.jpg",
      ),
      source(
        "UDHAM",
        "https://udham.uab.gov.tr/haberler/3-ar-ge-fikir-yarismasi-odulleri-sahiplerini-buldu",
        "/logolar/udham_logo.png",
      ),
    ],
    people: [],
    projects: ["kuant-us"],
    tags: ["udham", "kuantum", "odul"],
    featured: true,
  },
  {
    id: "5g-konumlandirma",
    slug: "5g-konumlandirma",
    type: "competition",
    award: true,
    year: "2025",
    date: { tr: "Ağustos 2025", en: "August 2025" },
    title: {
      tr: "TEKNOFEST 5G Yarışması",
      en: "TEKNOFEST 5G Competition",
    },
    summary: {
      tr: "KIZILYEL projemizle TEKNOFEST 5G Konumlandırma Yarışması'nda Türkiye 5.'liği ve 'En Özgün Yazılım' ödülü.",
      en: "With our KIZILYEL project, 5th place in Türkiye and the 'Most Original Software' award at the TEKNOFEST 5G Positioning Competition.",
    },
    body: {
      tr: "Turkcell sponsorluğunda düzenlenen TEKNOFEST 5G Konumlandırma Yarışması kapsamında geliştirdiğimiz KIZILYEL projesi ile yüksek hassasiyetli '5G Temelli Dış Mekan Tespit Algoritması ve Çözümü' mimarisini hayata geçirdik. 5G sinyal verilerini işleyerek konum doğruluğunu maksimize eden yerli yazılımımızla final aşamasında güçlü rakiplerimizi geride bırakarak Türkiye 5.'liği elde ettik. Geliştirdiğimiz mimarinin yenilikçi yaklaşımı sayesinde, yarışmanın prestij ödülü olan 'En Özgün Yazılım Ödülü'ne layık görüldük.",
      en: "Within the TEKNOFEST 5G Positioning Competition organized under Turkcell's sponsorship, we built our high-precision '5G-Based Outdoor Detection Algorithm and Solution' architecture with our KIZILYEL project. With our indigenous software that maximizes positioning accuracy by processing 5G signal data, we finished 5th in Türkiye in the final stage, leaving strong competitors behind. Thanks to the innovative approach of the architecture we developed, we were granted the competition's prestige award, the 'Most Original Software Award'.",
    },
    cover: img("/oduller/5G_odul.jpg"),
    imageFit: "object-cover",
    gallery: [
      img("/oduller/5G_odul.jpg"),
      img("/galeri/5g_konum_1.jpg"),
      img("/galeri/5g_konum_2.jpg"),
    ],
    sources: [
      source(
        "Gazi Üniversitesi",
        "https://tf.gazi.edu.tr/view/news/301635/gazi-universitesi-ogrencilerinden-5g-konumlandirma-yarismasinda-en-ozgun-yazilim-odulu",
        "/logolar/gazi_logo.jpg",
      ),
      source(
        "Turkcell",
        "https://medya.turkcell.com.tr/bulletins/turkcell-ve-teknofestin-5g-konumlandirma-yarismasinin-final-etabi-tamamlandi/",
        "/logolar/turkcell_logo.png",
      ),
      source(
        "TEKNOFEST",
        "https://www.teknofest.org/tr/yarismalar/5g-yapay-zeka-ile-akilli-yol-guvenligi-yarismasi/",
        "/logolar/teknofest_logo.png",
      ),
    ],
    people: [],
    projects: ["kizilyel"],
    tags: ["teknofest", "5g", "odul"],
    featured: true,
    detail: {
      pageTitle: {
        tr: "5G Konumlandırma Yarışması",
        en: "5G Positioning Competition",
      },
      pageSubtitle: {
        tr: 'TEKNOFEST 5G Konumlandırma Yarışması\'nda "En Özgün Yazılım" Ödülü',
        en: 'The "Most Original Software" Award at the TEKNOFEST 5G Positioning Competition',
      },
      heroImage: img("/oduller/5G_odul.jpg"),
      heroTitle: {
        tr: "En Özgün Yazılım Ödülü",
        en: "Most Original Software Award",
      },
      heroDesc: {
        tr: "Turkcell ve TEKNOFEST iş birliğinde düzenlenen 5G Konumlandırma Yarışması'nda, KIZILYEL projemizle geliştirdiğimiz yapay zeka tabanlı yerli konumlandırma yazılımını sahaya taşıdık.",
        en: "At the 5G Positioning Competition organized in collaboration with Turkcell and TEKNOFEST, we brought our AI-based indigenous positioning software developed with the KIZILYEL project into the field.",
      },
      aboutTitle: {
        tr: "Yarışma Nedir?",
        en: "What is the Competition?",
      },
      aboutText: {
        tr: "Turkcell ve TEKNOFEST iş birliğinde, T3 Vakfı desteğiyle düzenlenen 5G Konumlandırma Yarışması; 5G test ağı verilerini kullanarak yapay zeka temelli konumlandırma algoritmaları geliştiren takımları bir araya getiren ulusal bir teknoloji yarışmasıdır. Yarışma, konumlandırma teknolojilerinde yerli ve milli çözümler üreterek dışa bağımlılığı azaltmayı hedeflemektedir.",
        en: "The 5G Positioning Competition, organized in collaboration with Turkcell and TEKNOFEST and supported by the T3 Foundation, is a national technology competition that brings together teams developing AI-based positioning algorithms using 5G test network data. The competition aims to reduce foreign dependency by producing indigenous and national solutions in positioning technologies.",
      },
      aboutLogo: img("/logolar/turkcell_logo.png"),
      aboutLogoClass: "p-12 bg-white",
      badge: {
        tr: "YERLİ VE MİLLİ YAZILIM",
        en: "INDIGENOUS & NATIONAL SOFTWARE",
      },
      projectTitle: { tr: "KIZILYEL Projesi", en: "KIZILYEL Project" },
      projectText: {
        tr: 'Gazi Üniversitesi öğrencilerinden oluşan takımımız, Turkcell ve TEKNOFEST kapsamında düzenlenen 5G Konumlandırma Yarışması\'nda "En Özgün Yazılım Ödülü" almaya hak kazanmıştır. KIZILYEL projesi kapsamında geliştirdiğimiz algoritma; 5G cihaz ölçüm ve baz istasyonu verilerini işleyerek hedef noktaların koordinatlarını yüksek doğruluk, düşük gecikme ve kararlılık ile tahmin etmektedir. Final etabında 14 takım arasında yer alarak Türkiye 5.\'liğini elde ettik.',
        en: 'Our team, composed of Gazi University students, earned the "Most Original Software Award" at the 5G Positioning Competition organized under Turkcell and TEKNOFEST. The algorithm we developed within the KIZILYEL project processes 5G device measurement and base station data to predict the coordinates of target points with high accuracy, low latency and stability. We finished 5th in Türkiye among 14 teams in the final stage.',
      },
      stats: [
        {
          title: "343",
          value: { tr: "Başvuran Takım", en: "Applicant Teams" },
          color: "primary",
        },
        {
          title: "14",
          value: { tr: "Finalist Takım", en: "Finalist Teams" },
          color: "secondary",
        },
        {
          title: "5.",
          value: { tr: "Türkiye Sıralaması", en: "Ranking in Türkiye" },
          color: "third",
        },
        {
          title: "1",
          value: {
            tr: "En Özgün Yazılım Ödülü",
            en: "Most Original Software Award",
          },
          color: "primary",
        },
      ],
      sourcesTitle: { tr: "Basında Biz", en: "In the Press" },
      sourcesSubtitle: {
        tr: "Başarımızın ulusal basında ve resmi kaynaklardaki yankısı",
        en: "The reflection of our success in the national press and official sources",
      },
      galleryTitle: {
        tr: "5G Yarışması Anı Galerisi",
        en: "5G Competition Memory Gallery",
      },
    },
  },
  {
    id: "idef-25",
    slug: "idef-25",
    type: "event",
    award: false,
    year: "2025",
    date: { tr: "Temmuz 2025", en: "July 2025" },
    title: {
      tr: "IDEF'25 Uluslararası Savunma Sanayii Fuarı'ndaydık",
      en: "We Were at the IDEF'25 International Defense Industry Fair",
    },
    summary: {
      tr: "Dünyanın en prestijli savunma sanayii fuarlarından biri olan IDEF'25'te standımızı açtık; yerli ve milli projelerimizi global katılımcılarla buluşturduk.",
      en: "We set up our booth at IDEF'25, one of the world's most prestigious defense industry fairs, and brought our indigenous and national projects together with global participants.",
    },
    body: {
      tr: "Dünyanın en prestijli savunma sanayii fuarlarından biri olan IDEF'25'te, yerli ve milli projelerimizi global katılımcılarla buluşturduk. BURKAY hava savunma sistemimizi ve diğer çözümlerimizi sektör liderlerine, askeri heyetlere ve uluslararası yatırımcılara tanıttık.",
      en: "At IDEF'25, one of the world's most prestigious defense industry fairs, we brought our indigenous and national projects together with global participants. We introduced our BURKAY air defense system and other solutions to industry leaders, military delegations and international investors.",
    },
    cover: img("/oduller/idef_burkay.JPG"),
    imageFit: "object-cover",
    gallery: [
      img("/oduller/idef_burkay.JPG"),
      img("/galeri/0e9ef5be-d8a3-4fd9-9e0a-1966195adade.JPG"),
      img("/galeri/1754217588221.jpeg"),
      img("/galeri/3f095a80-c876-44f6-b341-47040b71e3c3.JPG"),
      img("/galeri/95d4909b-fa17-43a2-a6ff-1d4afdafdbb0.JPG"),
      img("/galeri/sergi.JPG"),
    ],
    sources: [
      source(
        "Gazi Üniversitesi",
        "https://tf-bm.gazi.edu.tr/view/event/290405/1/gazi-universitesi-teknoloji-fakultesi-bilgisayar-muhendisligi-bolumu-ergenekon-takimi-etkinligi",
        "/logolar/gazi_logo.jpg",
      ),
      source(
        "IDEF",
        "https://gaziergenekonarge.idef.com.tr/",
        "/logolar/idef_logo.png",
      ),
    ],
    people: [],
    projects: ["burkay"],
    tags: ["idef", "fuari", "savunma"],
    featured: true,
    detail: {
      pageTitle: { tr: "IDEF'25 Yolculuğumuz", en: "Our IDEF'25 Journey" },
      pageSubtitle: {
        tr: "Uluslararası Savunma Sanayii Fuarı'ndaki teknoloji gösterimimiz ve sektör buluşmalarımızdan kareler.",
        en: "Snapshots from our technology showcase and industry meetings at the International Defense Industry Fair.",
      },
      heroImage: img("/oduller/idef_burkay.JPG"),
      heroTitle: { tr: "Ergenekon Sahnede", en: "Ergenekon on Stage" },
      heroDesc: {
        tr: "Dünyanın en prestijli savunma sanayii fuarlarından biri olan IDEF'25'te, yerli ve milli projelerimizi global katılımcılarla buluşturduk.",
        en: "At IDEF'25, one of the world's most prestigious defense industry fairs, we brought our indigenous and national projects together with global participants.",
      },
      aboutTitle: { tr: "IDEF Nedir?", en: "What is IDEF?" },
      aboutText: {
        tr: "IDEF (Uluslararası Savunma Sanayii Fuarı), Türkiye'de düzenlenen ve dünyanın en büyük savunma sanayii fuarlarından biri olan prestijli bir organizasyondur. Türk Silahlı Kuvvetlerini Güçlendirme Vakfı yönetim ve sorumluluğunda gerçekleştirilen fuar; savunma, güvenlik, denizcilik, havacılık ve uzay sanayii alanlarında en son teknolojilerin sergilendiği küresel bir buluşma noktasıdır.",
        en: "IDEF (International Defense Industry Fair) is a prestigious organization held in Türkiye and one of the largest defense industry fairs in the world. Held under the management and responsibility of the Turkish Armed Forces Foundation, the fair is a global meeting point where the latest technologies in the fields of defense, security, maritime, aviation and space industries are exhibited.",
      },
      aboutLogo: img("/logolar/idef_logo.png"),
      aboutLogoClass: "p-8 bg-white",
      badge: {
        tr: "SAVUNMANIN GELECEĞİ",
        en: "THE FUTURE OF DEFENSE",
      },
      projectTitle: "DOT: Defenders of Tomorrow",
      projectText: {
        tr: "IDEF'25 kapsamında standımızı açtığımız **Defenders of Tomorrow (DOT)** alanı, savunma sanayiinin geleceğini şekillendirecek genç yeteneklere ve inovatif girişimlere ayrılmış özel bir bölümdür. Geleceğin savunucuları olarak, burada projelerimizi sektör liderlerine, askeri heyetlere ve uluslararası yatırımcılara tanıtma fırsatı bulduk.",
        en: "The **Defenders of Tomorrow (DOT)** area, where we set up our booth within IDEF'25, is a special section dedicated to young talents and innovative ventures that will shape the future of the defense industry. As defenders of the future, we had the opportunity to introduce our projects to industry leaders, military delegations and international investors here.",
      },
      video: {
        heading: {
          tr: "Sunumumuz & Tanıtım",
          en: "Our Presentation & Promo",
        },
        embed: "https://www.youtube.com/embed/BXOt_NbPr04",
        title: "IDEF'25 Sunumu",
      },
      profileCard: {
        heading: {
          tr: "Resmi Fuar Profilimiz",
          en: "Our Official Fair Profile",
        },
        subheading: {
          tr: "IDEF'25 Dijital Platformunda Ergenekon R&D Team",
          en: "Ergenekon R&D Team on the IDEF'25 Digital Platform",
        },
        url: "https://gaziergenekonarge.idef.com.tr/",
        bgImage: img("/oduller/idef_burkay.JPG"),
        logo: img("/logolar/idef_logo.png"),
        title: {
          tr: "IDEF'25 Dijital Standı",
          en: "IDEF'25 Digital Booth",
        },
        desc: {
          tr: "Ergenekon R&D Team'in resmi fuar profilini, ürünlerini ve detaylı bilgilerini IDEF dijital platformunda inceleyin.",
          en: "Explore Ergenekon R&D Team's official fair profile, products and detailed information on the IDEF digital platform.",
        },
        button: { tr: "Profili Ziyaret Et ↗", en: "Visit Profile ↗" },
      },
      sourcesTitle: { tr: "Basında Biz", en: "In the Press" },
      sourcesSubtitle: {
        tr: "IDEF'25 yolculuğumuzun resmi kaynaklardaki yankısı",
        en: "The reflection of our IDEF'25 journey in official sources",
      },
      galleryTitle: {
        tr: "IDEF'25 Anı Galerisi",
        en: "IDEF'25 Memory Gallery",
      },
    },
  },
  {
    id: "e-safe-destek",
    slug: "e-safe-zirve-destegi",
    type: "support",
    award: false,
    year: "2025",
    date: { tr: "2025", en: "2025" },
    title: {
      tr: "E-Safe Siber Güvenlik Zirvesi Desteği",
      en: "Support for the E-Safe Cybersecurity Summit",
    },
    summary: {
      tr: "E-Safe Siber Güvenlik Zirvesi'nin destekleyen topluluklarından biri olarak yer aldık.",
      en: "We took part as one of the supporting communities of the E-Safe Cybersecurity Summit.",
    },
    body: {
      tr: "E-Safe Siber Güvenlik Zirvesi'nin destekleyen topluluklarından biri olarak yer aldık. Zirvede siber güvenlik ekosisteminin paydaşlarıyla bir araya gelerek bilgi ve deneyim paylaşımına katkı sunduk.",
      en: "We took part as one of the supporting communities of the E-Safe Cybersecurity Summit. We came together with stakeholders of the cybersecurity ecosystem and contributed to knowledge and experience sharing.",
    },
    cover: img("/oduller/gazisiber/e-safe-destek.webp"),
    imageFit: "object-cover",
    gallery: [
      img("/oduller/gazisiber/e-safe-destek.webp"),
      img("/oduller/gazisiber/e-safe-destek-2.png"),
    ],
    sources: [
      source(
        "GaziSiber",
        "https://gazisiber.org/etkinlik-detay.html?id=e-safe-zirve-destegi",
        "/logolar/gazisiber_logo.png",
      ),
      {
        title: { tr: "GaziSiber LinkedIn", en: "GaziSiber LinkedIn" },
        desc: {
          tr: "E-Safe Siber Güvenlik Zirvesi desteğimize ilişkin LinkedIn paylaşımı.",
          en: "LinkedIn post about our support for the E-Safe Cybersecurity Summit.",
        },
        label: { tr: "Gönderiyi Aç", en: "Open Post" },
        logo: img("/logolar/linkedin_logo.svg"),
        url: "https://www.linkedin.com/posts/gazi-siber-g%C3%BCvenlik-ar-ge-toplulu%C4%9Fu-olarak-ugcPost-7429218347822686208-AqD2",
      },
    ],
    people: [],
    projects: [],
    tags: ["e-safe", "destek", "siber-guvenlik"],
    featured: false,
  },
  {
    id: "gelisen-cag-hackathon",
    slug: "gelisen-cag-hackathon",
    type: "competition",
    award: true,
    year: "2024",
    date: { tr: "2024", en: "2024" },
    title: {
      tr: "Gelişen Çağ Hackathonu",
      en: "Gelişen Çağ Hackathon",
    },
    summary: {
      tr: "Samsun Üniversitesi iş birliğiyle düzenlenen Gelişen Çağ Hackathonu'nda Türkiye 2.'liği ve 3.'lüğü ödüllerine layık görüldük.",
      en: "At the Gelişen Çağ Hackathon organized in collaboration with Samsun University, we were awarded 2nd and 3rd place in Türkiye.",
    },
    body: {
      tr: "Samsun Üniversitesi ve Samsun Avrupa Birliği Bilgi Merkezi tarafından ortaklaşa düzenlenen 'Gelişen Çağ Hackathonu' maratonunda, Ergenekon R&D Team olarak iki farklı dereceyle kürsüde yer aldık. 'Veri Gizliliği' ve 'Uzay-Havacılıkta Yeni Dönem' gibi stratejik temalarda gerçekleştirdiğimiz yoğun çalışmalar sonucunda, ekiplerimiz Türkiye 2.'liği ve 3.'lüğü ödüllerine layık görüldüler. Dijital güvenliğin kalesi olan veri gizliliği alanındaki yetkinliğimizi ve problem çözme becerilerimizi sergilediğimiz bu organizasyon; takımımızın inovatif teknoloji geliştirme ve hızlı prototipleme kabiliyetini bir kez daha kanıtlamıştır.",
      en: "In the 'Gelişen Çağ Hackathon' marathon co-organized by Samsun University and the Samsun European Union Information Center, we took the podium with two separate rankings as Ergenekon R&D Team. As a result of our intensive work on strategic themes such as 'Data Privacy' and 'A New Era in Space-Aviation', our teams were awarded 2nd and 3rd place in Türkiye. This event, where we demonstrated our competence in data privacy — the stronghold of digital security — and our problem-solving skills, once again proved our team's capability for innovative technology development and rapid prototyping.",
    },
    cover: img("/oduller/SamsunHackathon_oduller.jpg"),
    imageFit: "object-contain",
    gallery: [img("/oduller/SamsunHackathon_oduller.jpg")],
    sources: [
      source(
        "Gazi Üniversitesi",
        "https://sosyalbilgileregitim.gazi.edu.tr/view/news/297116/teknoloji-fakultesi-ogrencilerimiz-hackathon-tematik-alan-odulu-kazandi",
        "/logolar/gazi_logo.jpg",
      ),
      source(
        "Samsun Üniversitesi",
        "https://samsun.edu.tr/__trashed-2/",
        "/logolar/samsun_universitesi.png",
      ),
    ],
    people: [],
    projects: [],
    tags: ["hackathon", "samsun", "odul"],
    featured: false,
  },
];

export const activitiesBySlug = Object.fromEntries(
  activities.map((activity) => [activity.slug, activity]),
);

export const getActivityBySlug = (slug) => activitiesBySlug[slug] || null;

export const getFeaturedActivities = (limit = 6) => {
  const featured = activities.filter((activity) => activity.featured);
  return (featured.length ? featured : activities).slice(0, limit);
};

export const getActivityYears = () =>
  Array.from(new Set(activities.map((activity) => activity.year))).sort(
    (a, b) => b.localeCompare(a),
  );

export const getActivitiesByYear = () => {
  const grouped = activities.reduce((acc, activity) => {
    (acc[activity.year] = acc[activity.year] || []).push(activity);
    return acc;
  }, {});
  return getActivityYears().map((year) => ({
    year,
    items: grouped[year] || [],
  }));
};

export const getStats = () => {
  const visibleActivePeople = people.filter(
    (person) => person.status === "active" && person.visible,
  );
  const activeProjects = projectsData.filter((project) => project.active);
  return [
    {
      title: String(
        activities.filter(
          (activity) =>
            activity.award || activity.type === "competition",
        ).length,
      ),
      value: { tr: "Başarı", en: "Achievements" },
      color: "primary",
    },
    {
      title: String(
        activities.filter(
          (activity) =>
            activity.type === "event" || activity.type === "support",
        ).length,
      ),
      value: { tr: "Etkinlik & Destek", en: "Events & Support" },
      color: "secondary",
    },
    {
      title: String(activeProjects.length),
      value: { tr: "Aktif Proje", en: "Active Projects" },
      color: "third",
    },
    {
      title: String(visibleActivePeople.length),
      value: { tr: "Ekip Üyesi", en: "Team Members" },
      color: "primary",
    },
  ];
};
