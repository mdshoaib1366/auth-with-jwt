import { Box, Button, Center, Icon, Text, useToast, VStack } from "@chakra-ui/react";
import { useEffect, useMemo } from "react";
import { MdMail } from "react-icons/md";
import { useMutation } from "react-query";
import { useParams } from "react-router-dom";
import { sendVerificationMail } from "../../../api/query/userQuery";
import Card from "../../../components/Card";

export default function RegisterEmailVerify() {
    const toast = useToast();
    const {email} = useParams();

    console.log(email);
    
   const decodedEmail = useMemo(() => {
        try {
            return email ? decodeURIComponent(email) : "";
        } catch {
            return "";
        }
    }, [email]);

    if (decodedEmail === "") {
        return <Center h="100vh">Invalid Email</Center>
    }

    console.log(location.state);
    
    const { mutate, isLoading } = useMutation({
        mutationKey: ["register-email-verification"],
        mutationFn: sendVerificationMail,
        onSuccess: (data) => { console.log(data) },
        onError: (error) => {
            toast({
                title: "Send Verification Error Occurred.",
                description: error.message,
                status: "error",
                duration: 2000,
            });
        },
        
    });

    useEffect(() => {
        if(decodedEmail){
            mutate({email: decodedEmail})
        }
    },[decodedEmail]);

    return (
        <Center minH="100vh">
            
                
                    <Card
                        p={{
                            base: "2",
                            md: "8"
                        }}
                    >
                        <VStack spacing="4">
                            <Icon as={MdMail} boxSize="46px" color="p.purple" />
                            <Text textStyle="4" fontWeight="medium" color="p.purple">Email Verification</Text>
                            <Text textAlign="center" textStyle="p2" color="black.60"> We have sent you an email verification to{" "}
                                <Box as="b" color="p.black">
                                    {email}
                                </Box>
                                . If you didn’t receive it, click the button below.
                            </Text>
                            <Button w={{
                                base: "20rem",
                                md: "full"
                            }}
                                variant="outline"
                                onClick={() => mutate({email: decodedEmail})}
                                isLoading={isLoading}
                            >
                                Re-Send Email
                            </Button>
                        </VStack>
                    </Card>
            
        </Center>
    );
}