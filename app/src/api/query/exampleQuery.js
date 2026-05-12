import Axios from "../axios";

const fetchExample = async () => {
    try {
        const { data } = await Axios.get("/");
        return data;
    } catch (error) {
        console.log(error);
        throw new Error(
            error.response?.data?.message || error.message,
            { cause: error }
        );
    }
};

export default fetchExample;