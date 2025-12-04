import React, {useContext, useEffect, useState} from 'react';
import Modal from "../Modal";
import "./propertiesListModal.css"
import {ModalsContext} from "../../../app/context/ModalsContext";
import useFetch from "../../../hooks/useFetch";
import {OtherContext} from "../../../app/context/OtherContext";

const PropertiesListModal = () => {

    const {propertiesListModalShown, setPropertiesListModalShown} = useContext(ModalsContext)
    const {adminEdit, setAdminEdit} = useContext(OtherContext)

    const {data, refetch} = useFetch("/admin/properties/" + propertiesListModalShown.id, {}, true, true)

    useEffect(() => {
        if(propertiesListModalShown.id > -1 && propertiesListModalShown.isOpen) {
            refetch();
        }
    }, [propertiesListModalShown, ]);

    const handleOpen = (e) => {
        setPropertiesListModalShown({
            isOpen: false,
            id: -1,
        })
    }

    const handleEdit = () => {
        handleOpen();
        setAdminEdit({
            isActive: true,
            typeOfEdit: "property",
            info: data,
        })
    }

    if(data && propertiesListModalShown.isOpen)return (
        <Modal setOpen={handleOpen} title={"Недвижимость"}>
            <div className={"properties-list-modal"}>
                <div className={"properties-list-modal__section"}>
                    <h2 className={"properties-list-modal__title"}>
                        Основное
                    </h2>
                    <p className={"properties-list-modal__item"}>
                        Название: {data.name}
                    </p>
                    <p className={"properties-list-modal__item"}>
                        Полное название: {data.fullName}
                    </p>
                    <p className={"properties-list-modal__item"}>
                        Тип: {data.propertyType === "Apartment" ? "Квартира" : 
                              data.propertyType === "House" ? "Дом" : 
                              data.propertyType === "Commercial" ? "Коммерческая" : "Земельный участок"}
                    </p>
                    <p className={"properties-list-modal__item"}>
                        Операция: {data.transactionType === "Rent" ? "Аренда" : "Продажа"}
                    </p>
                    <p className={"properties-list-modal__item"}>
                        Цена: {data.price} BYN
                        {data.transactionType === "Rent" && " /месяц"}
                    </p>
                    <p className={"properties-list-modal__item"}>
                        Площадь: {data.area} м²
                    </p>
                    <p className={"properties-list-modal__item"}>
                        Комнат: {data.rooms}
                    </p>
                    <p className={"properties-list-modal__item"}>
                        Спален: {data.bedrooms}
                    </p>
                    <p className={"properties-list-modal__item"}>
                        Ванных: {data.bathrooms}
                    </p>
                    {data.floor && (
                        <p className={"properties-list-modal__item"}>
                            Этаж: {data.floor} из {data.totalFloors || "?"}
                        </p>
                    )}
                </div>
                <div className={"properties-list-modal__section"}>
                    <h2 className={"properties-list-modal__title"}>
                        Адрес
                    </h2>
                    <p className={"properties-list-modal__item"}>
                        Страна: {data.country}
                    </p>
                    <p className={"properties-list-modal__item"}>
                        Город: {data.city}
                    </p>
                    <p className={"properties-list-modal__item"}>
                        Адрес: {data.address}
                    </p>
                </div>
                <div className={"properties-list-modal__actions"}>
                    <button onClick={handleEdit} className={"properties-list-modal__btn"}>
                        Редактировать
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default PropertiesListModal;

