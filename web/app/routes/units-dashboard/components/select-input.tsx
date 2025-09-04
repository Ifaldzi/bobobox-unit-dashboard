import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";

interface props {
  options: {
    label: string;
    value: string;
  }[];
  placeholder?: string;
  value: string;
  className?: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export function SelectInput({
  options,
  placeholder,
  value,
  className,
  onChange,
  disabled,
}: props) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger
        disabled={disabled}
        className={`${className} focus:ring-primary/40 focus:outline-none focus:ring-2`}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem value={option.value}>{option.label}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
