import { useCallback, useState } from "react";

import type { InputState, TouchedState } from "@/types";

export function useInputs(initialState: InputState) {
  const [state, setState] = useState<InputState>(initialState);
  const [touchedState, setTouchedState] = useState<TouchedState>({});

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement> | { name: string; value: string }
  ) => {
    let name = "";
    let value = "";
    if ("target" in e) {
      name = (e as React.ChangeEvent<HTMLInputElement>).target.name;
      value = (e as React.ChangeEvent<HTMLInputElement>).target.value;
    } else {
      name = (e as { name: string; value: string }).name;
      value = (e as { name: string; value: string }).value;
    }
    setState((prev) => ({
      ...prev,
      [name]: value.trim(),
    }));
    if (!touchedState[name]) setTouched(name);
  };

  const setTouched = (name: string) => {
    setTouchedState((prev) => ({ ...prev, [name]: true }));
  };

  const reset = useCallback(() => {
    setState(initialState);
    setTouchedState({});
  }, [initialState]);

  return {
    state,
    handleInputs: onChange,
    reset,
    setState,
    touchedState,
    setTouched,
  };
}
