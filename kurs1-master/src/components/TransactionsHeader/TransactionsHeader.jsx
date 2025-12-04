import React from 'react';
import "./transactionsHeader.css"
import {useNavigate} from "react-router-dom";

const TransactionsHeader = () => {
    const navigate = useNavigate();

    return (
        <div className={"transactions-header"}>
            <div className={"transactions-header__breadcrumbs"}>
                <span onClick={e => navigate('/profile')}
                      className={"transactions-header__breadcrumb--active"}>Аккаунт</span>
                >
                <span className={"transactions-header__breadcrumb"}>Заявки</span>
            </div>
            <div className={"transactions-header__title"}>
                Мои заявки
            </div>
        </div>
    );
};

export default TransactionsHeader;

