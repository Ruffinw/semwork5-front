import React, {useContext, useEffect, useId, useState} from 'react';
import PersonalForm from "../PersonalForm/PersonalForm";
import {UserContext} from "../../app/context/UserContext";
import {editSelfInfo} from "../../api/API";

const DocumentsForm = () => {

    const {selfInfo, setSelfInfo} = useContext(UserContext);
    const [avatar, setAvatar] = useState(null)
    const [isOpen, setOpen] = useState(null)
    const id = useId();
    const [error, setError] = useState("");

    const loadAvatar = (e) => {

        if(e.target.files?.length)
            setAvatar(e.target.files[0])
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if(avatar) {
            const formData = new FormData();
            formData.append('doc', avatar);
            const {data} = await editSelfInfo(formData);
            if(data) {
                setSelfInfo(data)
                setOpen(false)
            }
        }else {
            setError("Выберите файл")
        }
    }

    useEffect(() => {
        if(!isOpen) {
            setError("")
        }
    }, [isOpen, ]);

    return (
        <PersonalForm title={"Удостоверение личности государственного образца"}
                      value={selfInfo.personalInfo?.documentPhoto ? "Установлен" : "Не установлен"}
                      isOpen={isOpen}
                      setOpen={setOpen}
                      description={"Добавьте удостоверение личности государственного образца. Так мы убедимся, что это действительно вы."}
        >
            <form onSubmit={handleSubmit}>
                <div className={"document-forms"}>
                    <label className={"personal-form__load-button"} htmlFor={id}>
                        Загрузить аватар
                    </label>
                    <input onChange={loadAvatar} id={id} hidden={true} accept="image/*" type={"file"}/>
                    <button className={"personal-form-button--n"}>
                        Cохранить
                    </button>
                    {
                        error && <p className={"ui-error"}>
                            {error}
                        </p>
                    }
                </div>
            </form>
        </PersonalForm>
    );
};

export default DocumentsForm;