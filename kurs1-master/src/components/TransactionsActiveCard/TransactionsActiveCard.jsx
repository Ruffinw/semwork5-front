import React, {useContext, useEffect} from 'react';
import "./transactionsActiveCard.css"
import {convertTime} from "../../utils/time";
import {ModalsContext} from "../../app/context/ModalsContext";

const TransactionsActiveCard = ({title, startDate, endDate, price, guests, id, transactionType}) => {
    const {setPropertyBook, isPropertyBookShown} = useContext(ModalsContext)
    const handleOpen = () => {
        setPropertyBook({
            isOpen: true,
            id,
        })
    }

    return (
        <div className={"transactions-active-card"}>
            <h1 className={"transactions-active-card__title"}>
                {title}
            </h1>
            <div className={"transactions-active-card__info"}>
                {transactionType === "Rent" && startDate && (
                    <>
                        <p className={"transactions-active-card__info-item"}>
                            Аренда с: {convertTime(startDate)}
                        </p>
                        {endDate && (
                            <p className={"transactions-active-card__info-item"}>
                                Аренда до: {convertTime(endDate)}
                            </p>
                        )}
                    </>
                )}
                {transactionType === "Sale" && (
                    <p className={"transactions-active-card__info-item"}>
                        Заявка на покупку
                    </p>
                )}
                <p className={"transactions-active-card__info-item"}>
                    Цена: {price} BYN
                </p>
                {guests && (
                    <p className={"transactions-active-card__info-item"}>
                        Общее число человек: {guests}
                    </p>
                )}
            </div>
            <div className={"transactions-active-card__actions"}>
                <button onClick={handleOpen} className={"transactions-active-card__more-btn"}>
                    Подробнее
                </button>
            </div>
        </div>
    );
};

export default TransactionsActiveCard;

