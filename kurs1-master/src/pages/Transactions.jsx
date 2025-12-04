import React from 'react';
import TransactionsHeader from "../components/TransactionsHeader/TransactionsHeader";
import TransactionsContent from "../components/TransactionsContent/TransactionsContent";

const Transactions = () => {
    return (
        <div className={"transactions-page"}>
            <div className={"wrapper default-padding"}>
                <div className={"transactions__inner"}>
                    <TransactionsHeader/>
                    <TransactionsContent />
                </div>
            </div>
        </div>
    );
};

export default Transactions;

