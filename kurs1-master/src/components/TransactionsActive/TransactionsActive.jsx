import React, {useContext, useEffect, useRef} from 'react';
import "./transactionsActive.css"
import TransactionsActiveCard from "../TransactionsActiveCard/TransactionsActiveCard";
import useFetch from "../../hooks/useFetch";
import {ModalsContext} from "../../app/context/ModalsContext";

const TransactionsActive = () => {
    const {data, isLoading, refetch} = useFetch("/properties/active", {}, false, true)
    const {isPropertyBookShown} = useContext(ModalsContext)
    const prevIsPropertyBookShownRef = useRef(isPropertyBookShown);
    
    useEffect(() => {
        // Обновляем данные только если модальное окно было закрыто (было открыто, стало закрыто)
        if (prevIsPropertyBookShownRef.current && !isPropertyBookShown) {
            refetch();
        }
        prevIsPropertyBookShownRef.current = isPropertyBookShown;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isPropertyBookShown]);
    if (isLoading) {
        return (
            <div className={"transactions-active"}>
                <p>Загрузка...</p>
            </div>
        );
    }

    if (!data || data.length === 0) {
        return (
            <div className={"transactions-active"}>
                <div className={"transactions-empty"}>
                    <p>У вас нет активных транзакций</p>
                </div>
            </div>
        );
    }

    return (
        <div className={"transactions-active"}>
            {
                data.map((elem, index) => (
                    <TransactionsActiveCard key={elem.id || index} 
                                          price={elem.price} 
                                          title={elem.property?.name || elem.property?.fullName || 'Недвижимость'}
                                          startDate={elem.startDate}
                                          endDate={elem.endDate}
                                          transactionType={elem.property?.transactionType}
                                          id={elem.id} />
                    )
                )
            }
        </div>
    );
};

export default TransactionsActive;

