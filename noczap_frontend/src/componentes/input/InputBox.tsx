import { Box, Text, TextField } from "@radix-ui/themes";

interface InputBoxProps {
  htmlFor: string;
  label: string;
  placeholder?: string;
  name: string;
  id?: string;
  autoFocus?: boolean;
  required?: boolean;
  type?: 'date' | 'datetime-local' | 'email' | 'hidden' | 'month' | 'number' | 'password' | 'search' | 'tel' | 'text' | 'time' | 'url' | 'week';
} 

export const InputBox: React.FC<InputBoxProps> = ({
  htmlFor,
  label,
  placeholder,
  name,
  id,
  autoFocus,
  required,
  type = "text",
}) => {
  return (
    <Box maxWidth="32rem">
      <Box mb="2">
        <Text as="label" htmlFor={htmlFor}>
          {label}
        </Text>
      </Box>
      <TextField.Root
        placeholder={placeholder}
        name={name}
        id={id}
        type={type}
        autoFocus={autoFocus}
        required={required}
      />
    </Box>
  );
};
