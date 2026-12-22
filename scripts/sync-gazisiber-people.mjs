import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const base = "https://gazisiber.org";
const localBase = path.resolve(root, "..", "gazisiber.org");

const sources = {
  api: {
    remote: `${base}/api/people.json`,
    local: path.join(localBase, "api/people.json"),
  },
};

const readJson = async (source) => {
  try {
    const url = new URL(source.remote);
    url.searchParams.set("v", Date.now().toString());
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return { data: await response.json(), origin: "remote" };
  } catch (error) {
    const data = JSON.parse(await fs.readFile(source.local, "utf8"));
    return { data, origin: "local" };
  }
};

const rewriteUrls = (value) => {
  if (typeof value === "string") {
    return value.replace(
      /^https:\/\/(?:test\.)?gazisiber\.org\//,
      `${base}/`,
    );
  }
  if (Array.isArray(value)) return value.map(rewriteUrls);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, rewriteUrls(item)]),
    );
  }
  return value;
};

const run = async () => {
  const { data: rawApi, origin } = await readJson(sources.api);
  const api = rewriteUrls(rawApi);

  if (!api || !Array.isArray(api.people)) {
    throw new Error("GaziSiber people API geçersiz veya boş.");
  }

  const activityMap = api.activityMap || {};
  const previous = await fs
    .readFile(path.join(root, "src/data/gazisiber.json"), "utf8")
    .then((value) => JSON.parse(value))
    .catch(() => ({ events: [] }));
  const previousColors = new Map(
    (previous.events || []).map((event) => [event.id, event.categoryColor]),
  );

  const events = Object.values(activityMap).map((event) => ({
    ...event,
    categoryColor:
      event.categoryColor || previousColors.get(event.id) || "",
  }));

  for (const event of events) {
    if (activityMap[event.id]) {
      activityMap[event.id] = {
        ...activityMap[event.id],
        categoryColor: event.categoryColor,
      };
    }
  }

  const snapshot = {
    generatedAt: new Date().toISOString(),
    source: base,
    hash: api.hash || "",
    count: api.count || api.people.length,
    origins: {
      people: origin,
      events: origin,
    },
    people: api.people,
    events,
    activityMap,
  };

  const output = path.join(root, "src/data/gazisiber.json");
  await fs.writeFile(output, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");
  console.log(
    `Synced ${snapshot.people.length} people and ${events.length} events from GaziSiber API (${origin}) -> ${path.relative(root, output)}`,
  );
};

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
