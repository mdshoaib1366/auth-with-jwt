import {
    Button,
    Center,
    FormControl,
    FormErrorMessage,
    FormLabel,
    Input,
    Spinner,
    Stack,
    Text,
    useQuery,
    useToast
} from "@chakra-ui/react";

import { Form, Formik } from "formik";
import { useNavigate, useParams } from "react-router-dom";
import * as Yup from "yup";
import { verifyForgotToken } from "../../../api/query/userQuery";
import Card from "../../../components/Card";
import { useMutation } from "react-query";

export default function ResetPassword() {

    const resetPasswordSchema = Yup.object({

        password: Yup.string()
            .min(6, "Password must be at least 6 characters")
            .required("Password is required"),

        repeatPassword: Yup.string()
            .oneOf([Yup.ref("password"), null], "Passwords must match")
            .required("Repeat password is required"),
    });


    const { token } = useParams();
    const toast = useToast();
    const navigate = useNavigate();
    console.log(token);


    const { mutate, isLoading, } = useMutation({
        mutationKey: ["verify-forgot-token"],
        mutationFn: verifyForgotToken,
        enabled: !!token,
        onError: (error) => {
            toast({
                title: "SignUp Error.",
                description: error.message,
                status: "error",
            });

            navigate("/signup")
        },
        onSettled: () => {
            navigate("/reset-password-success")
        },
    });

    if (isLoading) {
        return (
            <Center h="100vh">
                <Spinner />
            </Center>
        )
    }

    return (
        <Center minH="100vh">
            <Card
                p={{
                    base: "4",
                    md: "8"
                }}
            >

                <Text textStyle="h1" fontWeight="medium" color="p.purple"> Reset Password </Text>
                <Text mt="2" textAlign="left" textStyle="p2" color="black.60">
                    Enter your new password.
                </Text>

                <Formik
                    initialValues={{
                        password: "",
                        repeatPassword: ""
                    }}
                    onSubmit={(values) => {
                        console.log("Submitted:", values);
                        mutate({ token, password: values.password })
                    }}
                    validationSchema={resetPasswordSchema}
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
                                    isInvalid={
                                        errors.password && touched.password
                                    }
                                >
                                    <FormLabel>New Password</FormLabel>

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
                                    <FormLabel>New Repeat Password</FormLabel>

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
                                <Button w="full" type="submit" >Reset Password</Button>


                            </Stack>
                        </Form>
                    )}
                </Formik>

            </Card>
        </Center>
    );
}