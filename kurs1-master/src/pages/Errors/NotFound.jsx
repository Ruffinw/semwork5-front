import React from 'react';
import AdminHeader from "../../components/AdminHeader/AdminHeader";
import AdminContent from "../../components/AdminContent/AdminContent";
import NotFoundContent from "../../components/NotFoundContent/NotFoundContent";

const NotFound = () => {
    return (
        <div className={"not-found-page max-height"}>
            <div className={"wrapper default-padding max-height"}>
                <div className={"not-found__inner max-height"}>
                    <NotFoundContent />
                </div>
            </div>
        </div>
    );
};

export default NotFound;