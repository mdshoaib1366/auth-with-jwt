import {
    Button,
    Center,
    Checkbox,
    Container,
    Flex,
    FormControl,
    FormErrorMessage,
    FormLabel,
    Input,
    Stack,
    Text,
    useToast,
} from "@chakra-ui/react";

import { Form, Formik } from "formik";
import { useMutation } from "react-query";
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { signupUser } from "../../../api/query/userQuery";
import Card from "../../../components/Card";
import { useState } from "react";

const signupSchema = Yup.object({
    name: Yup.string()
        .min(2, "Name is too short")
        .required("Name is required"),

    surname: Yup.string()
        .required("Surname is required"),

    email: Yup.string()
        .email("Invalid email")
        .required("Email is required"),

    password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),

    repeatPassword: Yup.string()
        .oneOf([Yup.ref("password"), null], "Passwords must match")
        .required("Repeat password is required"),

    agreeToTerms: Yup.boolean()
        .oneOf([true], "You must accept terms"),
});

export default function SignUp() {
    
    const navigate = useNavigate();

    const toast = useToast();

    const { mutate, isLoading, } = useMutation({
        mutationKey: ["signup"],
        mutationFn: signupUser,
        onSuccess: (_, variables) => {
            console.log(variables.email);
            navigate(`/register-email-verify/${encodeURIComponent(variables.email)}`);
           
        },
        onError: (error) => {
            toast({
                title: "Signin Error Occurred.",
                description: error.message,
                status: "error",
                duration: 2000,
            });
        }
    });

    return (
        <Container>
            <Center minHeight="100vh">
                <Card>
                    <Text textStyle="h1" fontWeight="medium">
                        Welcome to Crypto App
                    </Text>

                    <Text textStyle="p2" color="black.60" mt="2">
                        Create a free account by filling data below.
                    </Text>

                    <Formik
                        initialValues={{
                            name: "",
                            surname: "",
                            email: "",
                            password: "",
                            repeatPassword: "",
                            agreeToTerms: false,
                        }}
                        validationSchema={signupSchema}
                        onSubmit={(values) => {
                            console.log("Submitted:", values);
                            // setEmail((prev) => prev = values.email);
                            mutate({
                                firstName: values.name,
                                lastName: values.surname,
                                email: values.email,
                                password: values.password
                            });
                            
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
                                    <Flex gap="4">
                                        <FormControl
                                            isInvalid={errors.name && touched.name}
                                        >
                                            <FormLabel>Name</FormLabel>

                                            <Input
                                                name="name"
                                                value={values.name}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                            />

                                            <FormErrorMessage>
                                                {errors.name}
                                            </FormErrorMessage>
                                        </FormControl>

                                        <FormControl
                                            isInvalid={
                                                errors.surname && touched.surname
                                            }
                                        >
                                            <FormLabel>Surname</FormLabel>

                                            <Input
                                                name="surname"
                                                value={values.surname}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                            />

                                            <FormErrorMessage>
                                                {errors.surname}
                                            </FormErrorMessage>
                                        </FormControl>
                                    </Flex>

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

                                    <FormControl
                                        isInvalid={
                                            errors.repeatPassword &&
                                            touched.repeatPassword
                                        }
                                    >
                                        <FormLabel>Repeat Password</FormLabel>

                                        <Input
                                            name="repeatPassword"
                                            type="password"
                                            value={values.repeatPassword}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                        />

                                        <FormErrorMessage>
                                            {errors.repeatPassword}
                                        </FormErrorMessage>
                                    </FormControl>

                                    <FormControl
                                        isInvalid={
                                            errors.agreeToTerms &&
                                            touched.agreeToTerms
                                        }
                                    >
                                        <Checkbox
                                            name="agreeToTerms"
                                            isChecked={values.agreeToTerms}
                                            onChange={handleChange}
                                        >
                                            I agree to Terms and Conditions
                                        </Checkbox>

                                        <FormErrorMessage>
                                            {errors.agreeToTerms}
                                        </FormErrorMessage>
                                    </FormControl>

                                    <Button type="submit" isLoading={isLoading}>
                                        Create Account
                                    </Button>

                                    <Text
                                        textStyle="p3"
                                        color="black.60"
                                        textAlign="center"
                                    >
                                        Already have account?
                                        <Link to="/signin">
                                            <Text as="span" color="purple.500">
                                                {" "}
                                                Log In
                                            </Text>
                                        </Link>
                                    </Text>
                                </Stack>
                            </Form>
                        )}
                    </Formik>
                </Card>
            </Center>
        </Container>
    );
}