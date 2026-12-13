import fs from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const base = "https://test.gazisiber.org";
const localBase = path.resolve(root, "..", "gazisiber.org");

const sources = {
  people: {
    remote: `${base}/assets/js/people-data.js`,
    local: path.join(localBase, "assets/js/people-data.js"),
  },
  events: {
    remote: `${base}/assets/js/events-data.js`,
    local: path.join(localBase, "assets/js/events-data.js"),
  },
};

const readSource = async (source) => {
  try {
    const response = await fetch(source.remote);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return { code: await response.text(), origin: "remote" };
  } catch (error) {
    const code = await fs.readFile(source.local, "utf8");
    return { code, origin: "local" };
  }
};

const extract = (code, keys) => {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { timeout: 5000 });
  return Object.fromEntries(keys.map((key) => [key, sandbox.window[key]]));
};

const normalizeAsset = (value) => {
  if (!value) return "";
  if (/^https?:/i.test(value)) return value;
  return `${base}/${String(value).replace(/^\/+/, "")}`;
};

const dedupeById = (items) => {
  const seen = new Set();
  return items.filter((item) => {
    if (!item?.id || seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
};

const run = async () => {
  const peopleSource = await readSource(sources.people);
  const eventsSource = await readSource(sources.events);

  const peopleData = extract(peopleSource.code, [
    "GAZISIBER_PEOPLE",
    "GAZISIBER_PEOPLE_IMAGES",
    "GAZISIBER_LINKEDIN",
  ]);
  const eventsData = extract(eventsSource.code, [
    "GAZISIBER_EVENTS",
    "GAZISIBER_UPCOMING_EVENTS",
    "GAZISIBER_HONOR_ROLL",
  ]);

  const imageMap = peopleData.GAZISIBER_PEOPLE_IMAGES || {};
  const linkedinMap = peopleData.GAZISIBER_LINKEDIN || {};
  const eventMap = dedupeById(
    []
      .concat(eventsData.GAZISIBER_EVENTS || [])
      .concat(eventsData.GAZISIBER_UPCOMING_EVENTS || [])
      .concat(eventsData.GAZISIBER_HONOR_ROLL || []),
  );

  const people = (peopleData.GAZISIBER_PEOPLE || []).map((person) => ({
    id: person.id,
    name: person.name,
    status: person.status || "active",
    positions: person.positions || [],
    events: person.events || [],
    image: normalizeAsset(imageMap[person.name] || ""),
    linkedin: linkedinMap[person.name] || "",
  }));

  const events = eventMap.map((event) => ({
    id: event.id,
    title: event.title,
    category: event.category,
    categoryLabel: event.categoryLabel,
    categoryColor: event.categoryColor,
    dateLabel: event.dateLabel,
    location: event.location,
    summary: event.summary,
  }));

  const snapshot = {
    generatedAt: new Date().toISOString(),
    source: base,
    origins: {
      people: peopleSource.origin,
      events: eventsSource.origin,
    },
    people,
    events,
  };

  const output = path.join(root, "src/data/gazisiber.json");
  await fs.writeFile(output, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");
  console.log(
    `Synced ${people.length} people and ${events.length} events -> ${path.relative(root, output)}`,
  );
};

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
