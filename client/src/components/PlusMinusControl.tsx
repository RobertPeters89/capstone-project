import type { PlusMinusControlProps } from "../types/types";

export default function PlusMinusControl({
  label,
  value,
  onDecrease,
  onIncrease,
}: PlusMinusControlProps) {
  return (
    <div>
      {label}:
      <button type="button" onClick={onDecrease}>
        -
      </button>
      {value}
      <button type="button" onClick={onIncrease}>
        +
      </button>
    </div>
  );
}