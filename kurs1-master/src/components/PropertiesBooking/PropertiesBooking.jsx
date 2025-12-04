import React, {useContext, useEffect, useState} from 'react';
import errorImg from "../../assets/error.svg";
import "./propertiesBooking.css"
import BookingDate from "../BookingDate/BookingDate";
import * as Yup from "yup";
import {useFormik} from "formik";
import {createTransaction} from "../../api/API";
import {ModalsContext} from "../../app/context/ModalsContext";
import {UserContext} from "../../app/context/UserContext";

const PropertiesBooking = ({data}) => {
    const [endDate, setEndDate] = useState(null)
    const [error, setError] = useState("")
    const {setPropertyBooking, propertyBooking} = useContext(ModalsContext)
    const {isAuth} = useContext(UserContext)

    const transactionTypeText = data.transactionType === "Rent" ? "Аренда" : "Продажа";
    const priceText = data.transactionType === "Rent" ? "/месяц" : "";

    const validateSchema = Yup.object().shape({
        startDate: Yup.date().when([], {
            is: () => data.transactionType === "Rent",
            then: (schema) => schema.required("Укажите дату начала аренды"),
            otherwise: (schema) => schema.nullable(),
        }),
        endDate: Yup.date().when([], {
            is: () => data.transactionType === "Rent",
            then: (schema) => schema.required("Укажите дату окончания аренды"),
            otherwise: (schema) => schema.nullable(),
        }),
    });

    const formik = useFormik({
        initialValues: {
            startDate: null,
            endDate: null,
        },
        validationSchema: validateSchema,
        validateOnChange: false,
        validateOnMount: false,
        validateOnBlur: false,
        onSubmit: async (values, { resetForm }) => {
            if(!isAuth) return setError("Войдите в аккаунт чтобы подать заявку")
            
            if(data.transactionType === "Rent") {
                if(!values.startDate || !values.endDate) {
                    return setError("Укажите даты аренды")
                }
                const timeDelta = formik.values.endDate - formik.values.startDate;
                const timeDeltaInDays = timeDelta / (1000*60*60*24)
                if(timeDeltaInDays < data.minRentDays) {
                    return setError("Мин кол-во дней для аренды - " + data.minRentDays)
                }
            }
            
            setError("")
            const formData = {
                propertyId: data.id,
            }
            
            if(data.transactionType === "Rent" && values.startDate && values.endDate) {
                formData.startDate = new Date(values.startDate).getTime().toString();
                formData.endDate = new Date(values.endDate).getTime().toString();
            }
            
            setPropertyBooking({
                isOpen: true,
                formData,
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

    useEffect(() => {
        if(propertyBooking?.error) setError(propertyBooking.error);
    }, [propertyBooking, ]);


    return (
        <form onSubmit={formik.handleSubmit}>
            <div className={"properties-booking"}>
                <div className={"properties-booking__price-section"}>
                    <div className={"properties-booking__price"}>
                        <span className={"properties-booking__price-value"}>{data.price} BYN</span>
                        <span className={"properties-booking__price-period"}>{priceText}</span>
                    </div>
                    <div className={"properties-booking__price-per-meter"}>
                        {Math.round(data.price / data.area)} BYN за м²
                    </div>
                    <div className={"properties-booking__transaction-type"}>
                        {transactionTypeText}
                    </div>
                </div>

                <div className={"properties-choose"}>
                    {data.transactionType === "Rent" && (
                        <div className={"properties-choose__date"}>
                            <BookingDate selected={formik.values.startDate} name={"startDate"}
                                         minDate={new Date()}
                                         isStart={true}
                                         startDate={formik.values.startDate}
                                         endDate={formik.values.endDate}
                                         onChange={e => formik.setFieldValue("startDate", e)} label={"Начало аренды"}
                                         className={"properties-choose__date-start"}/>
                            <BookingDate selected={formik.values.endDate} name={"endDate"}
                                         minDate={formik.values.startDate}
                                         isStart={false}
                                         startDate={formik.values.startDate}
                                         endDate={formik.values.endDate}
                                         onChange={e => formik.setFieldValue("endDate", e)} label={"Конец аренды"}/>
                        </div>
                    )}
                    {data.transactionType === "Sale" && (
                        <div className={"properties-booking__sale-info"}>
                            <p className={"properties-booking__sale-text"}>
                                Для покупки недвижимости подайте заявку. С вами свяжется владелец для обсуждения деталей сделки.
                            </p>
                        </div>
                    )}
                </div>
                {
                    error && (
                        <span className={"properties-booking__error"}>
                        <img width={12} height={12} src={errorImg} alt={'error'}/>
                        <p className={"properties-booking__error-text"}>
                            {error}
                        </p>
                    </span>
                    )
                }
                <button type={"submit"} className={"properties-booking__submit"}>
                    {data.transactionType === "Rent" ? "Подать заявку на аренду" : "Подать заявку на покупку"}
                </button>
            </div>
        </form>
    );
};

export default PropertiesBooking;
