import axios from "axios";
import {getTokens, setTokens} from "../utils/tokens";
import {baseURL} from "../app/config/config";



const $host = axios.create({
    baseURL,
    timeout: 30000
})

const $authHost = axios.create({
    baseURL,
    headers: {
        Authorization: 'Bearer ' + getTokens().access_token,
    },
})

$authHost.interceptors.response.use(response => response, error => {
    const { response, config } = error

    if (response.status !== 403) {
        return Promise.reject(error)
    }

    // Use a 'clean' instance of axios without the interceptor to refresh the token. No more infinite refresh loop.
    return axios.get(`${baseURL}/users/refresh`, {
        headers: {
            Authorization: 'Bearer ' + getTokens().refresh_token ,
        },
    })
        .then(async ({data}) => {
            setTokens(data.accessToken, getTokens().refresh_token)
            config.headers['Authorization'] = 'Bearer ' + data.accessToken;
            return $authHost.request(config)
        })
        .catch(() => {
            return Promise.reject(error)
        })
})

export const login = async (data) => {
    try {
        return await $host.post("/users/login", data)
    } catch (err) {
        return err.response;
    }
}

export const fetch = async (url) => {
    try {
        return await $host.get(url)
    } catch(e) {
        return e.response;
    }
}

export const authFetch = async (url) => {
    try {
        return await $authHost.get(url)
    } catch(e) {
        return e.response;
    }
}

export const register = async (data) => {
    try {
        return await $host.post("/users/register", data)
    } catch (err) {
        return err.response;
    }
}

export const check = async (data) => {
    try {
        return await $authHost.post("/users/check");
    } catch (err) {
        return err.response;
    }
}

export const getSelfInfo = async () => {
    try {
        return await $authHost.get("/profile/info");
    } catch (err) {
        return err.response;
    }
}

export const editSelfInfo = async (data) => {
    try {
        return await $authHost.patch("/profile/info", data);
    } catch (err) {
        return err.response;
    }
}

export const editEmail = async (data) => {
    try {
        return await $authHost.patch("/users/email", data);
    } catch (err) {
        return err.response;
    }
}

export const remoteLogout = async (data) => {
    try {
        return await $authHost.delete("/users/sessions/" + data.id);
    } catch (err) {
        return err.response;
    }
}

export const getSessions = async () => {
    try {
        return await $authHost.get("/users/sessions");
    } catch (err) {
        return err.response;
    }
}

export const changePassword = async (data) => {
    try {
        return await $authHost.patch("/users/changePassword", data);
    } catch (err) {
        return err.response;
    }
}

export const logout = async () => {
    try {
        return await $authHost.post("/users/logout");
    } catch (err) {
        return err.response;
    }
}

export const removeUser = async () => {
    try {
        return await $authHost.post("/users/remove");
    } catch (err) {
        return err.response;
    }
}

export const createTransaction = async (data) => {
    try {
        return await $authHost.post("/properties/transaction", data);
    } catch (err) {
        return err.response;
    }
}

export const createProperty = async (data) => {
    try {
        return await $authHost.post("/properties/create", data);
    } catch (err) {
        return err.response;
    }
}

export const cancelTransaction = async (id) => {
    try {
        return await $authHost.delete("/properties/transaction/" + id);
    } catch (err) {
        return err.response;
    }
}


export const acceptTransaction = async (id) => {
    try {
        return await $authHost.post("/properties/owned/accept", {id: Number(id)});
    } catch (err) {
        return err.response;
    }
}

export const rejectTransaction = async (id) => {
    try {
        return await $authHost.post("/properties/owned/reject", {id: Number(id)});
    } catch (err) {
        return err.response;
    }
}

export const createFeedback = async (data) => {
    try {
        return await $authHost.post("/feedback", data);
    } catch (err) {
        return err.response;
    }
}

export const adminUserEdit = async (data) => {
    try {
        return await $authHost.post("/admin/users/edit", data);
    } catch (err) {
        return err.response;
    }
}

export const adminUserDelete = async (data) => {
    try {
        return await $authHost.post("/admin/users/remove", data);
    } catch (err) {
        return err.response;
    }
}

