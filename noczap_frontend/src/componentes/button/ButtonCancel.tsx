import { Cross1Icon, Cross2Icon } from "@radix-ui/react-icons"
import { Button } from "@radix-ui/themes"

export const ButtonCancel: React.FC<React.ComponentProps<typeof Button>> = (props) => {
    return (
        <Button { ... props} color="gray" variant="soft">
            <Cross2Icon/> Cancelar
        </Button>
    )
}