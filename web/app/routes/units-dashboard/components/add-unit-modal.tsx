import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "~/components/ui/dialog";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { SelectInput } from "./select-input";
import type { UnitType, UnitStatus } from "~/models/unit";
import { Label } from "~/components/ui/label";

interface AddUnitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddUnit: (unitData: {
    name: string;
    type: UnitType;
    status: UnitStatus;
  }) => void;
}

const initialData = {
  name: "",
  type: "cabin" as UnitType,
  status: "Available" as UnitStatus,
};

export function AddUnitModal({
  isOpen,
  onClose,
  onAddUnit,
}: AddUnitModalProps) {
  const [formData, setFormData] = useState(initialData);

  const resetFormData = () => {
    setFormData(initialData);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // TODO: Implement the actual logic for adding a new unit
    onAddUnit(formData);

    resetFormData();
  };

  const handleCancel = () => {
    resetFormData();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Unit</DialogTitle>
          <DialogDescription>
            Create a new unit by filling in the details below.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="unit-name" className="text-sm font-medium">
              Unit Name
            </Label>
            <Input
              id="unit-name"
              type="text"
              placeholder="Enter unit name"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="unit-type" className="text-sm font-medium">
              Unit Type
            </Label>
            <SelectInput
              options={[
                { value: "cabin", label: "Cabin" },
                { value: "capsule", label: "Capsule" },
              ]}
              value={formData.type}
              onChange={(value) => handleInputChange("type", value as UnitType)}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="unit-status" className="text-sm font-medium">
              Status
            </Label>
            <SelectInput
              options={[
                { value: "Available", label: "Available" },
                { value: "Occupied", label: "Occupied" },
                {
                  value: "Cleaning In Progress",
                  label: "Cleaning In Progress",
                },
                { value: "Maintenance Needed", label: "Maintenance Needed" },
              ]}
              value={formData.status}
              onChange={(value) =>
                handleInputChange("status", value as UnitStatus)
              }
              className="w-full"
            />
          </div>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button type="submit">Add Unit</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
