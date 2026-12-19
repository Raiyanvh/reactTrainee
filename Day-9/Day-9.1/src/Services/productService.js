import { request } from "./apiClient";

export function getProducts({signal} ={}){
    return request('/products?limit=0', {signal});
}

export function getCategories({signal} ={}){
    return request('/products/category-list', {signal});
}

