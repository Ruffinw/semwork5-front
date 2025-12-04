import React from 'react';
import "./adminHeader.css"
import {useNavigate} from "react-router-dom";

const AdminHeader = () => {
    const navigate = useNavigate();
    return (
        <div className={"admin-header"}>
            <div className={"admin-header__breadcrumbs"}>
                <span onClick={e => navigate('/profile')}
                      className={"admin-header__breadcrumb--active"}>Аккаунт</span>
                >
                <span className={"admin-header__breadcrumb"}>Админ панель</span>
            </div>
            <div className={"admin-header__title"}>
                Админ панель
            </div>
        </div>
    );
};

export default AdminHeader;