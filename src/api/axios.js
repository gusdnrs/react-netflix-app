import axios from "axios";

const instance = axios.create({
    baseURL: 'https://api.themoviedb.org/3',
    params: {
        api_key: 'dec0fd92374fa85dce861c1d04c36afa',
        language: 'ko-KR',
    }
});

export default instance;