import { apiClient } from "./apiClient";


export function getUsers({limit = 10, signal} ={}){
    return apiClient(`/users?limit=${limit}`, signal);
}

export function getUsersById({id, singal} = {}){
    return apiClient(`/users/${id}`, singal);
}