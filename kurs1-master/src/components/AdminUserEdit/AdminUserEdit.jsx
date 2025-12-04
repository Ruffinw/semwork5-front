import React, {useContext} from 'react';
import "./adminUserEdit.css"
import {OtherContext} from "../../app/context/OtherContext";
import * as Yup from "yup";
import {useFormik} from "formik";
import {adminUserDelete, adminUserEdit} from "../../api/API";
import Input from "../ui/Input/Input";
import Select from "../ui/Select/Select";
import Checkbox from "../ui/CheckBox/Checkbox";
import Button from "../ui/Button/Button";
import useInfoPopup from "../../hooks/useInfoPopup";

const AdminUserEdit = () => {
    const {adminEdit, setAdminEdit} = useContext(OtherContext)
    const roles = ["Customer", "Owner", "Admin"]

    const validateSchema = Yup.object().shape({
        email: Yup.string().required("Это поле обязательно"),
    });

    const {showInfoPopup} = useInfoPopup();

    const handleRemove = () => {
        adminUserDelete({id: adminEdit.info.id}).then(e => {
            showInfoPopup("Пользователь удален")
            setAdminEdit({
                isActive: false,
                typeOfEdit: "",
                info: {},
            })
        });

    }


    const formik = useFormik({
        initialValues: {
            email: adminEdit.info.email,
            login: adminEdit.info.login,
            password: "",
            role: adminEdit.info.role,
            verified: adminEdit.info.verified,
            firstName: adminEdit.info.personalInfo?.firstName,
            lastName: adminEdit.info.personalInfo?.lastName,
            address: adminEdit.info.personalInfo?.address,
            town: adminEdit.info.personalInfo?.town,
            postalCode: adminEdit.info.personalInfo?.postalCode,
            phone: adminEdit.info.personalInfo?.phone,
            country: adminEdit.info.personalInfo?.country,
        },
        validationSchema: validateSchema,
        validateOnChange: false,
        validateOnMount: false,
        validateOnBlur: false,
        onSubmit: async (values, { resetForm }) => {
            await adminUserEdit({
                ...values, id: adminEdit.info.id
            }).then(e => {
                showInfoPopup("Пользователь отредактирован")
                resetForm();
                setAdminEdit({
                    isActive: false,
                    typeOfEdit: "",
                    info: {},
                })
            })
        },
    });

    if(adminEdit.info?.personalInfo) return (
        <form onSubmit={formik.handleSubmit} onReset={e => formik.resetForm()}>
            <div className={"admin-user-edit"}>
                <h1 className={"admin-user-edit__title"}>Редактирование пользователя #1</h1>
                <div className={"admin-user-edit__content"}>
                    <div className={"admin-user-edit__section"}>
                        <h2 className={"admin-user-edit__section-title"}>Основная информация</h2>
                        <div className={"admin-user-edit__section-items"}>
                            <Input name={"email"}
                                   onChange={formik.handleChange}
                                   placeholder={"Введите почту"}
                                   value={formik.values.email}
                                   title={"Почта"}/>
                            <Input name={"login"}
                                   onChange={formik.handleChange}
                                   placeholder={"Введите логин"}
                                   value={formik.values.login}
                                   title={"Логин"}/>
                            <Input name={"password"}
                                   onChange={formik.handleChange}
                                   placeholder={"Введите пароль, если хотите изменить"}
                                   value={formik.values.password} title={"Пароль"}/>
                            <Select title={"Роль"} data={roles} onChange={e => formik.setFieldValue("role", roles[e])}
                                    value={roles.indexOf(formik.values.role)}/>
                            <Checkbox name={"verified"} title={"Верифицирован"} onChange={formik.handleChange}
                                      value={formik.values.verified}/>
                        </div>
                    </div>
                    <div className={"admin-user-edit__section"}>
                        <h2 className={"admin-user-edit__section-title"}>Персональная информация</h2>
                        <div className={"admin-user-edit__section-items"}>
                            <Input name={"firstName"}
                                   onChange={formik.handleChange}
                                   placeholder={"Введите имя"}
                                   value={formik.values.firstName}
                                   title={"Имя"}/>
                            <Input name={"lastName"}
                                   onChange={formik.handleChange}
                                   placeholder={"Введите фамилию"}
                                   value={formik.values.lastName}
                                   title={"Фамилия"}/>
                            <Input name={"phone"}
                                   onChange={formik.handleChange}
                                   placeholder={"Введите номер телефона"}
                                   value={formik.values.phone} title={"Телефон"}/>
                            <Input name={"country"}
                                   onChange={formik.handleChange}
                                   placeholder={"Введите страну"}
                                   value={formik.values.country}
                                   title={"Страна"}/>
                            <Input name={"town"}
                                   onChange={formik.handleChange}
                                   placeholder={"Введите город"}
                                   value={formik.values.town}
                                   title={"Город"}/>
                            <Input name={"address"}
                                   onChange={formik.handleChange}
                                   placeholder={"Введите адрес"}
                                   value={formik.values.address}
                                   title={"Адрес"}/>
                            <Input name={"postalCode"}
                                   onChange={formik.handleChange}
                                   placeholder={"Введите почтовый индекс"}
                                   value={formik.values.postalCode}
                                   title={"Почтовый индекс"}/>
                        </div>
                    </div>
                    <div className={"admin-user-edit__actions"}>
                        <Button type={"reset"}>Сбросить форму</Button>
                        <Button type={"submit"}>Сохранить</Button>
                        <Button type={"button"} onClick={handleRemove}>Удалить аккаунт</Button>
                    </div>
                </div>
            </div>
        </form>
    );
};

export default AdminUserEdit;