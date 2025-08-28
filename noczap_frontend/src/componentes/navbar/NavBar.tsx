// NavBar.tsx
import { ClipboardIcon, GearIcon, HomeIcon, MagnifyingGlassIcon, QuestionMarkCircledIcon } from "@radix-ui/react-icons";
import { Box, Flex, Link, Heading, TextField } from "@radix-ui/themes";

export function NavBar() {
  return (
    <Box
      style={{
        backgroundColor: "var(--gray-2)",
        // A Box pai deve ter a largura de 100%
        width: "100%",
        padding: "0 1rem",
        height: "100%",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Flex
        flexGrow="1"
        gap="4"
        justify="between"
        style={{ listStyle: "none", padding: 0 }}
      >
        <Box>
          <Heading as="h1" size="8" weight="light">
            NOCZap
          </Heading>
        </Box>

        <Box flexGrow="1" style={{ maxWidth: "400px", margin: "0 auto" }}>
          <TextField.Root placeholder="Pesquisar...">
            <TextField.Slot>
              <MagnifyingGlassIcon />
            </TextField.Slot>
          </TextField.Root>
        </Box>

        <Flex gap="4" style={{ listStyle: "none", padding: 0 }}>
          <li>
            <Flex direction="column">
              <Link href="#"><HomeIcon /></Link>
            </Flex>
          </li>
          <li>
            <Link href="#"><QuestionMarkCircledIcon/></Link>
          </li>
          <li>
            <Link href="#"><GearIcon/></Link>
          </li>
        </Flex>
      </Flex>
    </Box>
  );
}
