import React from 'react';
import AdminHeader from "../components/AdminHeader/AdminHeader";
import AdminContent from "../components/AdminContent/AdminContent";

const Admin = () => {
    return (
        <div className={"admin-page"}>
            <div className={"wrapper default-padding"}>
                <div className={"admin__inner"}>
                    <AdminHeader />
                    <AdminContent />
                </div>
            </div>
        </div>
    );
};

export default Admin;