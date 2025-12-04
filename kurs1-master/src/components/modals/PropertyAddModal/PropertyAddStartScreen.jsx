import React from 'react';

const PropertyAddStartScreen = ({setState}) => {
    return (
        <div className={"property-add__start-screen"}>
            <h1 className={"property-add__start-screen-title"}>
                Добавление недвижимости
            </h1>
            <p className={"property-add__start-screen-desc"}>
                Для добавления недвижимости необходимо зарегистрировать компанию
            </p>
            <button onClick={e => setState(1)}
                    className={"property-add__start-screen-next-btn"}>Продолжить
            </button>
        </div>
    );
};

export default PropertyAddStartScreen;

