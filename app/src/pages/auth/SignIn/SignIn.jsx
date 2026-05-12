import {
    Box,
    Button,
    Center,
    Checkbox,
    Container,
    FormControl,
    FormErrorMessage,
    FormLabel,
    HStack,
    Input,
    Stack,
    Text,
    useToast
} from "@chakra-ui/react";

import { Form, Formik } from "formik";
import { Link } from "react-router-dom";
import * as Yup from "yup";
import Card from "../../../components/Card";
import { useMutation } from "react-query";
import { signinUser } from "../../../api/query/userQuery";
import useAuth from "../../../hooks/useAuth";

const signinSchema = Yup.object({

    email: Yup.string()
        .email("Invalid email")
        .required("Email is required"),

    password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
});

export default function SignUp() {

    const {login} = useAuth();
    const toast = useToast();

    const { mutate, isLoading, } = useMutation({
        mutationKey: ["signin"],
        mutationFn: signinUser,
        onSuccess: (data) => {
            console.log(data);
            const {token} = data;
            if(token){
                login(token);
            }
        },
        onError: (error) => {
            toast({
                title: "Signin Error Occurred.",
                description: error.message,
                status: "error",
                duration: 2000,
            });
        }
    })

    return (
        <Container>
            <Center minH="100vh">
                <Card>
                    <Text textStyle="h1" fontWeight="medium">
                        Welcome to Crypto App
                    </Text>

                    <Text textStyle="p2" color="black.60" mt="2">
                        Enter your credentials to access the account.
                    </Text>

                    <Formik
                        initialValues={{
                            email: "",
                            password: ""
                        }}
                        validationSchema={signinSchema}
                        onSubmit={(values) => {
                            console.log("Submitted:", values);
                            mutate(values);
                        }}
                    >
                        {({
                            errors,
                            touched,
                            values,
                            handleChange,
                            handleBlur,
                        }) => (
                            <Form>
                                <Stack mt="6" spacing={4}>

                                    <FormControl
                                        isInvalid={errors.email && touched.email}
                                    >
                                        <FormLabel>Email</FormLabel>

                                        <Input
                                            name="email"
                                            type="email"
                                            value={values.email}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                        />

                                        <FormErrorMessage>
                                            {errors.email}
                                        </FormErrorMessage>
                                    </FormControl>

                                    <FormControl
                                        isInvalid={
                                            errors.password && touched.password
                                        }
                                    >
                                        <FormLabel>Password</FormLabel>

                                        <Input
                                            name="password"
                                            type="password"
                                            value={values.password}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                        />

                                        <FormErrorMessage>
                                            {errors.password}
                                        </FormErrorMessage>
                                    </FormControl>

                                    <HStack justify="space-between">
                                        <Checkbox>
                                            <Text textStyle="p3">Remember Me</Text>
                                        </Checkbox>
                                        <Link to="/forgot-password">
                                            <Text textStyle="p3" as="span" color="p.purple">
                                                Forgot password?
                                            </Text>
                                        </Link>
                                    </HStack>

                                    <Box>
                                        <Button w="full" type="submit" isLoading={isLoading}>Login</Button>
                                        <Link to="/signup">
                                            <Button variant="outline" mt="3" w="full">
                                                Register Account
                                            </Button>
                                        </Link>
                                    </Box>

                                </Stack>
                            </Form>
                        )}
                    </Formik>
                </Card>
            </Center>
        </Container>
    );
}