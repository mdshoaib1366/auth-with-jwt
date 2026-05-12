import { Box, Center, Icon, Text, VStack } from "@chakra-ui/react";
import { BsPatchCheckFill } from "react-icons/bs";
import { useParams } from "react-router-dom";
import Card from "../../../components/Card";

export default function ForgetPasswordSent() {

    const { email } = useParams();

    return (
        <Center minH="100vh">
            <Card
                p={{
                    base: "2",
                    md: "8"
                }}
            >
                <VStack spacing="4">
                    <Icon as={BsPatchCheckFill} boxSize="46px" color="green" />
                    <Text textStyle="4" fontWeight="medium" color="p.purple">Password Sent Successfully </Text>
                    <Text textAlign="center" textStyle="p2" color="black.60">
                        We have sent instructions on how to reset your password to{" "}

                        <Box as="b" color="p.black">
                            {email}
                        </Box>{" "}
                        Please follow the instructions from the email. We have sent you an
                        email verification to{" "}

                    </Text>
                </VStack>
            </Card>
        </Center>
    );
}