import axios, { AxiosError, AxiosResponse } from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
});

api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response.data;
  },
  (error: AxiosError) => {
    throw error?.response?.data ?? error?.message;
  }
);

// api.interceptors.request.use(async (req) => {
//   const authorization = req.headers['Authorization'];
//   if (!authorization) return req;
//   if (
//     authorization === undefined ||
//     authorization === 'Bearer null' ||
//     authorization === 'Bearer undefined' ||
//     'null'
//   ) {

//     const token = 'some token';
//     req.headers['Authorization'] = `Bearer ${token}`;
//   }

//   return req;
// });
export default api;
