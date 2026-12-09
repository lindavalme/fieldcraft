import { Icon } from './Icon';

export interface ToggleOption<T extends string> { value: T; label: string; icon: string }

/* Two-way view toggle, such as Radar | Bars. */
export function Toggle<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: ToggleOption<T>[]; onChange: (v: T) => void }) {
  return (
    <div className="az-vt" role="group" aria-label={label}>
      {options.map(o => (
        <button key={o.value} type="button" aria-pressed={value === o.value} onClick={() => onChange(o.value)}>
          <Icon name={o.icon} />{o.label}
        </button>
      ))}
    </div>
  );
}
