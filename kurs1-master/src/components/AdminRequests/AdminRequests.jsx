import React from 'react';
import AdminRequestCard from "./AdminRequestCard";
import "./adminRequests.css"
import useFetch from "../../hooks/useFetch";

const AdminRequests = () => {
    const {data, refetch} = useFetch("/admin/company/waited", {}, false, true);

    return (
        <div className={"admin-request"}>
            <h1 className={"admin-request__title"}>
                Заявки
            </h1>
            <div className={"admin-request__content"}>
                {
                    data && data.map((elem, index) => <AdminRequestCard key={index} data={elem} refetch={refetch}/>)
                }
            </div>
        </div>
    );
};

export default AdminRequests;