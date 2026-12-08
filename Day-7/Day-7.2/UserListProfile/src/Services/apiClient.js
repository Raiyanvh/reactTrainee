const BASE_API = import.meta.env.VITE_API_URL;

export async function apiClient(path, option = {}){
    const response = await fetch(`${BASE_API}${path}`, option);

    if(!response.ok){
        throw new Error(`Resonpse Status: ${response.status}`);
    }

    return response.json(); 
}

