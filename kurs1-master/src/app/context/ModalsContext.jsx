import {createContext, useState} from "react";
export const ModalsContext = createContext(null)

export const ModalsWrapper = ({children}) => {

    const [isLoginShown, setLoginShown] = useState(false);
    const [isRegShown, setRegShown] = useState(false);
    const [isPrivacyShown, setPrivacyShown] = useState(false);
    const [isTermsShown, setTermsShown] = useState(false);
    const [isPropertyAddShown, setPropertyAddShown] = useState(false);
    const [isPropertyBookShown, setPropertyBook] = useState({
        isOpen: false,
        id: -1,
    });
    const [isPropertiesManageBookedModal, setPropertiesManageBookedModal] = useState({
        isOpen: false,
        id: -1,
    });
    const [feedbackModal, setFeedbackModal] = useState({
        isOpen: false,
        id: -1,
    });
    const [userListModalShown, setUserListModalShown] = useState({
        isOpen: false,
        id: -1,
    });
    const [propertiesManageModal, setPropertiesManageModal] = useState({
        isOpen: false,
        id: -1,
    });
    const [propertyBooking, setPropertyBooking] = useState({
        isOpen: false,
        formData: {},
    });

    const [propertiesListModalShown, setPropertiesListModalShown] = useState({
        isOpen: false,
        id: -1,
    });

    return <ModalsContext.Provider value={{
        isLoginShown,
        setLoginShown,
        isRegShown,
        setRegShown,
        isPropertyBookShown,
        isTermsShown, setTermsShown,
        setPropertyBook,
        isPropertyAddShown,
        setPropertyAddShown,
        propertyBooking,
        setPropertyBooking,
        propertiesManageModal,
        setPropertiesManageModal,
        isPropertiesManageBookedModal,
        setPropertiesManageBookedModal,
        feedbackModal,
        isPrivacyShown, setPrivacyShown,
        setFeedbackModal,
        userListModalShown, setUserListModalShown,
        propertiesListModalShown, setPropertiesListModalShown
    }}>
        {children}
    </ModalsContext.Provider>
}


