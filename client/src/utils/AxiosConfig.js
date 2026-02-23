import axios from 'axios';
export const instance = axios.create({
    baseURL: process.env.NODE_ENV === 'production' ? '/' : 'http://localhost:1234/',
    timeout: 30000
});

export default function setAuthorizationToken(token) {
    if (token) {
        instance.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    } else {
        delete instance.defaults.headers.common['Authorization'];
    }
}
// instance.interceptors.request.use(function (config) {
//     // Do something before request is sent
//     // console.log("Request Interceptor Call"+localStorage.tokenId );
//     // config.headers['token']=localStorage.tokenId;
//     return config;
//   }, function (error) {
//     // Do something with request error
//     return Promise.reject(error);
//   });