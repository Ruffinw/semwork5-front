import React from 'react';
import "./transactionsHistoryCard.css"
import {convertTime} from "../../utils/time";

const TransactionsHistoryCard = ({title, startDate, endDate, price, id, transactionType}) => {
    return (
        <div className={"transactions-history-card"}>
            <h1 className={"transactions-history-card__title"}>
                {title}
            </h1>
            <div className={"transactions-history-card__info"}>
                {transactionType === "Rent" && startDate && (
                    <>
                        <p className={"transactions-history-card__info-item"}>
                            Аренда с: {convertTime(startDate)}
                        </p>
                        {endDate && (
                            <p className={"transactions-history-card__info-item"}>
                                Аренда до: {convertTime(endDate)}
                            </p>
                        )}
                    </>
                )}
                {transactionType === "Sale" && (
                    <p className={"transactions-history-card__info-item"}>
                        Покупка
                    </p>
                )}
                <p className={"transactions-history-card__info-item"}>
                    Цена: {price} BYN
                </p>
            </div>
        </div>
    );
};

export default TransactionsHistoryCard;

