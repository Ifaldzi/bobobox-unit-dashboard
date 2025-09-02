export type UnitType = "cabin" | "capsule";
export type UnitStatus =
  | "Available"
  | "Occupied"
  | "Cleaning In Progress"
  | "Maintenance Needed";

export interface Unit {
  id: string;
  name: string;
  type: UnitType;
  status: UnitStatus;
  lastUpdated: Date;
}
