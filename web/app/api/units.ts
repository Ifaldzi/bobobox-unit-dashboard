import type { Unit } from "~/models/unit";

const API_BASE = import.meta.env.VITE_API_BASE_URL as string;

type GetUnitsParams = {
  name?: string;
  type?: string;
  status?: string;
};

export async function getUnitsList(
  params: GetUnitsParams = {}
): Promise<Unit[]> {
  const url = new URL("/units", API_BASE);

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

export async function createUnit(payload: {
  name: string;
  type: string;
  status: string;
}): Promise<Unit> {
  const url = new URL("/units", API_BASE);

  const res = await fetch(url.toString(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      name: payload.name,
      type: payload.type,
      status: payload.status,
    }),
  });

  if (!res.ok) {
    throw new Error(`Failed to create unit: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();

  const created: Unit = {
    id: data.id,
    name: data.name,
    type: data.type,
    status: data.status,
    lastUpdated: new Date(data.last_updated),
  };

  return created;
}

export async function updateUnit(
  id: string,
  payload: {
    name: string;
    type: string;
    status: string;
  }
): Promise<Unit> {
  const url = new URL(`/units/${id}`, API_BASE);

  const res = await fetch(url.toString(), {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      name: payload.name,
      type: payload.type,
      status: payload.status,
    }),
  });

  if (!res.ok) {
    throw new Error(`Failed to update unit: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();

  const updated: Unit = {
    id: data.id,
    name: data.name,
    type: data.type,
    status: data.status,
    lastUpdated: new Date(data.last_updated),
  };

  return updated;
}
