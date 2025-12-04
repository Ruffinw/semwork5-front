import React, {useContext} from 'react';
import Modal from "../Modal";
import {ModalsContext} from "../../../app/context/ModalsContext";
import "./propertyBookingModal.css"
import {convertTime} from "../../../utils/time";
import {createTransaction} from "../../../api/API";
import {PopupContext} from "../../../app/context/PopupContext";

const PropertyBookingModal = () => {
    const {propertyBooking, setPropertyBooking} = useContext(ModalsContext);
    const {setInfoPopup} = useContext(PopupContext)

    const handleOpen = (error = null) => {
        setPropertyBooking({
            isOpen: false,
            formData: {},
            error,
        })
    }

    const handleSubmit = async () => {
        const {startDate, endDate, propertyId} = propertyBooking.formData;
        const formData = {
            propertyId: Number(propertyId),
        }
        if(startDate && endDate) {
            formData.startDate = String(startDate);
            formData.endDate = String(endDate);
        }
        const payload = await createTransaction(formData);
        if(payload.data?.error) {
            handleOpen(payload.data.error)
        } else {
            handleOpen()
            setInfoPopup({
                isOpen: true,
                message: "Заявка успешно подана."
            })
        }
    }

    if(propertyBooking.isOpen) return (
        <Modal setOpen={handleOpen} title={"Подача заявки"}>
            <div className={"property-booking-modal"}>
                <h1 className={"property-booking-modal__title"}>Подтверждение заявки</h1>
                <div className={"property-booking-modal__info"}>
                    {propertyBooking.formData.startDate && (
                        <p className={"property-booking-modal__atn"}>Начало: {convertTime(propertyBooking.formData.startDate)}</p>
                    )}
                    {propertyBooking.formData.endDate && (
                        <p className={"property-booking-modal__atn"}>Конец: {convertTime(propertyBooking.formData.endDate)}</p>
                    )}
                    {!propertyBooking.formData.startDate && (
                        <p className={"property-booking-modal__atn"}>Заявка на покупку недвижимости</p>
                    )}
                </div>
                <div className={"property-booking-modal__actions"}>
                    <button onClick={handleSubmit} className={"property-booking-modal__confirm"}>
                        Подтвердить
                    </button>
                    <button onClick={e => handleOpen()} className={"property-booking-modal__cancel"}>
                        Отмена
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default PropertyBookingModal;

