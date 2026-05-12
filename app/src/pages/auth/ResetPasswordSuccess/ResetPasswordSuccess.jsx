import { Box, Button, Center, Icon, Text, VStack } from "@chakra-ui/react";
import { BsPatchCheckFill } from "react-icons/bs";
import { Link } from "react-router-dom";
import Card from "../../../components/Card";

export default function ResetPasswordSuccess() {

    return (
        <Center minH="100vh">
            <Card
                p={{
                    base: "2",
                    md: "10"
                }}
            >
                <VStack spacing="4">
                    <Icon as={BsPatchCheckFill} boxSize="46px" color="green" />
                    <Text textStyle="4" fontWeight="medium" color="p.purple">Password Reset Done</Text>
                    <Text textAlign="center" textStyle="p2" color="black.60">
                         Now you can access you account.
                    </Text>
                    <Box w="full" textAlign="center">
                        <Link to="/signin">
                            <Button w={{
                                base: "20rem",
                                md: "full"
                            }}
                        
                            >
                                Sign In
                            </Button>
                        </Link>
                    </Box>
                </VStack>
            </Card>
        </Center>
    );
}