import React, {useContext, useEffect, useState} from 'react';
import PersonalForm from "../PersonalForm/PersonalForm";
import "./personalForms.css"
import {UserContext} from "../../app/context/UserContext";
import * as Yup from "yup";
import {useFormik} from "formik";
import {editSelfInfo, login} from "../../api/API";
import Input from "../ui/Input/Input";

const NameForm = () => {
    const {selfInfo, setSelfInfo} = useContext(UserContext);

    const [isOpen, setOpen] = useState(false);
    const [error, setError] = useState("");

    const validateSchema = Yup.object().shape({
        firstName: Yup.string().required("Введите имя"),
        lastName: Yup.string().required("Введите фамилию"),
    });

    const formik = useFormik({
        initialValues: {
            firstName: selfInfo.personalInfo?.firstName,
            lastName: selfInfo.personalInfo?.lastName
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
        <PersonalForm title={"Имя по документам"}
                      value={
                          selfInfo.personalInfo?.firstName && selfInfo.personalInfo?.lastName ?
                              selfInfo.personalInfo?.firstName
                              + " " + selfInfo.personalInfo?.lastName
                              :
                              "Нет данных"
                      }
                      description={"Имя, указанное в загранпаспорте, водительском " +
                          "удостоверении или другом выездном документе."}
                      isOpen={isOpen}
                      setOpen={setOpen}
        >
            <form onSubmit={formik.handleSubmit}>
                <div className={"name-forms"}>
                    <Input value={formik.values.firstName}
                           name={"firstName"}
                           onChange={formik.handleChange}
                           placeholder={"Введите имя"}
                    title={"Имя"}/>
                    <div className={"personal-form-input"}>
                        <div className={"personal-form-input__label"}>
                            Фамилия
                        </div>
                        <input className={"personal-form-input__input"}
                               value={formik.values.lastName}
                               name={"lastName"}
                               onChange={formik.handleChange}
                               placeholder={"Введите фамилию"}/>
                    </div>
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

export default NameForm;