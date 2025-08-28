import { HamburgerMenuIcon } from "@radix-ui/react-icons";
import { Button } from "@radix-ui/themes";

export const ButttonMenu: React.FC<React.ComponentProps<typeof Button>> = (props) => {
    return (
      <Button {...props} color="gray" variant="soft">
        <HamburgerMenuIcon />
      </Button>
    );
}