import { useState } from "react";

interface initialValue {
  [key: string]: boolean;
}

export const useToggles = (initialValue: initialValue) => {
  const [states, setStates] = useState(initialValue);

  const handleToggles = (modalKey: string) => {
    setStates((prev) => ({
      ...prev,
      [modalKey]: !prev[modalKey],
    }));
  };
  const reset = () => {
    setStates(initialValue);
  };
  const handleAllFalse = () => {
    setStates((prev) => {
      return Object.keys(prev).reduce((acc, key) => {
        acc[key] = false;
        return acc;
      }, {} as initialValue);
    });
  };
  const handleAllTrue = () => {
    setStates((prev) => {
      return Object.keys(prev).reduce((acc, key) => {
        acc[key] = true;
        return acc;
      }, {} as initialValue);
    });
  };
  return {
    states,
    handleToggles,
    setStates,
    reset,
    handleAllFalse,
    handleAllTrue,
  } as const;
};
