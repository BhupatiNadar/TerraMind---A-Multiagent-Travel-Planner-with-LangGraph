interface AuthInputProps {
  label: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}

export default function AuthInput({
  label,
  type,
  placeholder,
  value,
  onChange,
  required = false,
}: AuthInputProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-[#173C32]">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-gray-200 bg-[#FAFBF9] px-4 py-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#39745D] focus:bg-white focus:ring-4 focus:ring-[#39745D]/10"
      />
    </div>
  );
}