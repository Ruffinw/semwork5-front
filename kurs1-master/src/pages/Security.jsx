import React from 'react';
import SecurityHeader from "../components/SecurityHeader/SecurityHeader";
import SecurityContent from "../components/SecurityContent/SecurityContent";

const Security = () => {
    return (
        <div className={"security-page"}>
            <div className={"wrapper default-padding"}>
                <div className={"security__inner"}>
                    <SecurityHeader />
                    <SecurityContent/>
                </div>
            </div>
        </div>
    );
};

export default Security;