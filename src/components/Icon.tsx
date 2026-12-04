import { icons, type IconName } from './icons';

type Props = {
  name: IconName;
  size?: number;
  filled?: boolean;
  className?: string;
  /** Provide only when the icon carries meaning on its own. */
  label?: string;
};

export function Icon({ name, size = 24, filled = false, className = '', label }: Props) {
  const paths = filled ? icons[name].f : icons[name].o;
  return (
    <svg
      viewBox="0 -960 960 960"
      width={size}
      height={size}
      fill="currentColor"
      className={`shrink-0 ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}

export type { IconName };
