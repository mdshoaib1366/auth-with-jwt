import { Box, Container, Flex, useDisclosure } from "@chakra-ui/react";
import SideDrawer from "./SideDrawer";
import Sidenav from "./Sidenav";
import Topnav from "./Topnav";

export default function DashboardLayout({ title, children }) {

    const {isOpen, onClose, onOpen} = useDisclosure();

    return (
        <Flex >
            <Box
                display={{
                    base: "none",
                    lg: "flex"
                }}
            > 
                <Sidenav />
            </Box>
            <SideDrawer isOpen={isOpen} onClose={onClose} />
            <Box flexGrow={1}>
                <Topnav title={title} onOpen={onOpen}/>
                <Container overflowX="hidden" overflowY="auto" h="calc(100vh - 88px)" maxW="70rem" mt="6">{children}</Container>
            </Box>
        </Flex>
    );
}