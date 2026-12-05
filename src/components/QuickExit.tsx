import { useEffect } from 'react';
import { Icon } from './Icon';
import { useCopy } from '../store';

const copy = {
  en: { label: 'Quick exit', visible: 'Quick exit' },
  am: { label: 'በፍጥነት ይውጡ', visible: 'በፍጥነት ይውጡ' },
};

function exitQuickly() {
  try {
    window.sessionStorage.clear();
  } finally {
    window.location.replace('about:blank');
  }
}

export function QuickExitButton({ listenForEscape = true }: { listenForEscape?: boolean }) {
  const c = useCopy(copy);

  useEffect(() => {
    if (!listenForEscape) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') exitQuickly();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [listenForEscape]);

  return (
    <button
      type="button"
      aria-label={c.label}
      aria-keyshortcuts="Escape"
      onClick={exitQuickly}
      className="pressable inline-flex min-h-[48px] min-w-[48px] items-center justify-center gap-xs rounded-md bg-red-700 px-md text-label-md text-white hover:bg-red-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
    >
      <Icon name="close" size={18} />
      <span>{c.visible}</span>
    </button>
  );
}
