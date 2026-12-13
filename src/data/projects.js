import { asset } from "../libs/utils";

export const projectsData = [
  {
    id: 1,
    slug: "burkay",
    title: "BURKAY",
    subtitle: { tr: "Çelikkubbe HSS", en: "Çelikkubbe Air Defense" },
    fullName: {
      tr: "BURKAY — Çelikkubbe Hava Savunma Sistemi",
      en: "BURKAY — Çelikkubbe Air Defense System",
    },
    category: {
      tr: "Hava Savunma Sistemleri",
      en: "Air Defense Systems",
    },
    description: {
      tr: "Yapay zeka destekli hedef tespiti ve tam otonom lazer güdüm kabiliyetlerine sahip milli hava savunma sistemi.",
      en: "National air defense system with AI-assisted target detection and fully autonomous laser guidance capabilities.",
    },
    fullDescription: {
      tr: "BURKAY, asimetrik tehditlere ve insansız hava araçlarına karşı geliştirilen, yapay zeka tabanlı elektro-optik hedef tespiti ve otonom lazer güdüm sistemine sahip entegre bir hava savunma platformudur. Kritik Tasarım Raporu (KTR) aşamasını başarıyla geçmiş olup, IDEF'25 Uluslararası Savunma Sanayii Fuarı'nda sergilenmeye hak kazanmıştır.",
      en: "BURKAY is an integrated air defense platform with an AI-based electro-optical target detection and autonomous laser guidance system, developed against asymmetric threats and unmanned aerial vehicles. Having successfully passed the Critical Design Report (CDR) stage, it qualified to be exhibited at the IDEF'25 International Defense Industry Fair.",
    },
    image: asset("/project_images/burkay.png"),
    status: { tr: "Aktif Geliştirme", en: "Active Development" },
    active: true,
    year: "2024",
    members: [
      "abdullah-zeynel",
      "edip-hazuri",
      "kerem-durgut",
      "mehmet-asaf-akdogan",
      "yagiz-alp-durur",
    ],
    activitySlugs: ["idef-25"],
    achievements: [
      {
        tr: "Kritik Tasarım Raporu (KTR)",
        en: "Critical Design Report (CDR)",
      },
      { tr: "IDEF'25 Katılımı", en: "IDEF'25 Participation" },
    ],
  },
  {
    id: 2,
    slug: "kizilyel",
    title: "KIZILYEL",
    category: { tr: "5G Konumlandırma", en: "5G Positioning" },
    description: {
      tr: "5G sinyallerini işleyerek yüksek hassasiyetli konum tahmini yapan ve 'En Özgün Yazılım' ödülüne layık görülen algoritmamız.",
      en: "Our algorithm that makes high-precision position estimation by processing 5G signals, awarded the 'Most Original Software'.",
    },
    fullDescription: {
      tr: "KIZILYEL, baz istasyonlarından alınan 5G test ağı verilerini makine öğrenmesi modelleriyle işleyerek, dış mekanda GPS'ten bağımsız, yüksek doğruluklu konum tespiti sağlayan yerli bir yazılım mimarisidir. TEKNOFEST 5G Konumlandırma Yarışması'nda yenilikçi yaklaşımıyla Türkiye 5.'liği ve 'En Özgün Yazılım' ödülünü kazanmıştır.",
      en: "KIZILYEL is an indigenous software architecture that provides GPS-independent, high-accuracy outdoor positioning by processing 5G test network data from base stations with machine learning models. It won 5th place in Türkiye and the 'Most Original Software' award at the TEKNOFEST 5G Positioning Competition with its innovative approach.",
    },
    image: asset("/project_images/kizilyel.png"),
    status: { tr: "Tamamlandı", en: "Completed" },
    active: false,
    year: "2024",
    members: [],
    activitySlugs: ["5g-konumlandirma"],
    achievements: [
      {
        tr: "TEKNOFEST En Özgün Yazılım Ödülü",
        en: "TEKNOFEST Most Original Software Award",
      },
      { tr: "Türkiye 5.'liği", en: "5th Place in Türkiye" },
    ],
  },
  {
    id: 3,
    slug: "gokyel",
    title: "GÖKYEL",
    category: { tr: "Uydu Haberleşmesi", en: "Satellite Communication" },
    description: {
      tr: "Kritik altyapılar için milli ve yerli çözümlerle donatılmış şifreli uydu haberleşme sistemi konseptimiz.",
      en: "Our encrypted satellite communication system concept equipped with national and indigenous solutions for critical infrastructures.",
    },
    fullDescription: {
      tr: "GÖKYEL, savunma sanayii ve stratejik haberleşme ağlarında veri güvenliğini en üst düzeye çıkarmak için tasarlanan güvenli uydu haberleşme projesidir. Veri sızıntılarını önlemek ve kesintisiz iletişimi garanti altına almak amacıyla özel şifreleme katmanları ve donanım mimarileri üzerine çalışılmaktadır.",
      en: "GÖKYEL is a secure satellite communication project designed to maximize data security in the defense industry and strategic communication networks. It focuses on custom encryption layers and hardware architectures to prevent data leaks and guarantee uninterrupted communication.",
    },
    image: asset("/project_images/gokyel.png"),
    status: { tr: "Planlama", en: "Planning" },
    active: false,
    year: "2024",
    members: [],
    activitySlugs: [],
    achievements: [
      { tr: "Konsept Tasarım", en: "Concept Design" },
      { tr: "Haberleşme Güvenliği", en: "Communication Security" },
    ],
  },
  {
    id: 4,
    slug: "kuant-us",
    title: "KUANT-US",
    category: { tr: "Kuantum Güvenliği", en: "Quantum Security" },
    description: {
      tr: "Yeni nesil siber tehditlere karşı kuantum dirençli algoritmalarla korunan otonom uydu güvenliği sistemi.",
      en: "Autonomous satellite security system protected by quantum-resistant algorithms against next-generation cyber threats.",
    },
    fullDescription: {
      tr: "KUANT-US, geleceğin kuantum bilgisayar tehditlerine karşı uydu haberleşmesini güvence altına almak için post-kuantum kriptografik algoritmaları entegre eden, donanım uyumlu ve otonom bir güvenlik mimarisidir. UDHAM 3. Ar-Ge Fikir Yarışması'nda 'En Verimli' kategorisinde mansiyon ödülü ile tescillenmiştir.",
      en: "KUANT-US is a hardware-compatible and autonomous security architecture that integrates post-quantum cryptographic algorithms to secure satellite communication against future quantum computing threats. It was registered with an honorable mention in the 'Most Efficient' category at the UDHAM 3rd R&D Idea Competition.",
    },
    image: asset("/logo-full.png"),
    status: { tr: "Aktif Geliştirme", en: "Active Development" },
    active: true,
    year: "2024",
    members: [],
    activitySlugs: ["udham-25-mansiyon"],
    achievements: [
      { tr: "UDHAM Mansiyon Ödülü", en: "UDHAM Honorable Mention" },
      { tr: "Kuantum Şifreleme", en: "Quantum Encryption" },
    ],
  },
];

export const projectsBySlug = Object.fromEntries(
  projectsData.map((project) => [project.slug, project]),
);
