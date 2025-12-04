import React from 'react';
import useFetch from "../../hooks/useFetch";
import "./adminPropertiesList.css"
import AdminPropertyCard from "./AdminPropertyCard";

const AdminPropertiesList = () => {
    const {data} = useFetch("/admin/properties", {}, false, true)

    return (
        <div className={"admin-properties-list"}>
            <h1>
                Список недвижимости
            </h1>
            <div className={"admin-properties-list__content"}>
                {
                    data && data.map((elem, index) => <AdminPropertyCard key={index} data={elem}/>)
                }
            </div>
        </div>
    )
};

export default AdminPropertiesList;

