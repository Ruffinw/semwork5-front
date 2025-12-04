import {createContext, useState} from "react";
export const PopupContext = createContext(null)

export const PopupWrapper = ({children}) => {
    const [infoPopup, setInfoPopup] = useState({
        isOpen: false,
        message: "",
    });

    return <PopupContext.Provider value={{
        infoPopup, setInfoPopup
    }}>{children}</PopupContext.Provider>
}
