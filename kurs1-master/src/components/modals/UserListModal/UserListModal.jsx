import React, {useContext, useEffect} from 'react';
import "./userListModal.css"
import Modal from "../Modal";
import {ModalsContext} from "../../../app/context/ModalsContext";
import useFetch from "../../../hooks/useFetch";
import {getAvatar, getDocumentPhoto} from "../../../utils/images";
import {OtherContext} from "../../../app/context/OtherContext";

const UserListModal = () => {

    const {userListModalShown, setUserListModalShown} = useContext(ModalsContext)
    const {adminEdit, setAdminEdit} = useContext(OtherContext)

    const {data, refetch} = useFetch("/admin/users/" + userListModalShown.id, {}, true, true)


    const handleClose = () => {
        setUserListModalShown({
            isOpen: false,
            id: -1,
        })
    }


    useEffect(() => {
        if(userListModalShown.id > -1 && userListModalShown.isOpen) {
            refetch();
        }

    }, [userListModalShown.id]);

    const handleEdit = () => {
        handleClose();

        setAdminEdit({
            isActive: true,
            typeOfEdit: "user",
            info: data,
        })
    }

    if(userListModalShown.isOpen && data) return (
        <Modal setOpen={handleClose} title={"Общая информация о пользователе"}>
            <div className={"user-list-modal"}>
                <div className={"user-list-modal__section"}>
                    <h2 className={"user-list-modal__title"}>Основная информация</h2>
                    <p className={"user-list-modal__section-item"}>Логин: {data.login}</p>
                    <p className={"user-list-modal__section-item"}>Почта: {data.email}</p>
                    <p className={"user-list-modal__section-item"}>Роль: {data.role}</p>
                    <p className={"user-list-modal__section-item"}>Верифицирован: {data.verified ? "да" : "нет"} </p>
                </div>
                <div className={"user-list-modal__section"}>
                    <h2 className={"user-list-modal__title"}>Персональная информация</h2>
                    <p className={"user-list-modal__section-item"}>Имя: {data.personalInfo.firstName}</p>
                    <p className={"user-list-modal__section-item"}>Фамилия: {data.personalInfo.lastName}</p>
                    <p className={"user-list-modal__section-item"}>Номер телефона: {data.personalInfo.phone} </p>
                    <p className={"user-list-modal__section-item"}>Страна: {data.personalInfo.country}</p>
                    <p className={"user-list-modal__section-item"}>Город: {data.personalInfo.town}</p>
                    <p className={"user-list-modal__section-item"}>Адрес: {data.personalInfo.address}</p>
                    <p className={"user-list-modal__section-item"}>Почтовый код: {data.personalInfo.postalCode}</p>
                    {
                        data.personalInfo.avatar && <div className={"user-list-modal__sub-section"}>
                            <p className={"user-list-modal__section-item"}>Аватарка: </p>
                            <img src={getAvatar(data.personalInfo.avatar)}/>
                        </div>
                    }
                    {
                        data.personalInfo.documentPhoto && <div className={"user-list-modal__sub-section"}>
                            <p className={"user-list-modal__section-item"}>Документы: </p>
                            <img src={getDocumentPhoto(data.personalInfo.documentPhoto)}/>
                        </div>
                    }
                </div>
                <div className={"user-list-modal__actions"}>
                    <button onClick={handleEdit} className={"user-list-modal__btn"}>
                        Редактировать
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default UserListModal;