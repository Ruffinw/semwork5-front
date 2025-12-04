import React, {useContext} from 'react';
import {convertTimeFromDB} from "../../utils/time";
import {ModalsContext} from "../../app/context/ModalsContext";
import "./adminPropertyCard.css";

const AdminPropertyCard = ({data}) => {

    const {setPropertiesListModalShown} = useContext(ModalsContext)
    const handleOpen = () => {
        setPropertiesListModalShown({
            isOpen: true,
            id: data.id
        })
    }

    return (
        <div className={"admin-property-card"}>
            <h1 className={"admin-property-card__title"}>
                #{data.id}
            </h1>
            <div className={"admin-property-card__content"}>
                <p className={"admin-property-card__content-item"}>
                    Название: {data.name}</p>
                <p className={"admin-property-card__content-item"}>
                    Дата создания: {convertTimeFromDB(data.createdAt.split("T")[0])}</p>
                <p className={"admin-property-card__content-item"}>
                    Кем создано: {data.owner.Company?.fullName}</p>
            </div>
            <div className={"admin-property-card__actions"}>
                <button className={"admin-property-card__btn"} onClick={handleOpen}>
                    Подробнее
                </button>
            </div>
        </div>
    );
};

export default AdminPropertyCard;

