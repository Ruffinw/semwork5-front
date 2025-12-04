import React from 'react';
import "./adminUserList.css"
import AdminUserCard from "./AdminUserCard";
import useFetch from "../../hooks/useFetch";

const AdminUserList = () => {
    const {data} = useFetch("/admin/users", {}, false, true)
    return (
        <div className={"admin-user-list"}>
            <h1>
                Список пользователей
            </h1>
            <div className={"admin-user-list__content"}>
                {
                    data && data.map((elem, index) => <AdminUserCard key={index} data={elem}/>)
                }
            </div>
        </div>
    );
};

export default AdminUserList;