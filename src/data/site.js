import {
  FaBrain,
  FaDraftingCompass,
  FaRocket,
  FaShieldAlt,
} from "react-icons/fa";
import { asset } from "../libs/utils";

export const highlights = [
  {
    icon: FaRocket,
    title: { tr: "Ar-Ge ve İnovasyon", en: "R&D and Innovation" },
    desc: {
      tr: "Savunma sanayii ve kritik altyapılar için özgün, donanım-yazılım entegre çözümler geliştiriyoruz.",
      en: "Developing indigenous, hardware-software integrated solutions for the defense industry and critical infrastructures.",
    },
  },
  {
    icon: FaShieldAlt,
    title: { tr: "Haberleşme Güvenliği", en: "Communication Security" },
    desc: {
      tr: "Uydu sistemleri ve 5G ağlarında veri gizliliğini sağlayan kuantum dirençli algoritmalar tasarlıyoruz.",
      en: "Designing quantum-resistant algorithms ensuring data privacy in satellite systems and 5G networks.",
    },
  },
  {
    icon: FaBrain,
    title: { tr: "Otonom Sistemler & AI", en: "Autonomous Systems & AI" },
    desc: {
      tr: "Hava savunma sistemlerinde yüksek hassasiyetli hedef tespiti ve otonom takip yetenekleri üretiyoruz.",
      en: "Producing high-precision target detection and autonomous tracking capabilities in air defense systems.",
    },
  },
  {
    icon: FaDraftingCompass,
    title: { tr: "Sistem Entegrasyonu", en: "System Integration" },
    desc: {
      tr: "Kavramsal tasarımdan sahadaki testlere kadar tüm elektronik ve mekanik süreçleri yönetiyoruz.",
      en: "Managing all electronic and mechanical processes from conceptual design to field tests.",
    },
  },
];

export const stakeholders = [
  { name: "Gazi Üniversitesi", img: asset("/logolar/gazi_logo.jpg") },
  { name: "Gazisiber", img: asset("/logolar/gazisiber_logo.png") },
];

export const sponsors = [
  { name: "Gazi Teknopark", img: asset("/logolar/teknopark_logo.png") },
];

export const navItems = [
  { key: "about", to: "/hakkimizda" },
  { key: "activities", to: "/faaliyetler" },
  { key: "team", to: "/ekibimiz" },
  { key: "gallery", to: "/galeri" },
  { key: "contact", to: "/iletisim" },
  { key: "join", to: "/bize-katil", cta: true },
];

export const footerLinks = [
  { key: "home", to: "/" },
  { key: "about", to: "/hakkimizda" },
  { key: "projects", to: "/#projects" },
  { key: "activities", to: "/faaliyetler" },
  { key: "team", to: "/ekibimiz" },
  { key: "alumni", to: "/iz-birakanlar" },
  { key: "gallery", to: "/galeri" },
  { key: "contact", to: "/iletisim" },
  { key: "join", to: "/bize-katil" },
];

export const teamContact = {
  name: "Aliberk SANDIKÇI",
  title: { tr: "Takım Kaptanı", en: "Team Captain" },
  email: "bilgi@teamergenekon.org",
  phone: "+90 501 621 27 43",
  signal:
    "https://signal.me/#eu/Q1zSnLiyDyXBOugp9qYkCdjTkHnzv5GXEHF5xOH-U14PIq-VN7lPkbJaxl4LfN9D",
  instagram: "https://www.instagram.com/team.ergenekon/",
  linkedin: "https://www.linkedin.com/company/team-ergenekon/posts",
  location: "Gazi Üniversitesi, Ankara",
  address: "Emniyet, Milas Sk. No:30, 06560 Yenimahalle/Ankara",
};

export const mapData = {
  google:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3059.1899654684794!2d32.81888537565268!3d39.9371402846898!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d34eda7057c303%3A0x3839e3df56fce542!2sGazi%20University%20Faculty%20of%20Technology!5e0!3m2!1sen!2str!4v1757607860167!5m2!1sen!2str",
  osm: "https://www.openstreetmap.org/export/embed.html?bbox=32.81818717718125%2C39.9363477103079%2C32.82344430685044%2C39.93902947121341&layer=mapnik&marker=39.937688603897215%2C32.82081574201584",
  osmLink:
    "https://www.openstreetmap.org/?mlat=39.937656&mlon=32.820813#map=18/39.937656/32.820813",
  label: {
    tr: "Gazi Üniversitesi Teknoloji Fakültesi",
    en: "Gazi University Faculty of Technology",
  },
};

// Geriye dönük uyumluluk için eski isim.
export const UNIVERSITY_MAP_ADDRESS = mapData.google;

export const contactForm = {
  url: "https://form.gazisiber.org/index.php/ergenekon",
  title: {
    tr: "Ergenekon Başvuru & İletişim Formu",
    en: "Ergenekon Application & Contact Form",
  },
};
