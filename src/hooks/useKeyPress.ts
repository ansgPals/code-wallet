import { useEffect } from "react";

interface KeyPressOptions {
  ctrlKey?: boolean;
  shiftKey?: boolean;
  altKey?: boolean;
  metaKey?: boolean;
  ctrlOrCommand?: boolean;
}

const isMac = /Mac|iPhone|iPad|iPod/.test(navigator.userAgent);

export function useKeyPress(
  key: string,
  handler: (event: KeyboardEvent) => void,
  options: KeyPressOptions = {}
) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const { ctrlKey, shiftKey, altKey, metaKey, ctrlOrCommand } = options;

      if (!event.key || !key) return;

      const keyMatch = event.key.toLowerCase() === key.toLowerCase();

      const ctrlOrMetaMatch = ctrlOrCommand
        ? isMac
          ? event.metaKey
          : event.ctrlKey
        : true;

      const ctrlMatch = ctrlKey === undefined || event.ctrlKey === ctrlKey;
      const shiftMatch = shiftKey === undefined || event.shiftKey === shiftKey;
      const altMatch = altKey === undefined || event.altKey === altKey;
      const metaMatch = metaKey === undefined || event.metaKey === metaKey;

      if (
        keyMatch &&
        ctrlOrMetaMatch &&
        ctrlMatch &&
        shiftMatch &&
        altMatch &&
        metaMatch
      ) {
        event.preventDefault();
        handler(event);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [key, handler, options]);
}

// // 일반 키
// useKeyPress("Enter", handler);

// // Ctrl/Cmd + 키
// useKeyPress("c", handler, { ctrlOrMeta: true });

// // Shift + 키
// useKeyPress("Delete", handler, { shiftKey: true });

// // Ctrl/Cmd + Shift + 키
// useKeyPress("z", handler, { ctrlOrMeta: true, shiftKey: true });
