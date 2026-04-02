const API = import.meta.env.VITE_API_BASE_URL;

export const registerEmployee = async (
    payload : {
        name : string,
        email : string,
        phone : string,
        password : string,
        address : string,
        role : string,
        designation : string,
        reportingManagerId : string,
        status : string,
        skills : string[],
        projects : string[],
    }
) => {
    try {
        const response = await fetch(`${API}/employee/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });
        return await response.json();
    } catch(error : any) {
        throw new Error(error.message);
    }
};

export const loginEmployee = async (
    payload : {
        email : string,
        password : string
    }
) => {
    try {
        const response = await fetch(`${API}/employee/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });
        return await response.json();
    } catch(error : any) {
        throw new Error(error.message);
    }
};