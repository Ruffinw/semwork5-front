import React from 'react';
import PersonalHeader from "../components/PersonalHeader/PersonalHeader";
import PersonalContent from "../components/PersonalContent/PersonalContent";

const Personal = () => {
    return (
        <div className={"personal-page"}>
            <div className={"wrapper default-padding"}>
                <div className={"personal__inner"}>
                   <PersonalHeader />
                   <PersonalContent />
                </div>
            </div>
        </div>
    );
};

export default Personal;