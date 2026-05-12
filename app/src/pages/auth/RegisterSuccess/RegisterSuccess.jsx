import { Box, Button, Center, Icon, Spinner, Text, useToast, VStack } from "@chakra-ui/react";
import { BsPatchCheckFill } from "react-icons/bs";
import { Link, useNavigate, useParams } from "react-router-dom";
import Card from "../../../components/Card";
import { useQuery } from "react-query";
import { verifyUserEmailForSignup } from "../../../api/query/userQuery";

export default function RegisterSuccess() {

    const {token} = useParams();
    const toast = useToast();
    const navigate = useNavigate();
    console.log(token);
    

    const { isLoading, isSuccess} = useQuery({
        queryKey: ["verify-email-token"],
        queryFn: () => verifyUserEmailForSignup({token}),
        enabled: !!token,
        onError: (error) => {
            toast({
                title: "SignUp Error.",
                description: error.message,
                status: "error",
            }); 

            navigate("/signup")
        },
    }); 

    if(isLoading) {
        return (
            <Center h="100vh">
                <Spinner />
            </Center>
        )
    }

    return (
        <Center minH="100vh">
           {
            isSuccess && (
                 <Card
                p={{
                    base: "2",
                    md: "8"
                }}
            >
                <VStack spacing="4">
                    <Icon as={BsPatchCheckFill} boxSize="46px" color="green" />
                    <Text textStyle="4" fontWeight="medium" color="p.purple">Successfully Registration</Text>
                    <Text textAlign="center" textStyle="p2" color="black.60">
                        Hurray! You have successfully created your account. Enter the
                        app to explore all it’s features.
                    </Text>
                    <Box w="full" textAlign="center">
                        <Link to="/signin">
                            <Button w={{
                                base: "20rem",
                                md: "full"
                            }}
                        
                            >
                                Enter the app
                            </Button>
                        </Link>
                    </Box>
                </VStack>
            </Card>
            )
           }
        </Center>
    );
}