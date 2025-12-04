import React from 'react';
import "./personalHeader.css"
import {useNavigate} from "react-router-dom";



const PersonalHeader = () => {
    const navigate = useNavigate();
    return (
        <div className={"personal-header"}>
            <div className={"personal-header__breadcrumbs"}>
                <span onClick={e => navigate('/profile')} className={"personal-header__breadcrumb--active"}>Аккаунт</span>
                >
                <span className={"personal-header__breadcrumb"}>Личная информация</span>
            </div>
            <div className={"personal-header__title"}>
                Личная информация
            </div>
        </div>
    );
};

export default PersonalHeader;