import { environment } from '../../../environments/environment';

export const API_BASE_URL = environment.apiUrl;

export interface AuthEndPoint {
  login: string;
  logout: string;
  refreshToken: string;
  register: string;
}
export interface ProductEndPoint {
  all: string;
  byId: (id: number) => string;
  byCategory: (category: string) => string;
  categories: string;
}
export interface CartEndPoints {
  all: string;
  byUserId: (userId: number) => string;
  add: string;
  update: (id: number) => string;
  delete: (id: number) => string;
}
export interface ApiEndPoints {
  products: ProductEndPoint;
  carts: CartEndPoints;
  auth?: AuthEndPoint;
}
export const ApiEndPoints: ApiEndPoints = {
  products: {
    all: `${API_BASE_URL}/products`,
    byId: (id: number) => `${API_BASE_URL}/products/${id}`,
    byCategory: (category: string) => `${API_BASE_URL}/products/category/${category}`,
    categories: `${API_BASE_URL}/products/categories`,
  },
  carts: {
    all: `${API_BASE_URL}/carts`,
    byUserId: (userId: number) => `${API_BASE_URL}/carts/user/${userId}`,
    add: `${API_BASE_URL}/carts`,
    update: (id: number) => `${API_BASE_URL}/carts/${id}`,
    delete: (id: number) => `${API_BASE_URL}/carts/${id}`,
  },
  // auth: {
  //   login: `${API_BASE_URL}/auth/login`,
  //   logout: `${API_BASE_URL}/auth/logout`,
  //   refreshToken: `${API_BASE_URL}/auth/refresh`,
  //   register: `${API_BASE_URL}/auth/register`,
  // },
};
