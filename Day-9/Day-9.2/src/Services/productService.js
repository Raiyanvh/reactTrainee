import { request } from "./apiClient";

export function getUsers({limit = 30, signal} ={}){
    return request(`/users?limit=${limit}`, {signal});
}

export function getDebounced({signal} ={}){
    return request('/users?limit=0', {signal});
}