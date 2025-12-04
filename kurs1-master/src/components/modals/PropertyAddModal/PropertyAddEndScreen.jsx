import React from 'react';

const PropertyAddEndScreen = ({setState, setPropertyAddShown}) => {
    return (
        <div className={"property-add__end-screen"}>
            <h1 className={"property-add__end-screen-title"}>
                Ваша заявка принята
            </h1>
            <p className={"property-add__end-screen-desc"}>
                Как только заявка будет рассмотрена вам откроется функционал управления недвижимостью.
            </p>
            <button onClick={e => setPropertyAddShown(false)}
                    className={"property-add__end-screen-next-btn"}>Продолжить
            </button>
        </div>
    );
};

export default PropertyAddEndScreen;

