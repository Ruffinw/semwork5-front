import React from 'react';
import "./securityHeader.css"
import {useNavigate} from "react-router-dom";

const SecurityHeader = () => {
    const navigate = useNavigate();
    return (
        <div className={"security-header"}>
            <div className={"security-header__breadcrumbs"}>
                <span onClick={e => navigate('/profile')} className={"security-header__breadcrumb--active"}>Аккаунт</span>
                >
                <span className={"security-header__breadcrumb"}>Вход и безопасность</span>
            </div>
            <div className={"security-header__title"}>
                Вход и безопасность
            </div>
        </div>
    );
};

export default SecurityHeader;