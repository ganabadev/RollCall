import FormError from "./shared/form-error";

type textAreaTypes = {
  label: string;
  placeholder: string;
  rows?: number;
  name?: string;
  value?: string | number;
  onClick?: () => void;
  hasError?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
};

export default function TextArea({
  label,
  placeholder,
  rows = 5,
  name,
  value,
  onClick,
  hasError,
  onChange,
  onBlur,
}: textAreaTypes) {
  return (
    <div className="space-y-2">
      <div className="space-y-1.5">
        <label className="text-muted">{label}</label>
        <textarea
          rows={rows}
          placeholder={placeholder}
          className={`w-full rounded-md border border-border px-4 py-2 text-sm outline-none transition focus:border-primary focus:ring-2 placeholder:text-muted resize-y ${
            hasError
              ? "focus:ring-danger border-2 border-danger"
              : "focus:ring-primary border-muted/20"
          }`}
          name={name}
          onBlur={onBlur}
          value={value}
          onClick={onClick}
          onChange={onChange}
        />
      </div>

      <FormError message={hasError} />
    </div>
  );
}
