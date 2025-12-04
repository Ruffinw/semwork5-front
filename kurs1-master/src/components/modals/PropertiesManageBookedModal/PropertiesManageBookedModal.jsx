import React, {useContext, useEffect} from 'react';
import Modal from "../Modal";
import {ModalsContext} from "../../../app/context/ModalsContext";
import "./propertiesManageBookedModal.css"
import useFetch from "../../../hooks/useFetch";
import {convertTime} from "../../../utils/time";

const PropertiesManageBookedModal = () => {
    const {isPropertiesManageBookedModal, setPropertiesManageBookedModal} = useContext(ModalsContext)
    const {data, refetch} = useFetch("/properties/owned/transaction/" + isPropertiesManageBookedModal.id,
        {}, true, true)

    useEffect(() => {
        if(isPropertiesManageBookedModal.id !== -1) refetch();
    }, [isPropertiesManageBookedModal, ]);

    const handleClose = () => {
        setPropertiesManageBookedModal({
            isOpen: false,
            id: -1,
        })
    }



    if(isPropertiesManageBookedModal.isOpen && data) return (
        <Modal setOpen={handleClose} title={"Информация о заявке"}>
            <div className={"properties-manage-booked-modal"}>
                <div className={"properties-manage-booked-modal__section"}>
                    <h2 className={"properties-manage-booked-modal__title"}>
                        Основное
                    </h2>
                    {data.startDate && (
                        <p className={"properties-manage-booked-modal__item"}>
                            Дата начала: {convertTime(data.startDate)}
                        </p>
                    )}
                    {data.endDate && (
                        <p className={"properties-manage-booked-modal__item"}>
                            Дата окончания: {convertTime(data.endDate)}
                        </p>
                    )}
                    {!data.startDate && (
                        <p className={"properties-manage-booked-modal__item"}>
                            Заявка на покупку
                        </p>
                    )}
                    <p className={"properties-manage-booked-modal__item"}>
                        Цена: {data.price} BYN
                    </p>
                </div>
                <div className={"properties-manage-booked-modal__section"}>
                    <h2 className={"properties-manage-booked-modal__title"}>
                        О заказчике
                    </h2>
                    <p className={"properties-manage-booked-modal__item"}>
                        ФИО: {data.user.personalInfo.firstName + " " +
                        data.user.personalInfo.lastName}
                    </p>
                    <p className={"properties-manage-booked-modal__item"}>
                        Номер телефона: {data.user.personalInfo.phone}
                    </p>
                </div>
            </div>
        </Modal>
    );
};

export default PropertiesManageBookedModal;