export const adminPropertyEdit = async (data, propertyId = null) => {
    try {
        // Если data - это FormData, отправляем как есть
        if (data instanceof FormData) {
            // Если ID передан отдельным параметром, используем его
            // Иначе пытаемся извлечь из FormData (но это может не работать с multer)
            let id = propertyId;
            
            if (!id) {
                // Пытаемся извлечь из FormData (может не работать)
                for (let pair of data.entries()) {
                    if (pair[0] === 'id') {
                        id = pair[1];
                        break;
                    }
                }
            }
            
            // Если ID найден, передаем его через URL параметр (надежнее чем query)
            if (id) {
                console.log('Отправляем admin FormData с ID через URL параметр и headers:', id);
                return await $authHost.post(`/admin/properties/edit/${id}`, data, {
                    headers: {
                        'X-Property-Id': String(id)
                    }
                });
            } else {
                console.error('ОШИБКА: ID не найден ни в параметрах, ни в admin FormData!');
                return { status: 400, data: { error: "ID не найден" } };
            }
        } else {
            const formData = new FormData();
            for (let key in data) {
                if (key === 'floor' || key === 'totalFloors') {
                    if (data[key]) formData.append(key, data[key]);
                } else if (key !== 'files' && key !== 'existingImages') {
                    formData.append(key, data[key]);
                }
            }
            // files должны быть добавлены отдельно, если они есть
            if (data.files && data.files.length > 0) {
                for (let x = 0; x < data.files.length; x++) {
                    formData.append('file[]', data.files[x]);
                }
            }
            // Не устанавливаем Content-Type явно - axios установит его автоматически с правильным boundary
            return await $authHost.post("/admin/properties/edit", formData);
        }
    } catch (err) {
        return err.response;
    }
}

export const propertyEdit = async (data, propertyId = null) => {
    try {
        // Если data - это FormData, отправляем как есть
        // Не устанавливаем Content-Type явно - axios установит его автоматически с правильным boundary
        if (data instanceof FormData) {
            // Если ID передан отдельным параметром, используем его
            // Иначе пытаемся извлечь из FormData (но это может не работать с multer)
            let id = propertyId;
            
            if (!id) {
                // Пытаемся извлечь из FormData (может не работать)
                for (let pair of data.entries()) {
                    if (pair[0] === 'id') {
                        id = pair[1];
                        break;
                    }
                }
            }
            
            // Если ID найден, передаем его через URL параметр (надежнее чем query)
            if (id) {
                console.log('Отправляем FormData с ID через URL параметр и headers:', id);
                return await $authHost.post(`/properties/edit/${id}`, data, {
                    headers: {
                        'X-Property-Id': String(id)
                    }
                });
            } else {
                console.error('ОШИБКА: ID не найден ни в параметрах, ни в FormData!');
                return { status: 400, data: { error: "ID не найден" } };
            }
        } else {
            const formData = new FormData();
            for (let key in data) {
                if (key === 'floor' || key === 'totalFloors') {
                    if (data[key]) formData.append(key, data[key]);
                } else if (key !== 'files' && key !== 'existingImages') {
                    formData.append(key, data[key]);
                }
            }
            // files должны быть добавлены отдельно, если они есть
            if (data.files && data.files.length > 0) {
                for (let x = 0; x < data.files.length; x++) {
                    formData.append('file[]', data.files[x]);
                }
            }
            // Не устанавливаем Content-Type явно - axios установит его автоматически с правильным boundary
            return await $authHost.post("/properties/edit", formData);
        }
    } catch (err) {
        return err.response;
    }
}

export const propertyDelete = async (data) => {
    try {
        return await $authHost.post("/properties/remove", data);
    } catch (err) {
        return err.response;
    }
}

export const createCompany = async (data) => {
    try {
        return await $authHost.post("/company/create", data);
    } catch (err) {
        return err.response;
    }
}



export const companyApprove = async (data) => {
    try {
        return await $authHost.post("/admin/company/approve", data);
    } catch (err) {
        return err.response;
    }
}

export const companyReject = async (data) => {
    try {
        return await $authHost.post("/admin/company/reject", data);
    } catch (err) {
        return err.response;
    }
}

export const feedbackAdminReject = async (data) => {
    try {
        return await $authHost.post("/admin/feedback/reject", data);
    } catch (err) {
        return err.response;
    }
}

export const feedbackAdminAccept = async (data) => {
    try {
        return await $authHost.post("/admin/feedback/accept", data);
    } catch (err) {
        return err.response;
    }
}

export const feedbackReject = async (data) => {
    try {
        return await $authHost.post("/feedback/reject", data);
    } catch (err) {
        return err.response;
    }
}