import React, {useContext} from 'react';
import {ModalsContext} from "../../app/context/ModalsContext";

const AdminUserCard = ({data}) => {
    const {userListModalShown, setUserListModalShown} = useContext(ModalsContext)

    const handleOpen = () => {
        setUserListModalShown({
            isOpen: true,
            id: data.id,
        })
    }

    return (
        <div className={"admin-user-card"}>
            <h1 className={"admin-user-card__title"}>
                #{data.id}
            </h1>
            <div className={"admin-user-card__content"}>
                <p className={"admin-user-card__content-item"}>Логин: {data.login}</p>
                <p className={"admin-user-card__content-item"}>Почта: {data.email}</p>
                <p className={"admin-user-card__content-item"}>Роль: {data.role}</p>
                <p className={"admin-user-card__content-item"}>Верифицирован: {data.verified ? "да" : "нет"}</p>
            </div>
            <div className={"admin-user-card__actions"}>
                <button onClick={handleOpen} className={"admin-user-card__btn"}>
                    Подробнее
                </button>
            </div>
        </div>
    );
};

export default AdminUserCard;