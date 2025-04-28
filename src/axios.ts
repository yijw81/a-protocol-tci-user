import axios from 'axios';
import type { AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios';

const getAuthorizationToken = (): string => {
  const name = 'authorization=';
  const decodedCookie = decodeURIComponent(document.cookie);
  const ca = decodedCookie.split(';');
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) === ' ') {
      c = c.substring(1);
    }
    if (c.indexOf(name) === 0) {
      return c.substring(name.length, c.length);
    }
  }
  return '';
};

function addQueryToPath(path: string, params: Record<string, string>): string {
  const query = new URLSearchParams(params).toString();
  return `${path}${path.includes('?') ? '&' : '?'}${query}`;
}

const instance: AxiosInstance = axios.create({
  baseURL: 'http://localhost:3000',
  // baseURL: 'https://alpha-api.scentdiah.com',
  // baseURL: 'https://api.scentdiah.com',
  timeout: 3000,
});

instance.defaults.headers.common['Accept'] = 'application/json';
instance.defaults.withCredentials = true;

// 요청 인터셉터 추가
instance.interceptors.request.use(
  (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
    const token = getAuthorizationToken();
    if (token && config.headers) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }

    if ( document.location.host.startsWith('localhost') && document.location.href.search ) {
      const params = new URLSearchParams(window.location.search);
      if (params.has('subDomain')) {
        const subDomain = params.get('subDomain') as string;
        config.url = addQueryToPath(config.url || '', { host: subDomain });
      }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 응답 인터셉터 추가
instance.interceptors.response.use(
  (response: AxiosResponse): AxiosResponse => {
    return response;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default instance;
