import {baseURL} from "../app/config/config";

export const getAvatar = (url) => {
    return baseURL + "/public/avatars/" + url;
}

export const getPropertyImage = (url) => {
    return baseURL + "/public/properties/" + url;
}

// Для обратной совместимости (можно удалить позже)
export const getHotelImage = (url) => {
    return getPropertyImage(url);
}

export const getDocumentPhoto = (url) => {
    return baseURL + "/private/documents/" + url;
}