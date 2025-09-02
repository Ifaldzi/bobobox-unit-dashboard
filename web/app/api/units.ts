import type { Unit } from "~/models/unit";

const API_BASE = "http://localhost:8080";

type GetUnitsParams = {
  name?: string;
  type?: string;
  status?: string;
};

export async function getUnitsList(
  params: GetUnitsParams = {}
): Promise<Unit[]> {
  const url = new URL("/units/", API_BASE);

  if (params.name) url.searchParams.set("name", params.name);
  if (params.type) url.searchParams.set("type", params.type);
  if (params.status) url.searchParams.set("status", params.status);

  const res = await fetch(url.toString(), {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch units: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();

  return data.map(
    (d: any) =>
      ({
        ...d,
        lastUpdated: new Date(d.last_updated),
      }) as Unit
  );
}
