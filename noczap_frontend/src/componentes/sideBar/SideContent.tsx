import { Box, Flex, Link } from "@radix-ui/themes";
import React from "react";

export const SideContent: React.FC = () => {
  return (
    <Box
      maxWidth="32rem"
      style={{
        width: "15rem",
        height: "40rem",
        backgroundColor: "var(--gray-2)",
      }}
    >
      <Flex direction="column">
        <nav>
          <ul>
            <li>
              <Link href="#">Atendimento</Link>
            </li>
            <li>
              <Link href="#">Outro Link</Link>
            </li>
          </ul>
        </nav>
      </Flex>
    </Box>
  );
};
