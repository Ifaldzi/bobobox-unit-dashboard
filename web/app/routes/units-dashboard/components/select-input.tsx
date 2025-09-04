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
  loading?: boolean;
}

export function SelectInput({
  options,
  placeholder,
  value,
  className,
  onChange,
  disabled,
  loading,
}: props) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger
        disabled={disabled}
        className={`${className} focus:ring-primary/40 focus:outline-none focus:ring-2`}
      >
        <div className="flex items-center justify-between w-full">
          <SelectValue placeholder={placeholder} />
          {loading && (
            <svg className="animate-spin h-4 w-4 ml-2" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              ></path>
            </svg>
          )}
        </div>
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem value={option.value}>{option.label}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
