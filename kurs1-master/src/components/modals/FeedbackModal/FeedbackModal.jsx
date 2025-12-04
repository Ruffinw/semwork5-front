import React, {useContext, useEffect, useState} from 'react';
import "./feedbackModal.css"
import Modal from "../Modal";
import {ModalsContext} from "../../../app/context/ModalsContext";
import Input from "../../ui/Input/Input";
import {UserContext} from "../../../app/context/UserContext";
import * as Yup from "yup";
import {useFormik} from "formik";
import {createFeedback, editEmail} from "../../../api/API";
import useInfoPopup from "../../../hooks/useInfoPopup";

const FeedbackModal = () => {

    const {feedbackModal, setFeedbackModal} = useContext(ModalsContext);
    const [error, setError] = useState("")

    const handleOpen = () => {
        setFeedbackModal({
            isOpen: false,
            id: -1,
        })
    }

    const validateSchema = Yup.object().shape({
        message: Yup.string().required("Введите отзыв"),
    });

    const {showInfoPopup} = useInfoPopup();

    const formik = useFormik({
        initialValues: {
            message: ""
        },
        validationSchema: validateSchema,
        validateOnChange: false,
        validateOnMount: false,
        validateOnBlur: false,
        onSubmit: async (values, { resetForm }) => {
            createFeedback({
                id: feedbackModal.id,
                message: values.message
            }).then(e => {
                if(e.data?.error) {
                    setError(e.data?.error)
                } else {
                    handleOpen();
                    resetForm();
                    showInfoPopup("Отзыв отправлен")
                }
            })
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


    if(feedbackModal.isOpen) return (
        <Modal setOpen={handleOpen} title={"Отзыв"} >
            <form onSubmit={formik.handleSubmit}>
                <div className={"feedback-modal"}>

                    <Input name={"message"} onChange={formik.handleChange} value={formik.values.message} placeholder={"Пишите свои впечатления..."} multiple={true}/>
                    {
                        error && <p className={"ui-error"}>{error}</p>
                    }
                    <button className={"feedback-modal__btn"}>Отправить</button>
                </div>
            </form>

        </Modal>
    );
};

export default FeedbackModal;