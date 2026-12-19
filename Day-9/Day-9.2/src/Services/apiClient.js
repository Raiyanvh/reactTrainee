const BASE_URL= import.meta.env.VITE_API_URL;


export async function request(path, option ={}){
    const resonpse = await fetch(`${BASE_URL}${path}`, option);

    if(!resonpse.ok){
        throw new Error(`Status request: ${resonpse.status}`);
    }

    return resonpse.json();
}