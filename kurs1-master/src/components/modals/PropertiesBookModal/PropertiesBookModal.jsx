import React, {useContext, useEffect} from 'react';
import Modal from "../Modal";
import {UserContext} from "../../../app/context/UserContext";
import {ModalsContext} from "../../../app/context/ModalsContext";
import "./propertiesBookModal.css"
import useFetch from "../../../hooks/useFetch";
import {convertTime} from "../../../utils/time";
import {useNavigate} from "react-router-dom";
import {cancelTransaction} from "../../../api/API";
import {PopupContext} from "../../../app/context/PopupContext";
import useInfoPopup from "../../../hooks/useInfoPopup";

const PropertiesBookModal = () => {
    const {isPropertyBookShown, setPropertyBook} = useContext(ModalsContext);
    const {setInfoPopup} = useContext(PopupContext);
    const navigate = useNavigate();
    const {feedbackModal, setFeedbackModal} = useContext(ModalsContext);
    const {data, refetch} = useFetch("/properties/transaction/" + isPropertyBookShown.id, {}, true, true)

    const {showInfoPopup} = useInfoPopup();
    const handleCancel = async () => {
        await cancelTransaction(data.id)
        setPropertyBook({
            isOpen: false,
            id: -1
        })
        showInfoPopup("Заявка отменена")
    }

    const handleFeedback = () => {
        setFeedbackModal({
            isOpen: true,
            id: data.property.id,
        })
    }

     useEffect(() => {
        if(isPropertyBookShown.id > -1 && isPropertyBookShown.isOpen) {
            refetch();
        }

    }, [isPropertyBookShown.id]);

    const handleToProperty = () => {
        setPropertyBook({
            isOpen: false,
            id: -1
        });
       navigate("/properties/" + data.property.id);
    }

    const getStatus = (status) => {
        switch (status) {
            case "Waiting":
                return "Ожидание"
            case "Rejected":
                return "Отклонено"
            case "Active":
                return "Активно"
            case "Completed":
                return "Завершено"
            case "Cancelled":
                return "Отменено"
        }
    }

    if (isPropertyBookShown.isOpen && data) return (
        <Modal setOpen={() => setPropertyBook({isOpen: false, id: -1})} title={"Подробная информация"}>
            <div className={"properties-book-modal"}>
                <h1 className={"properties-book-modal__title"}>{data.property.fullName}</h1>
                <div className={"properties-book-modal__info"}>
                    {data.startDate && <p className={"properties-book-modal__info-item"}>Начало аренды: {convertTime(data.startDate)}</p>}
                    {data.endDate && <p className={"properties-book-modal__info-item"}>Конец аренды: {convertTime(data.endDate)}</p>}
                    <p className={"properties-book-modal__info-item"}>Цена: {data.price} BYN</p>
                    <p className={"properties-book-modal__info-item"}>Тип операции: {data.property.transactionType === "Rent" ? "Аренда" : "Покупка"}</p>
                    <p className={"properties-book-modal__info-item"}>Статус: {getStatus(data.status)}</p>
                </div>
                <div className={"properties-book-modal__actions"}>
                    <button
                        onClick={handleToProperty}
                        className={"properties-book-modal__btn"}>
                        На страницу недвижимости
                    </button>
                    {
                        (data.status === "Rejected" || data.status === "Completed") && (
                            <button onClick={handleFeedback} className={"properties-book-modal__btn"}>
                                Оставить отзыв
                            </button>
                        )
                    }
                    {
                        data.status === "Waiting" && (
                            <button onClick={handleCancel} className={"properties-book-modal__btn"}>
                                Отменить
                            </button>
                        )
                    }
                </div>
            </div>
        </Modal>
    );
};

export default PropertiesBookModal;

