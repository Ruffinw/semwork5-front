import React from 'react';
import "./propertiesManagerList.css"
import PropertiesManagerListCard from "../PropertiesManagerListCard/PropertiesManagerListCard";
import useFetch from "../../hooks/useFetch";

const PropertiesManagerList = () => {
    const {data} = useFetch("/properties/owned", {}, false, true)

    return (
        <div className={"properties-manager-list"}>
            <h1 className={"properties-manager-list__title"}>Список недвижимости</h1>
            <div className={"properties-manager-list__content"}>
                {
                    data?.length > 0 && data.map((elem, index) =>
                        (
                            <PropertiesManagerListCard title={elem.name}
                                                   key={index}
                                                   price={elem.price}
                                                   minDays={elem.minRentDays}
                                                   country={elem.country}
                                                   transactionType={elem.transactionType}
                                id={elem.id}/>
                        )
                    )
                }
            </div>
        </div>
    );
};

export default PropertiesManagerList;

