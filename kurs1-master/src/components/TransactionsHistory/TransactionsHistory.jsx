import React from 'react';
import "./transactionsHistory.css"
import TransactionsHistoryCard from "../TransactionsHistoryCard/TransactionsHistoryCard";
import useFetch from "../../hooks/useFetch";

const TransactionsHistory = () => {

    const {data, isLoading} = useFetch("/properties/history", {}, false, true)

    if (isLoading) {
        return (
            <div className={"transactions-history"}>
                <p>Загрузка...</p>
            </div>
        );
    }

    if (!data || data.length === 0) {
        return (
            <div className={"transactions-history"}>
                <div className={"transactions-empty"}>
                    <p>История транзакций пуста</p>
                </div>
            </div>
        );
    }

    return (
        <div className={"transactions-history"}>
            {
                data.map(elem =>
                    (
                        <TransactionsHistoryCard key={elem.id} id={elem.id}
                                               endDate={elem.endDate}
                                               startDate={elem.startDate}
                                               title={elem.property?.name || elem.property?.fullName || 'Недвижимость'}
                                               transactionType={elem.property?.transactionType}
                                               price={elem.price} />
                    )
                )
            }
        </div>
    );
};

export default TransactionsHistory;

