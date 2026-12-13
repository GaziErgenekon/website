import snapshot from "./gazisiber.json";
import { people } from "./people";

const normalize = (value) =>
  String(value || "")
    .toLocaleLowerCase("tr")
    .replace(/[\s\-_.'’]+/g, "")
    .trim();

const gazisiberPeople = snapshot.people || [];
const gazisiberEvents = snapshot.events || [];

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
  peopleCount: gazisiberPeople.length,
  eventCount: gazisiberEvents.length,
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

  return {
    ...match,
    eventIds: match.events || [],
    events: (match.events || [])
      .map((eventId) => eventsById.get(eventId))
      .filter(Boolean),
  };
};

export const getGazisiberEventUrl = (eventId) =>
  `${snapshot.source}/etkinlik-detay.html?id=${encodeURIComponent(eventId)}`;

export const getGazisiberTeamUrl = () => `${snapshot.source}/ekibimiz.html`;

export const getGazisiberStats = () => ({
  people: gazisiberPeople.length,
  events: gazisiberEvents.length,
});

// İleride Gazisiber tarafındaki kişileri yerel ekip listesiyle
// birleştirmek gerekirse tek giriş noktası.
export const getMergedPeople = () =>
  people.map((person) => ({
    ...person,
    gazisiber: getGazisiberPerson(person),
  }));
