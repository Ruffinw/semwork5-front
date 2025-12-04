import React, {useContext, useState} from 'react';
import "./securityContent.css"
import PersonalForm from "../PersonalForm/PersonalForm";
import SecurityPasswordForm from "../SecurityPasswordForm/SecurityPasswordForm";
import SecurityLastDevice from "../SecurityLastDevice/SecurityLastDevice";
import useFetch from "../../hooks/useFetch";
import coloredShield from "../../assets/coloredShield.svg"
import {logout, removeUser} from "../../api/API";
import {setTokens} from "../../utils/tokens";
import {UserContext} from "../../app/context/UserContext";
import {useNavigate} from "react-router-dom";

const SecurityContent = () => {
    const {data, refetch} = useFetch("/users/sessions", {}, false, true)
    const {isAuth, setAuth} = useContext(UserContext)
    const navigate = useNavigate();

    const handleRemove = async () => {
        await removeUser();
        setTokens("", "");
        setAuth(false);
        navigate("/")
    }

    return (
        <div className={"security-content"}>
            <div className={"security-content__wrapper"}>
                <div className={"security-content__actions"}>
                    <div className={"security-content__actions-section"}>
                        <h1 className={"security-content__section-title"}>
                            Вход
                        </h1>
                        <SecurityPasswordForm/>
                    </div>
                    <div className={"security-content__actions-section"}>
                        <h1 className={"security-content__section-title"}>
                            Последние устройства
                        </h1>
                        {
                            data?.length > 0 && data.map((elem, index) =>
                                <SecurityLastDevice key={elem.id} createdAt={elem.createdAt} id={elem.id} refetch={refetch} />)
                        }
                    </div>
                </div>
                <div className={"security-content__info"}>
                    <div className={"security-content__info-card"}>
                        <img src={coloredShield} className={"security-content__info-ico"} alt={"shield"} />
                        <h1 className={"security-content__info-title"}>
                            Повысьте безопасность своего аккаунта
                        </h1>
                        <p className={"security-content__info-desc"}>
                            Безопасность нашего сообщества в приоритете. По этой причине мы проверяем степень защиты всех аккаунтов.
                        </p>
                    </div>
                </div>
            </div>
            <div className={"security-content__remove-account"}>
                <h1 className={"security-content__section-title"}>
                    Аккаунт
                </h1>
                <div className={"security-content__remove-content"}>
                    <p className={"security-content__remove-text"}>Аннулирование аккаунта</p>
                    <p onClick={handleRemove} className={"security-content__remove-btn"}>Аннулировать</p>
                </div>
            </div>

        </div>
    );
};

export default SecurityContent;