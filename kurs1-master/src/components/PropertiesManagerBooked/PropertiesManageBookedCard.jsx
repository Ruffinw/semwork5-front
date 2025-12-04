import React, {useContext} from 'react';
import {ModalsContext} from "../../app/context/ModalsContext";
import {acceptTransaction, rejectTransaction} from "../../api/API";

const PropertiesManageBookedCard = ({id, title, status, refetch, guests, firstName, lastName, transactionType}) => {
    const {isPropertiesManageBookedModal, setPropertiesManageBookedModal} = useContext(ModalsContext)


    const handleApprove = () => {
        acceptTransaction(id).then(payload => {
            refetch();
        })
    }

    const handleReject = () => {
        rejectTransaction(id).then(payload => {
            refetch();
        })
    }

    const handleMoreInfo = () => {
        setPropertiesManageBookedModal({
            id,
            isOpen: true,
        })
    }

    return (
        <div className={"properties-manager-booked-card"}>
            <h1 className={"properties-manager-booked-card__title"}>
                {title}
            </h1>
            <div className={"properties-manager-booked-card__info"}>
                <p className={"properties-manager-booked-card__info"}>
                    Номер заявки: #{id}
                </p>
                <p className={"properties-manager-booked-card__info"}>
                    Тип: {transactionType === "Rent" ? "Аренда" : "Покупка"}
                </p>
                <p className={"properties-manager-booked-card__info"}>
                    Заказ от: {firstName + " " + lastName}
                </p>
                <p className={"properties-manager-booked-card__info"}>
                    Статус: {status}
                </p>
            </div>
            <div className={"properties-manager-booked-card__actions"}>
                {
                    status === "Waiting" && <button onClick={handleApprove}
                                                    className={"properties-manager-booked-card__btn properties-manager-booked-card__btn--success"}>
                        Одобрить
                    </button>
                }
                <button onClick={handleMoreInfo} className={"properties-manager-booked-card__btn"}>
                    Подробнее
                </button>
                {
                    status === "Waiting" && <button onClick={handleReject}
                                                    className={"properties-manager-booked-card__btn properties-manager-booked-card__btn--reject"}>
                        Отклонить
                    </button>
                }
            </div>
        </div>
    );
};

export default PropertiesManageBookedCard;

