import { UploadIcon } from "@radix-ui/react-icons";
import { Button } from "@radix-ui/themes";

export const ButtonSubmit: React.FC<React.ComponentProps<typeof Button>> = (
  props
) => {
  return (
    <Button {...props} type="submit">
      <UploadIcon /> Criar Tarefa
    </Button>
  );
};
