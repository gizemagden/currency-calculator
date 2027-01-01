import "../styles/segmented.scss";
import type { SegmentedControlProps } from '../types/components';

const SegmentedControl = <T extends string | number>({ label, options, value, onChange }: SegmentedControlProps<T>) => (
  <div className="segmented" role="group" aria-label={label}>
    {options.map((option) => (
      <button
        key={option.value}
        type="button"
        aria-pressed={option.value === value}
        onClick={() => onChange(option.value)}
      >
        {option.label}
      </button>
    ))}
  </div>
);

export default SegmentedControl;
