import React, {useContext} from 'react';
import {ModalsContext} from "../../app/context/ModalsContext";

const PropertiesManagerListCard = ({title, country, price, minDays, id, transactionType}) => {
    const {setPropertiesManageModal, propertiesManageModal} = useContext(ModalsContext)

    const handleOpen = () => {
        setPropertiesManageModal({
            isOpen: true,
            id,
        })
    }
    return (
        <div className={"properties-manager-list-card"}>
            <h1 className={"properties-manager-list-card__title"}>
                {title}
            </h1>
            <div className={"properties-manager-list-card__info"}>
                <p className={"properties-manager-list-card__info-item"}>
                    Страна: {country}
                </p>
                <p className={"properties-manager-list-card__info-item"}>
                    Цена: {price} BYN
                    {transactionType === "Rent" && " /месяц"}
                </p>
                {minDays && (
                    <p className={"properties-manager-list-card__info-item"}>
                        Мин. кол-во дней: {minDays}
                    </p>
                )}
            </div>
            <div className={"properties-manager-list-card__actions"}>
                <button onClick={handleOpen} className={"properties-manager-list-card__more-btn"}>
                    Подробнее
                </button>
            </div>
        </div>
    );
};

export default PropertiesManagerListCard;

