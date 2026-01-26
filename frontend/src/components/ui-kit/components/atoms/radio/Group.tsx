import React, { useEffect, createContext, useState } from "react";

export const RadioGroupContext = createContext<{
  value?: string;
  size?: "small" | "medium";
  onChange?: (value: string) => void;
}>({});

interface Props {
  value?: string;
  onChange?: (value: string) => void;
  size?: "small" | "medium";
  children: React.ReactNode;
}

const RadioGroup = (props: Props) => {
  const { value, onChange, size, children } = props;
  const [selectedValue, setSelectedValue] = useState<string | undefined>(value || "");

  useEffect(() => {
    setSelectedValue(value);
  }, [value]);

  const handleValueChange = (newValue: string) => {
    if (onChange) {
      onChange(newValue);
    } else {
      setSelectedValue(newValue);
    }
  };

  return (
    <RadioGroupContext.Provider value={{ value: selectedValue, size, onChange: handleValueChange }}>
      {children}
    </RadioGroupContext.Provider>
  );
};

export default RadioGroup;
