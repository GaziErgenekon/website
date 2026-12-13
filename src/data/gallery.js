import { asset } from "../libs/utils";
import { activities } from "./activities";
import { people } from "./people";

const categoryTitles = {
  awards: { tr: "Ödüller & Başarılar", en: "Awards & Achievements" },
  competitions: { tr: "Yarışmalar", en: "Competitions" },
  events: { tr: "Etkinlikler & Fuarlar", en: "Events & Fairs" },
  support: { tr: "Destek & Ziyaretler", en: "Support & Visits" },
  news: { tr: "Haberler & Duyurular", en: "News & Announcements" },
  team: { tr: "Takım & Ekip", en: "Team & Crew" },
};

const categoryDescriptions = {
  awards: {
    tr: "Ödül kazandığımız yarışmalar ve başarılarımızdan kareler.",
    en: "Moments from the competitions and achievements where we won awards.",
  },
  competitions: {
    tr: "Katıldığımız yarışmalardan ve saha çalışmalarından görüntüler.",
    en: "Images from the competitions and field work we took part in.",
  },
  events: {
    tr: "Fuarlar, zirveler ve etkinliklerden hatıralar.",
    en: "Memories from fairs, summits and events.",
  },
  support: {
    tr: "Destek verdiğimiz organizasyonlardan kareler.",
    en: "Moments from the organizations we supported.",
  },
  news: {
    tr: "Duyurularımız ve haberlerimizle ilgili görseller.",
    en: "Images related to our announcements and news.",
  },
  team: {
    tr: "Ekibimizden portreler.",
    en: "Portraits from our team.",
  },
};

const seen = new Set();

const imageEntry = (src, alt, activitySlug) => {
  const clean = String(src || "");
  if (!clean || seen.has(clean)) return null;
  seen.add(clean);
  return { src: clean, alt, activitySlug };
};

const activityImages = (activity) => {
  const sources = [activity.cover, ...(activity.gallery || [])];
  return sources
    .map((src) => imageEntry(src, activity.title, activity.slug))
    .filter(Boolean);
};

const buildCategory = (id, items, extraImages = []) => {
  const images = items.flatMap(activityImages);
  extraImages.forEach((entry) => {
    const item = imageEntry(entry.src, entry.alt, entry.activitySlug);
    if (item) images.push(item);
  });
  if (!images.length) return null;
  return {
    id,
    title: categoryTitles[id],
    description: categoryDescriptions[id],
    images,
  };
};

const awardActivities = activities.filter((activity) => activity.award);
const competitionActivities = activities.filter(
  (activity) => activity.type === "competition" && !activity.award,
);
const eventActivities = activities.filter(
  (activity) => activity.type === "event",
);
const supportActivities = activities.filter(
  (activity) => activity.type === "support",
);
const newsActivities = activities.filter((activity) => activity.type === "news");

const teamPortraits = people
  .filter(
    (person) =>
      person.visible &&
      person.image &&
      ["leadership", "management", "audit", "hss"].some((group) =>
        person.groups.includes(group),
      ),
  )
  .map((person) => ({
    src: person.image,
    alt: person.name,
    activitySlug: null,
  }));

export const galleryCategories = [
  buildCategory("awards", awardActivities),
  buildCategory("competitions", competitionActivities),
  buildCategory("events", eventActivities),
  buildCategory("support", supportActivities),
  buildCategory("news", newsActivities),
  buildCategory("team", [], teamPortraits),
].filter(Boolean);

// Ana sayfa şeridi için her kategoriden birer görsel, sonra kalanlarla
// 5'e tamamlanan tekil liste.
const homeActivityCategories = galleryCategories.filter(
  (category) => category.id !== "team",
);
const homeSeenActivities = new Set();
const oneImagePerActivity = [];
homeActivityCategories
  .flatMap((category) => category.images)
  .forEach((image) => {
    if (!image.activitySlug || homeSeenActivities.has(image.activitySlug)) {
      return;
    }
    homeSeenActivities.add(image.activitySlug);
    oneImagePerActivity.push(image);
  });
const homeCandidates = [
  ...oneImagePerActivity,
  ...homeActivityCategories.flatMap((category) => category.images),
  ...(galleryCategories.find((category) => category.id === "team")?.images ??
    []),
];
const homeSeen = new Set();
export const homeGalleryImages = homeCandidates
  .filter((image) => {
    if (!image || homeSeen.has(image.src)) return false;
    homeSeen.add(image.src);
    return true;
  })
  .slice(0, 5);

// Geriye dönük uyumluluk için eski düz görsel listeleri.
export const galleryImages = [
  "/galeri/0e9ef5be-d8a3-4fd9-9e0a-1966195adade.JPG",
  "/galeri/1754217588221.jpeg",
  "/galeri/3f095a80-c876-44f6-b341-47040b71e3c3.JPG",
  "/galeri/95d4909b-fa17-43a2-a6ff-1d4afdafdbb0.JPG",
  "/galeri/sergi.JPG",
].map(asset);

export const mainGalleryImages = homeGalleryImages.map((image) => image.src);
