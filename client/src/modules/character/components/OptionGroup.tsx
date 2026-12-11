import type { PointerEvent as ReactPointerEvent, ReactElement } from 'react';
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
 * <OptionGroup title="Эмоция" options={emotions} selected={mood} onSelect={changeMood} />
 */
export function OptionGroup<T extends string>({
  title,
  options,
  selected,
  disabled = false,
  onSelect,
}: OptionGroupProps<T>): ReactElement {
  const isToggleGroup = selected !== undefined;

  function playRipple(event: ReactPointerEvent<HTMLButtonElement>) {
    if (event.button !== 0 || event.currentTarget.disabled) {
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.75;
    const ripple = document.createElement('span');

    ripple.className = 'option-group__ripple';
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

    button.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
  }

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
            onPointerDown={playRipple}
            onClick={() => onSelect(id)}
          >
            <span className="option-group__option-label">{label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
