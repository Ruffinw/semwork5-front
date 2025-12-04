import React from 'react';
import "./propertiesManagerHeader.css"
import {useNavigate} from "react-router-dom";

const PropertiesManagerHeader = () => {
    const navigate = useNavigate();
    return (
        <div className={"properties-manager-header"}>
            <div className={"properties-manager-header__breadcrumbs"}>
                <span onClick={e => navigate('/profile')}
                      className={"properties-manager-header__breadcrumb--active"}>Аккаунт</span>
                >
                <span className={"properties-manager-header__breadcrumb"}>Управление недвижимостью</span>
            </div>
            <div className={"properties-manager-header__title"}>
                Управление недвижимостью
            </div>
        </div>
    );
};

export default PropertiesManagerHeader;

