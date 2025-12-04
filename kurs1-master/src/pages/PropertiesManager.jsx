import React from 'react';
import PropertiesManagerHeader from "../components/PropertiesManagerHeader/PropertiesManagerHeader";
import PropertiesManagerContent from "../components/PropertiesManagerContent/PropertiesManagerContent";

const PropertiesManager = () => {
    return (
        <div className={"properties-manager-page"}>
            <div className={"wrapper default-padding"}>
                <div className={"properties-manager__inner"}>
                    <PropertiesManagerHeader />
                    <PropertiesManagerContent />
                </div>
            </div>
        </div>
    );
};

export default PropertiesManager;

