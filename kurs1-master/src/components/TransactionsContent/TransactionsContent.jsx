import React, {useState} from 'react';
import "./transactionsContent.css"
import TransactionsActive from "../TransactionsActive/TransactionsActive";
import TransactionsHistory from "../TransactionsHistory/TransactionsHistory";

const TransactionsContent = () => {
    const [state, setState] = useState(0);


    const handleChange = (num) => {
        setState(num);
    }

    const switchState = () => {
        switch (state) {
            case 0:
                return <TransactionsActive />
            case 1:
                return <TransactionsHistory />
            default:
                return <TransactionsActive/>
        }
    }

    return (
        <div className={'transactions-content'}>
            <div className="transactions-content__switch">
                <div onClick={e => handleChange(0)} className={(state === 0 ? "transactions-content__switch-item--active " : "") + "transactions-content__switch-item"}>
                    Активные
                </div>
                <div onClick={e => handleChange(1)} className={(state === 1 ? "transactions-content__switch-item--active " : "") + "transactions-content__switch-item"}>
                    История
                </div>
            </div>
            {switchState()}
        </div>
    );
};

export default TransactionsContent;

