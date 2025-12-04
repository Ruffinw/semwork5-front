import React from 'react';
import "./propertiesManagerBooked.css"
import PropertiesManageBookedCard from "../PropertiesManagerBooked/PropertiesManageBookedCard";
import useFetch from "../../hooks/useFetch";

const PropertiesManagerBooked = () => {

    const {data, refetch} = useFetch("/properties/owned/transactions",
        {}, false, true)


    return (
        <div className={"properties-manager-booked"}>
            <h1 className={"properties-manager-booked__title"}>
                Заявки
            </h1>
            <div className={"properties-manager-booked__list"}>
                {
                    data && data.map((elem, index) => (<PropertiesManageBookedCard
                    id={elem.id}
                    key={index}
                    refetch={refetch}
                    title={elem.property.name}
                    transactionType={elem.property.transactionType}
                    status={elem.status}
                    firstName={elem.user.personalInfo.firstName}
                    lastName={elem.user.personalInfo.lastName}/>))
                }
            </div>
        </div>
    );
};

export default PropertiesManagerBooked;

