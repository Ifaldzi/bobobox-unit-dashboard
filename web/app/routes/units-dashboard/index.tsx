import { useEffect, useState } from "react";
import { Button } from "~/components/ui/button";
import { SelectInput } from "./components/select-input";
import { Input } from "~/components/ui/input";
import { AddUnitModal } from "./components/add-unit-modal";
import type { Unit, UnitType, UnitStatus } from "~/models/unit";
import { getUnitsList, createUnit, updateUnit } from "~/api/units";
import { toast } from "sonner";

export function meta() {
  return [
    { title: "Units Dashboard" },
    { name: "description", content: "Manage and monitor units" },
  ];
}

export default function UnitsDashboard() {
  const [units, setUnits] = useState<Unit[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<"All" | Unit["type"]>("All");
  const [statusFilter, setStatusFilter] = useState<"All" | Unit["status"]>(
    "All"
  );
  const [isAddUnitModalOpen, setIsAddUnitModalOpen] = useState(false);
  const [isSubmittingUnit, setIsSubmittingUnit] = useState(false);
  const [updatingUnitIds, setUpdatingUnitIds] = useState<
    Record<string, boolean>
  >({});

  useEffect(() => {
    async function load() {
      try {
        setIsLoading(true);
        const params = {
          name: searchQuery || undefined,
          type: typeFilter !== "All" ? (typeFilter as string) : undefined,
          status: statusFilter !== "All" ? (statusFilter as string) : undefined,
        };

        const data = await getUnitsList(params);

        setUnits(data);
      } catch (err) {
        toast.error("Error", { description: (err as Error).message });
      } finally {
        setIsLoading(false);
      }
    }

    // Debounce search to reduce requests
    const debounceTimeout = 300; // ms
    const handler = setTimeout(() => {
      load();
    }, debounceTimeout);

    return () => clearTimeout(handler);
  }, [searchQuery, typeFilter, statusFilter]);

  async function handleStatusChange(unitId: string, status: Unit["status"]) {
    const previousUnits = units;

    // optimistic UI update
    setUnits((prev) =>
      prev.map((u) =>
        u.id === unitId ? { ...u, status, lastUpdated: new Date() } : u
      )
    );

    // mark as updating
    setUpdatingUnitIds((prev) => ({ ...prev, [unitId]: true }));

    try {
      const target = previousUnits.find((u) => u.id === unitId);
      if (!target) throw new Error("Unit not found");

      await updateUnit(unitId, {
        name: target.name,
        type: target.type,
        status,
      });

      toast.success("Success", { description: "Status updated" });
    } catch (err) {
      // rollback on failure
      setUnits(previousUnits);
      toast.error("Error", { description: (err as Error).message });
    } finally {
      setUpdatingUnitIds((prev) => {
        const { [unitId]: _removed, ...rest } = prev;
        return rest;
      });
    }
  }

  async function handleAddUnit(unitData: {
    name: string;
    type: UnitType;
    status: UnitStatus;
  }) {
    try {
      setIsSubmittingUnit(true);
      const created = await createUnit({
        name: unitData.name,
        type: unitData.type,
        status: unitData.status,
      });

      // Insert the created unit on top
      setUnits((prev) => [created, ...prev]);
      setIsAddUnitModalOpen(false);

      toast.success("Success", { description: "New unit created" });
    } catch (err) {
      toast.error("Error", { description: (err as Error).message });
    } finally {
      setIsSubmittingUnit(false);
    }
  }

  return (
    <main className="container mx-auto p-4 space-y-4">
      <header className="flex items-center justify-between gap-2">
        <h1 className="text-2xl font-semibold">Units Dashboard</h1>
        <Button onClick={() => setIsAddUnitModalOpen(true)}>Add Unit</Button>
      </header>

      {/* Filters */}
      <section className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {/* Search */}
        <div className="col-span-1 md:col-span-1">
          <Input
            type="text"
            placeholder="Search by name"
            value={searchQuery}
            inputMode="search"
            onChange={(e) => setSearchQuery(e.target.value)}
            className="rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
        </div>
        {/* Type filter */}
        <div>
          <SelectInput
            options={[
              { value: "All", label: "All Type" },
              { value: "cabin", label: "Cabin" },
              { value: "capsule", label: "Capsule" },
            ]}
            value={typeFilter}
            className="w-full"
            onChange={(value) => setTypeFilter(value as typeof typeFilter)}
          />
        </div>
        {/* Status filter */}
        <div>
          <SelectInput
            options={[
              { value: "All", label: "All Status" },
              { value: "Available", label: "Available" },
              { value: "Occupied", label: "Occupied" },
              {
                value: "Cleaning In Progress",
                label: "Cleaning In Progress",
              },
              {
                value: "Maintenance Needed",
                label: "Maintenance Needed",
              },
            ]}
            value={statusFilter}
            className="w-full"
            onChange={(value) => setStatusFilter(value as typeof statusFilter)}
          />
        </div>
      </section>

      {/* Responsive: table on md+, cards on small screens */}
      <section>
        <div className="hidden md:block overflow-x-auto rounded-md border border-border">
          <table className="min-w-full divide-y divide-border">
            <thead className="bg-primary/50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-white">
                  Name
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-white">
                  Type
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-white">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-white">
                  Last Updated
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-background">
              {isLoading && (
                <tr>
                  <td
                    className="px-4 py-6 text-sm text-muted-foreground"
                    colSpan={4}
                  >
                    Loading units...
                  </td>
                </tr>
              )}
              {!isLoading && units.length === 0 && (
                <tr>
                  <td
                    className="px-4 py-6 text-sm text-muted-foreground"
                    colSpan={4}
                  >
                    No unit available, try to add it first
                  </td>
                </tr>
              )}
              {!isLoading &&
                units.map((unit) => (
                  <tr key={unit.id}>
                    <td className="px-4 py-3 text-sm">{unit.name}</td>
                    <td className="px-4 py-3 text-sm">
                      {unit.type.charAt(0).toUpperCase() + unit.type.slice(1)}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <SelectInput
                        options={[
                          ...(unit.status == "Occupied"
                            ? []
                            : [{ value: "Available", label: "Available" }]),
                          { value: "Occupied", label: "Occupied" },
                          {
                            value: "Cleaning In Progress",
                            label: "Cleaning In Progress",
                          },
                          {
                            value: "Maintenance Needed",
                            label: "Maintenance Needed",
                          },
                        ]}
                        value={unit.status}
                        className="w-full"
                        disabled={!!updatingUnitIds[unit.id]}
                        loading={!!updatingUnitIds[unit.id]}
                        onChange={(value) =>
                          handleStatusChange(unit.id, value as Unit["status"])
                        }
                      />
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">
                      {unit.lastUpdated.toLocaleString()}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden grid grid-cols-1 gap-3">
          {isLoading && (
            <div className="rounded-lg border border-border bg-background p-4 text-sm text-muted-foreground">
              Loading units...
            </div>
          )}
          {!isLoading && units.length === 0 && (
            <div className="rounded-lg border border-border bg-background p-4 text-sm text-muted-foreground">
              No unit available, try to add it first
            </div>
          )}
          {!isLoading &&
            units.map((unit) => (
              <div
                key={unit.id}
                className="rounded-lg border border-border bg-background p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-medium">{unit.name}</h3>
                    <p className="text-sm text-muted-foreground">{unit.type}</p>
                  </div>
                  <SelectInput
                    options={[
                      ...(unit.status == "Occupied"
                        ? []
                        : [{ value: "Available", label: "Available" }]),
                      { value: "Occupied", label: "Occupied" },
                      {
                        value: "Cleaning In Progress",
                        label: "Cleaning In Progress",
                      },
                      {
                        value: "Maintenance Needed",
                        label: "Maintenance Needed",
                      },
                    ]}
                    value={unit.status}
                    className="w-1/2"
                    disabled={!!updatingUnitIds[unit.id]}
                    loading={!!updatingUnitIds[unit.id]}
                    onChange={(value) =>
                      handleStatusChange(unit.id, value as Unit["status"])
                    }
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <p className="text-xs text-muted-foreground">
                    Last Updated: {unit.lastUpdated.toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* Add Unit Modal */}
      <AddUnitModal
        isOpen={isAddUnitModalOpen}
        onClose={() => setIsAddUnitModalOpen(false)}
        onAddUnit={handleAddUnit}
        isSubmitting={isSubmittingUnit}
      />
    </main>
  );
}
