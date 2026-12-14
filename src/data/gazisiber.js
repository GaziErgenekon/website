import snapshot from "./gazisiber.json";
import { people } from "./people";

const normalize = (value) =>
  String(value || "")
    .toLocaleLowerCase("tr")
    .replace(/[\s\-_.'’]+/g, "")
    .trim();

const gazisiberPeople = snapshot.people || [];
const activityMap = snapshot.activityMap || {};
const gazisiberEvents =
  snapshot.events || Object.values(activityMap);

const peopleById = new Map(gazisiberPeople.map((person) => [person.id, person]));
const peopleByName = new Map(
  gazisiberPeople.map((person) => [normalize(person.name), person]),
);
const eventsById = new Map(
  gazisiberEvents.map((event) => [event.id, event]),
);

export const gazisiberMeta = {
  source: snapshot.source,
  generatedAt: snapshot.generatedAt,
  hash: snapshot.hash || "",
  peopleCount: gazisiberPeople.length,
  eventCount: Object.keys(activityMap).length || gazisiberEvents.length,
};

export const getGazisiberPerson = (personOrIdOrName) => {
  if (!personOrIdOrName) return null;

  const input =
    typeof personOrIdOrName === "string"
      ? personOrIdOrName
      : personOrIdOrName.name || personOrIdOrName.id;

  const directId =
    typeof personOrIdOrName === "object" ? personOrIdOrName.id : input;
  const match =
    peopleById.get(directId) ||
    peopleByName.get(normalize(input)) ||
    null;

  if (!match) return null;

  const eventIds = match.activities || match.events || [];
  const events = eventIds
    .map(
      (eventId) =>
        activityMap[eventId] ||
        eventsById.get(eventId) ||
        (match.activityDetails || []).find((event) => event.id === eventId),
    )
    .filter(Boolean);

  return {
    ...match,
    eventIds,
    events,
    activities: events,
  };
};

export const getGazisiberEventUrl = (eventId) => {
  const id =
    eventId && typeof eventId === "object" ? eventId.id : eventId;
  return `${snapshot.source}/etkinlik-detay.html?id=${encodeURIComponent(id)}`;
};

export const getGazisiberTeamUrl = () => `${snapshot.source}/ekibimiz.html`;

export const getGazisiberStats = () => ({
  people: gazisiberPeople.length,
  events: Object.keys(activityMap).length || gazisiberEvents.length,
});

// İleride Gazisiber tarafındaki kişileri yerel ekip listesiyle
// birleştirmek gerekirse tek giriş noktası.
export const getMergedPeople = () =>
  people.map((person) => ({
    ...person,
    gazisiber: getGazisiberPerson(person),
  }));
