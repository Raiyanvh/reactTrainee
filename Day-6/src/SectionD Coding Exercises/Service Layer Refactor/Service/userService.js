import {request} from './apiClient'

// console.log(await request('/users'));

export function getUsers({limit = 10, signal} = {}){
    return request(`/users?limit=${limit}&skip=10`, {signal});
}