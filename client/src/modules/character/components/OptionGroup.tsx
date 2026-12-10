import type { ReactElement } from 'react';
import type { OptionGroupProps } from '@/modules/character/types/controls';

/**
 * Titled group of option buttons.
 *
 * When `selected` is passed, the buttons act as toggles and the selected one is marked
 * with `aria-pressed`. Without it, they act as plain action buttons.
 *
 * @param props.title - Group heading.
 * @param props.options - Buttons to render.
 * @param props.selected - Id of the selected option, for toggle groups.
 * @param props.disabled - Disables all buttons in the group.
 * @param props.onSelect - Called with the id of the clicked option.
 * @returns A section with the heading and the buttons.
 *
 * @example
 * <OptionGroup title="Эмоция" options={MOOD_OPTIONS} selected={mood} onSelect={changeMood} />
 */
export function OptionGroup<T extends string>({
  title,
  options,
  selected,
  disabled = false,
  onSelect,
}: OptionGroupProps<T>): ReactElement {
  const isToggleGroup = selected !== undefined;

  return (
    <section className="option-group">
      <h2 className="option-group__title">{title}</h2>

      <div className="option-group__options">
        {options.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className="option-group__option"
            aria-pressed={isToggleGroup ? id === selected : undefined}
            disabled={disabled}
            onClick={() => onSelect(id)}
          >
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}
