import { Box, Flex, Heading } from "@radix-ui/themes";
import { CreateTaskForm } from "./componentes/form/CreateTaksForm";
import { SideBar } from "./componentes/sideBar/SideBar";
import { NavBar } from "./componentes/navbar/NavBar";

function App() {
  const navBarHeight = "4rem";
  const sideBarWidth = "15rem";
  const gap = "5px";

  return (
    <Flex direction="column" minHeight="100vh">
      {/* NavBar fixa no topo com z-index alto para garantir que ela sempre estará por cima */}
      <Box
        position="fixed"
        top="0"
        left="0"
        right="0"
        height={navBarHeight}
        style={{ zIndex: 20 }}
      >
        <NavBar />
      </Box>

      {/* Conteúdo da página: SideBar e Main Content */}
      <Flex mt={navBarHeight} flexGrow="1">
        {/* SideBar com position="fixed" para que ela ocupe todo o espaço lateral */}
        <Box
          position="fixed"
          left="0"
          bottom="0"
          top={`calc(${navBarHeight} + ${gap})`}
          width={sideBarWidth}
          style={{ zIndex: 10 }} // z-index menor que a NavBar
        >
          <SideBar />
        </Box>

        {/* Conteúdo Principal da página, que começa após a barra lateral. */}
        <Box flexGrow="1" ml={sideBarWidth} p="4">
          <Flex align="center" gap="4">
            <CreateTaskForm />
          </Flex>
          {/* Outro conteúdo da página */}
        </Box>
      </Flex>
    </Flex>
  );
}

export default App;
