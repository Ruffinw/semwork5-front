import React, {useContext, useEffect, useState} from 'react';
import PersonalForm from "../PersonalForm/PersonalForm";
import {UserContext} from "../../app/context/UserContext";
import * as Yup from "yup";
import {useFormik} from "formik";
import {editEmail, editSelfInfo} from "../../api/API";
import useInfoPopup from "../../hooks/useInfoPopup";
import {logDOM} from "@testing-library/react";
import InfoPopup from "../InfoPopup/InfoPopup";
import Input from "../ui/Input/Input";

const EmailForm = () => {

    const {selfInfo, setSelfInfo} = useContext(UserContext);

    const [isOpen, setOpen] = useState(false);
    const [error, setError] = useState("");

    const validateSchema = Yup.object().shape({
        email: Yup.string().required("Это поле обязательно").email(),
    });

    const {showInfoPopup} = useInfoPopup()

    const formik = useFormik({
        initialValues: {
            email: selfInfo.email
        },
        validationSchema: validateSchema,
        validateOnChange: false,
        validateOnMount: false,
        validateOnBlur: false,
        onSubmit: async (values, { resetForm }) => {
            const {data} = await editEmail(values);
            if(data) {
                setSelfInfo(data)
                setOpen(false)
                showInfoPopup("Данные сохранены")
            }
        },
    });

    useEffect(() => {
        if(formik.errors) {
            for(let key in formik.errors) {
                setError(formik.errors[key].toString())
                break;
            }
        }
    }, [formik.errors, ]);

    useEffect(() => {
        if(!isOpen) {
            setError("")
        }
    }, [isOpen, ]);

    return (
        <PersonalForm title={"Электронный адрес"}
                      value={selfInfo.email?.slice(0, 2) + "***@" + selfInfo.email?.split('@')[1]}
                      description={"Укажите адрес, к которому у вас есть постоянный доступ."}
                      setOpen={setOpen}
                      isOpen={isOpen}
        >
            <form onSubmit={formik.handleSubmit}>
                <div className={"email-forms"}>
                    <Input
                        name={"email"}
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        placeholder={"Введите адрес почты"}
                    />
                </div>
                {
                    error && <p className={"ui-error"}>
                        {error}
                    </p>
                }
                <button type={"submit"} className={"personal-form-button"}>
                    Cохранить
                </button>
            </form>
        </PersonalForm>
    );
};

export default EmailForm;