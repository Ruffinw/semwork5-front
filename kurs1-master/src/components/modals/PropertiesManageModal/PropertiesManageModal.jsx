import React, {useContext, useEffect} from 'react';
import "./propertiesManageModal.css"
import Modal from "../Modal";
import {ModalsContext} from "../../../app/context/ModalsContext";
import useFetch from "../../../hooks/useFetch";
import {OtherContext} from "../../../app/context/OtherContext";

const PropertiesManageModal = () => {
    const {setPropertiesManageModal, propertiesManageModal} = useContext(ModalsContext)
    const {propertyEdit, setPropertyEdit} = useContext(OtherContext)

    const {data, refetch} = useFetch("/properties/owned/" + propertiesManageModal.id, {}, true, true)

    useEffect(() => {
        if(propertiesManageModal.id > -1 && propertiesManageModal.isOpen) {
            refetch();
        }
    }, [propertiesManageModal, ]);

    const handleOpen = (e) => {
        setPropertiesManageModal({
            isOpen: false,
            id: -1,
        })
    }

    const handleEdit = () => {
        handleOpen();
        setPropertyEdit({
            isActive: true,
            info: data,
        })
    }


    if(propertiesManageModal.isOpen && data) return (
        <Modal setOpen={handleOpen} title={"Недвижимость"}>
            <div className={"properties-manage-modal"}>
                <div className={"properties-manage-modal__section"}>
                    <h2 className={"properties-manage-modal__title"}>
                        Основное
                    </h2>
                    <p className={"properties-manage-modal__item"}>
                        Название: {data.name}
                    </p>
                    <p className={"properties-manage-modal__item"}>
                        Полное название: {data.fullName}
                    </p>
                    <p className={"properties-manage-modal__item"}>
                        Тип: {data.propertyType === "Apartment" ? "Квартира" : 
                              data.propertyType === "House" ? "Дом" : 
                              data.propertyType === "Commercial" ? "Коммерческая" : "Земельный участок"}
                    </p>
                    <p className={"properties-manage-modal__item"}>
                        Операция: {data.transactionType === "Rent" ? "Аренда" : "Продажа"}
                    </p>
                    <p className={"properties-manage-modal__item"}>
                        Цена: {data.price} BYN
                        {data.transactionType === "Rent" && " /месяц"}
                    </p>
                    <p className={"properties-manage-modal__item"}>
                        Площадь: {data.area} м²
                    </p>
                    <p className={"properties-manage-modal__item"}>
                        Комнат: {data.rooms}
                    </p>
                    <p className={"properties-manage-modal__item"}>
                        Спален: {data.bedrooms}
                    </p>
                    <p className={"properties-manage-modal__item"}>
                        Ванных: {data.bathrooms}
                    </p>
                    {data.floor && (
                        <p className={"properties-manage-modal__item"}>
                            Этаж: {data.floor} из {data.totalFloors || "?"}
                        </p>
                    )}
                </div>
                <div className={"properties-manage-modal__section"}>
                    <h2 className={"properties-manage-modal__title"}>
                        Адрес
                    </h2>
                    <p className={"properties-manage-modal__item"}>
                        Страна: {data.country}
                    </p>
                    <p className={"properties-manage-modal__item"}>
                        Город: {data.city}
                    </p>
                    <p className={"properties-manage-modal__item"}>
                        Адрес: {data.address}
                    </p>
                </div>
                <div className={"properties-manage-modal__actions"}>
                    <button onClick={handleEdit} className={"properties-manage-modal__btn"}>
                        Редактировать
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default PropertiesManageModal;

