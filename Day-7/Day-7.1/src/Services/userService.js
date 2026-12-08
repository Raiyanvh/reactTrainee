import { request } from "./apiClient";

export function getProductsById({productId, signal} = {}) {
    return request(`/products/${productId}`, {signal});
}

export function productsList({limit = 10, signal} = {}){
    return request(`/products?limit=${limit}`, {signal});
}