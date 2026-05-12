import {
    Button,
    Center,
    FormControl,
    FormErrorMessage,
    FormLabel,
    Icon,
    Input,
    Stack,
    Text,
    useToast
} from "@chakra-ui/react";

import { Form, Formik } from "formik";
import { AiOutlineArrowLeft } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import Card from "../../../components/Card";
import { useMutation } from "react-query";
import { sendForgotMail } from "../../../api/query/userQuery";
import { useState } from "react";

export default function ForgotPassword() {

    const toast = useToast();
    const navigate = useNavigate();
    const [email, setEmail] = useState("");

    const forgotPasswordSchema = Yup.object({

        email: Yup.string()
            .email("Invalid email")
            .required("Email is required"),
    });

    const { mutate, isLoading } = useMutation({
        mutationKey: "forgot-email",
        mutationFn: sendForgotMail,
        onSettled: (data) => {
            console.log(data);
            if(email){
                navigate(`/forgot-success/${email}`)
            }
        },
        onError: (error) => {
            toast({
                title: "Forgot mail Error.",
                description: error.message,
                status: "error",
            })
        },
    });

    return (
        <Center minH="100vh">
            <Card
                p={{
                    base: "4",
                    md: "8"
                }}
            >
                <Link to="/signin">
                    <Icon as={AiOutlineArrowLeft} boxSize="7" />
                </Link>
                <Text mt="4" textStyle="h1" fontWeight="medium" color="p.purple"> Forgot Password </Text>
                <Text mt="4" textAlign="left" textStyle="p2" color="black.60">
                    Enter your email address for which account you want to reset your
                    password.
                </Text>

                <Formik
                    initialValues={{
                        email: "",
                    }}
                    onSubmit={(values) => {
                        console.log("Submitted:", values);
                        mutate({ email: values.email });
                        setEmail((prev) => prev = values.email);
                    }}
                    validationSchema={forgotPasswordSchema}
                >
                    {({
                        errors,
                        touched,
                        values,
                        handleChange,
                        handleBlur,
                    }) => (
                        <Form>
                            <Stack mt="4" spacing={4}>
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

                                <Button w="full" type="submit" isLoading={isLoading}>Reset Password</Button>

                            </Stack>
                        </Form>
                    )}
                </Formik>

            </Card>
        </Center>
    );
}