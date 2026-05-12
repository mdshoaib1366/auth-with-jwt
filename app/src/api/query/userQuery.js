import Axios from "../axios";

const USER_URL = '/user'

export const signinUser = async ({ email, password }) => {
    try {
        const { data } = await Axios.post(`${USER_URL}/signin`, {
            email,
            password
        });
        return data;
    } catch (error) {
        console.log(error);
        throw new Error(
            error.response?.data?.message || error.message,
            { cause: error }
        );
    }
};

export const signupUser = async ({ email, password, firstName, lastName }) => {
    try {
        const { data } = await Axios.post(`${USER_URL}/signup`, {
            email,
            password,
            firstName,
            lastName,
        });
        return data;
    } catch (error) {
        console.log(error);
        throw new Error(
            error.response?.data?.message || error.message,
            { cause: error }
        );
    }
};

export const sendVerificationMail = async ({ email }) => {
    try {
        const { data } = await Axios.post(`${USER_URL}/send-verification-mail`, {
            email
        });
        return data;
    } catch (error) {
        console.log(error);
        throw new Error(
            error.response?.data?.message || error.message,
            { cause: error }
        );
    }
};

export const verifyUserEmailForSignup = async ({ token }) => {
    try {
        const { data } = await Axios.post(`${USER_URL}/verfiy-user-mail`, {
            token
        });
        return data;
    } catch (error) {
        console.log(error);
        throw new Error(
            error.response?.data?.message || error.message,
            { cause: error }
        );
    }
};

export const sendForgotMail = async ({ email }) => {
    try {
        const { data } = await Axios.post(`${USER_URL}/forgot-password`, {
            email
        });
        return data;
    } catch (error) {
        console.log(error);
        throw new Error(
            error.response?.data?.message || error.message,
            { cause: error }
        );
    }
};

export const verifyForgotToken = async ({ token , password}) => {
    try {
        const { data } = await Axios.post(`${USER_URL}/verify-forgot-mail`, {
            token,
            password
        });
        return data;
    } catch (error) {
        console.log(error);
        throw new Error(
            error.response?.data?.message || error.message,
            { cause: error }
        );
    }
};