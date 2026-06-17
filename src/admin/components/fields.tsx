/** Small styled form primitives shared across the admin CRUD forms. */
import { clsx } from 'clsx';

const baseInput =
  'w-full p-2.5 rounded-lg border-2 border-gray-100 focus:border-accent focus:outline-none font-sans text-sm';

export function TextField({
  label,
  value,
  onChange,
  type = 'text',
  required,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-sans font-medium text-text-heading mb-1">
        {label} {required && <span className="text-accent">*</span>}
      </label>
      <input
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={baseInput}
      />
    </div>
  );
}

export function TextArea({
  label,
  value,
  onChange,
  rows = 3,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-sans font-medium text-text-heading mb-1">{label}</label>
      <textarea
        value={value}
        rows={rows}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={clsx(baseInput, 'resize-y')}
      />
    </div>
  );
}

export function Checkbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="w-4 h-4 accent-accent"
      />
      <span className="text-sm font-sans font-medium text-text-heading">{label}</span>
    </label>
  );
}

/** Comma-separated tags editor backed by a string[]. */
export function TagsField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string[];
  onChange: (v: string[]) => void;
}) {
  return (
    <div>
      <label className="block text-sm font-sans font-medium text-text-heading mb-1">
        {label} <span className="text-text-light font-normal">(comma-separated)</span>
      </label>
      <input
        type="text"
        value={value.join(', ')}
        placeholder="anxiety, depression"
        onChange={(e) =>
          onChange(
            e.target.value
              .split(',')
              .map((t) => t.trim())
              .filter(Boolean)
          )
        }
        className={baseInput}
      />
    </div>
  );
}

/** Multi-select via checkboxes — used for service↔article / tool relations. */
export function MultiSelect({
  label,
  options,
  selected,
  onChange,
}: {
  label: string;
  options: { id: string; label: string }[];
  selected: string[];
  onChange: (ids: string[]) => void;
}) {
  const toggle = (id: string) =>
    onChange(selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id]);

  return (
    <div>
      <label className="block text-sm font-sans font-medium text-text-heading mb-1">{label}</label>
      <div className="border-2 border-gray-100 rounded-lg p-3 max-h-48 overflow-y-auto space-y-1.5">
        {options.length === 0 && <p className="text-xs text-text-light font-sans">No options yet.</p>}
        {options.map((opt) => (
          <label key={opt.id} className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={selected.includes(opt.id)}
              onChange={() => toggle(opt.id)}
              className="w-4 h-4 accent-accent"
            />
            <span className="text-sm font-sans text-text-body">{opt.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
