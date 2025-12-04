import React from 'react';
import {companyApprove, companyReject} from "../../api/API";
import useInfoPopup from "../../hooks/useInfoPopup";

const AdminRequestCard = ({data, refetch}) => {

    const {showInfoPopup} = useInfoPopup()
    const handleApprove = () => {
        companyApprove({id: data.id}).then(e=> {
            showInfoPopup("Заявка принята")
            refetch()
        })
    }

    const handleReject = () => {
        companyReject({id: data.id}).then(e=> {
            showInfoPopup("Заявка отклонена")
            refetch()
        })
    }

    return (
        <div className={"admin-request-card"}>
            <h1 className={"admin-request-card__title"}>
                Регистрация компании
            </h1>
            <div className={"admin-request-card__info"}>
                <p className={"admin-request-card__info-item"}>
                    ID пользователя: {data.owner.id}
                </p>
                <p className={"admin-request-card__info-item"}>
                    ФИО: {data.fullName}
                </p>
                <p className={"admin-request-card__info-item"}>
                    Название компании: {data.companyName}
                </p>
                <p className={"admin-request-card__info-item"}>
                    ИНН: {data.INN}
                </p>
                <p className={"admin-request-card__info-item"}>
                    Кем выдано: {data.whoApprove}
                </p>
            </div>
            <div className={"admin-request-card__actions"}>
                <button onClick={handleApprove} className={"admin-request-card__btn"}>Принять</button>
                <button onClick={handleReject} className={"admin-request-card__btn"}>Отклонить</button>
            </div>
        </div>
    );
};

export default AdminRequestCard;