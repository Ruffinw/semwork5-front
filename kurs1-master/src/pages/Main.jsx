import React from 'react';
import PropertiesList from "../components/PropertiesList/PropertiesList";

const Main = () => {
    return (
        <div className={"main-page"}>
            <div className={"wrapper"}>
                <div className={"main-page__inner"}>
                    <PropertiesList />
                </div>
            </div>
        </div>
    );
};

export default Main;