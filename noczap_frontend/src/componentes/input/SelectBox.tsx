import { Box, Select, Text } from "@radix-ui/themes";
import React from "react";

interface SelectBoxProps {
  htmlFor: string;
  label: string;
  placeholder?: string;
  name: string;
  id?: string;
  required?: boolean;
  options: { value: string; label: string }[];
}

export const SelectBox: React.FC<SelectBoxProps> = ({
  htmlFor,
  label,
  placeholder,
  name,
  id,
  required,
  options,
}) => {
  return (
    <Box maxWidth="32rem">
      <Box mb="2">
        <Text as="label" htmlFor={htmlFor}>
          {label}
        </Text>
      </Box>
      <Select.Root name={name} required={required}>
        <Select.Trigger placeholder={placeholder} id={id}/>
        <Select.Content>
          {options.map((option) => (
            <Select.Item key={option.value} value={option.value}>
              {option.label}
            </Select.Item>
          ))}
        </Select.Content>
      </Select.Root>
    </Box>
  );
};
