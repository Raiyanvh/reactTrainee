const BASE_API = import.meta.env.VITE_API_URL;

export async function request(path, options = {}){
    const response = await fetch (`${BASE_API}${path}`, options);
    // console.log(response);

    if(!response.ok){
        throw new Error(`Request Status (${response.status})`);
    }

    return response.json();
}

