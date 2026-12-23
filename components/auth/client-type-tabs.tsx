/**
 * Person or company, on the booking form. Drawn as folder
 * tabs, as on the old site: the chosen one opens onto the fields below. They
 * are still two radios (arrow keys, sent with the form), only the look is tabs.
 */
export function ClientTypeTabs<Option extends string>({
  legend,
  name,
  options,
  value,
  onChange,
  disabled = false,
}: {
  legend: string;
  name: string;
  options: readonly { value: Option; label: string }[];
  value: Option;
  onChange: (value: Option) => void;
  disabled?: boolean;
}) {
  return (
    <fieldset className="grid grid-cols-2 gap-2 border-b border-muted sm:gap-4" disabled={disabled}>
      <legend className="sr-only">{legend}</legend>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <label
            key={option.value}
            // One pixel down, over the line: the chosen tab has no bottom border and hides it.
            className={`relative -mb-px flex min-h-12 items-center gap-2 rounded-t-lg border border-muted px-3 py-2 text-sm leading-tight font-semibold transition-colors duration-200 ease-out has-focus-visible:ring-2 has-focus-visible:ring-blue-medium motion-reduce:transition-none sm:px-4 ${
              selected ? "z-10 border-b-0 bg-white text-green-dark" : "bg-surface text-muted-dark"
            } ${disabled ? (selected ? "" : "opacity-60") : selected ? "" : "cursor-pointer hover:bg-muted-light hover:text-blue-dark"}`}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={selected}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            <span
              aria-hidden
              className={`size-4 shrink-0 rounded-full bg-white ${selected ? "border-[5px] border-green-medium" : "border border-blue-dark/30"}`}
            />
            {option.label}
          </label>
        );
      })}
    </fieldset>
  );
}
