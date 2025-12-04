import React from 'react';
import "./notFoundContent.css"
import {useNavigate} from "react-router-dom";

const NotFoundContent = () => {
    const navigate = useNavigate();
    return (
        <div className={"not-found-content "}>
            <h1 className={"not-found-content__title"}>404 страница не найдена</h1>
            <button onClick={e => navigate("/")} className={"not-found-content__btn"}>На главную</button>
        </div>
    );
};

export default NotFoundContent;