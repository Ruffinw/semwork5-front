import React, {useContext, useEffect, useState} from 'react';
import PersonalForm from "../PersonalForm/PersonalForm";
import {UserContext} from "../../app/context/UserContext";
import * as Yup from "yup";
import {useFormik} from "formik";
import {editEmail, editSelfInfo} from "../../api/API";
import Input from "../ui/Input/Input";

const PhoneForm = () => {
    const {selfInfo, setSelfInfo} = useContext(UserContext);

    const [isOpen, setOpen] = useState(false);
    const [error, setError] = useState("");

    const validateSchema = Yup.object().shape({
        phone: Yup.string().required("Это поле обязательно"),
    });

    const formik = useFormik({
        initialValues: {
            phone: selfInfo.personalInfo?.phone
        },
        validationSchema: validateSchema,
        validateOnChange: false,
        validateOnMount: false,
        validateOnBlur: false,
        onSubmit: async (values, { resetForm }) => {
            const {data} = await editSelfInfo(values);
            if(data) {
                setSelfInfo(data)
                setOpen(false)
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
        <PersonalForm title={"Номеров телефона"}
                      value={
                        selfInfo.personalInfo?.phone ? selfInfo.personalInfo?.phone.slice(0,2) + "***" + selfInfo.personalInfo?.phone.slice(-5,-1) : "Нет данных"
                      }
                      setOpen={setOpen}
                      isOpen={isOpen}
                      description={"Укажите телефон, чтобы с вами могли связаться Properties.by и клиенты по подтвержденным заявкам."}
        >
            <form onSubmit={formik.handleSubmit}>
                <div className={"phone-forms"}>
                    <Input title={"Телефон"}
                           value={formik.values.phone}
                           name={"phone"}
                           onChange={formik.handleChange}
                           placeholder={"Введите номер телефона"}/>
                </div>
                {
                    error && <p className={"ui-error"}>
                        {error}
                    </p>
                }
                <button type={'submit'} className={"personal-form-button"}>
                    Cохранить
                </button>
            </form>
        </PersonalForm>
    );
};

export default PhoneForm;