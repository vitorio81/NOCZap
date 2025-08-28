import { PlusIcon } from "@radix-ui/react-icons";
import { Button } from "@radix-ui/themes";

export const ButtonNew: React.FC<React.ComponentProps<typeof Button>> = (
  props
) => {
  return (
    <Button {...props}>
      <PlusIcon /> Nova Tarefa
    </Button>
  );
};
