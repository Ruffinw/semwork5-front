import React, {useEffect, useId, useState} from 'react';
import "./propertiesManagerAdd.css"
import Input from "../ui/Input/Input";
import Counter from "../ui/Counter/Counter";
import Checkbox from "../ui/CheckBox/Checkbox";
import * as Yup from "yup";
import {useFormik} from "formik";
import {createProperty} from "../../api/API";
import Button from "../ui/Button/Button";
import useInfoPopup from "../../hooks/useInfoPopup";
import "../PropertiesManageEdit/propertiesManageEdit.css";

const PropertiesManagerAdd = () => {

    const id = useId();

    const validateSchema = Yup.object().shape({
        name: Yup.string().required("Введите название"),
        country: Yup.string().required("Введите страну"),
        fullName: Yup.string().required("Введите полное название"),
        city: Yup.string().required("Введите город"),
        address: Yup.string().required("Введите адрес"),
        propertyType: Yup.string().required("Выберите тип недвижимости"),
        transactionType: Yup.string().required("Выберите тип операции"),
        price: Yup.number().required("Введите цену").min(1, "Цена должна быть больше 0"),
        area: Yup.number().required("Введите площадь").min(1, "Площадь должна быть больше 0"),
    });

    const [files, setFiles] = useState([])
    const [previewImages, setPreviewImages] = useState([])
    const {showInfoPopup} = useInfoPopup()
    const [error, setError] = useState("")

    const formik = useFormik({
        initialValues: {
            name: '',
            fullName: '',
            country: '',
            city: '',
            address: '',
            propertyType: '',
            transactionType: '',
            description: "",
            hasParking: false,
            hasElevator: false,
            hasBalcony: false,
            hasFurniture: false,
            hasAppliances: false,
            hasInternet: false,
            hasSecurity: false,
            price: 0,
            minRentDays: 0,
            rooms: 0,
            bedrooms: 0,
            bathrooms: 0,
            area: 0,
            floor: '',
            totalFloors: '',
        },
        validationSchema: validateSchema,
        validateOnChange: false,
        validateOnMount: false,
        validateOnBlur: false,
        onSubmit: async (values, { resetForm }) => {
            const formData = new FormData();
            for (let value in values) {
                if(value === 'floor' || value === 'totalFloors') {
                    if(values[value]) formData.append(value, values[value]);
                } else {
                    formData.append(value, values[value]);
                }
            }
            for (let x = 0; x < files.length; x++) {
                formData.append('file[]', files[x]);
            }
            const payload = await createProperty(formData)

            if(payload.data?.error) {
                setError(payload.data?.error)
            } else if(payload.status === 200) {
                showInfoPopup("Успешно добавлена недвижимость")
                resetForm();
                setFiles([]);
                setPreviewImages([]);
            }
        },
    });

    const loadImages = (e) => {
        if(e.target.files?.length) {
            const newFiles = Array.from(e.target.files);
            setFiles(prev => [...prev, ...newFiles]);
            
            // Создаем превью для новых файлов
            newFiles.forEach((file, index) => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    setPreviewImages(prev => [...prev, {
                        id: `new-${Date.now()}-${index}-${Math.random()}`,
                        url: reader.result,
                        isNew: true,
                        file: file
                    }]);
                };
                reader.readAsDataURL(file);
            });
        }
        // Сбрасываем значение input, чтобы можно было загрузить те же файлы снова
        e.target.value = '';
    }

    const removeImage = (imageId) => {
        const imageToRemove = previewImages.find(img => img.id === imageId);
        if (imageToRemove && imageToRemove.file) {
            // Удаляем файл из массива files
            setFiles(prev => prev.filter(file => file !== imageToRemove.file));
        }
        // Удаляем из превью
        setPreviewImages(prev => prev.filter(img => img.id !== imageId));
    }

    useEffect(() => {
        if(formik.errors) {
            for(let key in formik.errors) {
                setError(formik.errors[key].toString())
                break;
            }
        }
    }, [formik.errors, ]);


    return (
            <form onSubmit={formik.handleSubmit} onReset={e => formik.resetForm()}>
                <div className={"properties-manager-add"}>
                    <h1 className={"properties-manager-add__title"}>Добавить недвижимость</h1>
                    <div className={"properties-manager-add__forms"}>
                        <Input name={"name"}
                               placeholder={"Введите название"}
                               title={"Название"}
                               value={formik.values.name}
                               onChange={formik.handleChange}/>
                        <Input title={"Полное название"}
                               placeholder={"Введите полное название"}
                               name={"fullName"}
                               value={formik.values.fullName}
                               onChange={formik.handleChange}/>
                        <div>
                            <label>Тип недвижимости</label>
                            <select name={"propertyType"}
                                    value={formik.values.propertyType}
                                    onChange={formik.handleChange}
                                    style={{width: '100%', padding: '10px', marginTop: '5px'}}>
                                <option value="">Выберите тип</option>
                                <option value="Apartment">Квартира</option>
                                <option value="House">Дом</option>
                                <option value="Commercial">Коммерческая</option>
                                <option value="Land">Земельный участок</option>
                            </select>
                        </div>
                        <div>
                            <label>Тип операции</label>
                            <select name={"transactionType"}
                                    value={formik.values.transactionType}
                                    onChange={formik.handleChange}
                                    style={{width: '100%', padding: '10px', marginTop: '5px'}}>
                                <option value="">Выберите тип</option>
                                <option value="Rent">Аренда</option>
                                <option value="Sale">Продажа</option>
                            </select>
                        </div>
                        <Input title={formik.values.transactionType === "Rent" ? "Цена за месяц (BYN)" : "Цена (BYN)"}
                               placeholder={formik.values.transactionType === "Rent" ? "Введите цену за месяц" : "Введите цену"}
                               name={"price"}
                               type={"number"}
                               value={formik.values.price}
                               onChange={formik.handleChange}/>
                        <Input title={"Страна"}
                               placeholder={"Введите название страны"}
                               name={"country"}
                               value={formik.values.country}
                               onChange={formik.handleChange}/>
                        <Input title={"Город"}
                               placeholder={"Введите название города"}
                               name={"city"}
                               value={formik.values.city}
                               onChange={formik.handleChange}/>
                        <Input title={"Адрес"}
                               placeholder={"Введите адрес"}
                               name={"address"}
                               value={formik.values.address}
                               onChange={formik.handleChange}/>
                        <Input title={"Площадь (м²)"}
                               placeholder={"Введите площадь"}
                               name={"area"}
                               type={"number"}
                               value={formik.values.area}
                               onChange={formik.handleChange}/>
                        <Counter title={"Кол-во комнат"}
                                 value={formik.values.rooms}
                                 onChange={e => formik.setFieldValue("rooms", e)}/>
                        <Counter title={"Кол-во спален"}
                                 value={formik.values.bedrooms}
                                 onChange={e => formik.setFieldValue("bedrooms", e)}/>
                        <Counter title={"Кол-во ванн"}
                                 value={formik.values.bathrooms}
                                 onChange={e => formik.setFieldValue("bathrooms", e)}/>
                        {formik.values.transactionType === "Rent" && (
                            <Counter title={"Мин. дней аренды"}
                                     desc={"Минимальное количество дней для аренды"}
                                     value={formik.values.minRentDays}
                                     onChange={e => formik.setFieldValue("minRentDays", e)}/>
                        )}
                        <Input title={"Этаж (необязательно)"}
                               placeholder={"Введите этаж"}
                               name={"floor"}
                               type={"number"}
                               value={formik.values.floor}
                               onChange={formik.handleChange}/>
                        <Input title={"Всего этажей (необязательно)"}
                               placeholder={"Введите количество этажей в здании"}
                               name={"totalFloors"}
                               type={"number"}
                               value={formik.values.totalFloors}
                               onChange={formik.handleChange}/>
                        <Input title={"Описание"}
                               placeholder={"Введите описание"}
                               full={true}
                               name={"description"}
                               value={formik.values.description}
                               onChange={formik.handleChange}
                               multiple={true}/>
                    </div>
                    <div className={"properties-manager-add__images-section"}>
                        <h3>Изображения недвижимости</h3>
                        <label className={"properties-manager-add__btn"} htmlFor={id}>
                            Добавить изображения
                        </label>
                        <input onChange={loadImages} id={id} hidden={true} multiple={true} accept="image/*" type={"file"}/>
                        {previewImages.length > 0 && (
                            <div className={"properties-manager-add__images-grid"}>
                                {previewImages.map((img) => (
                                    <div key={img.id} className={"properties-manager-add__image-item"}>
                                        <img src={img.url} alt={"Preview"} className={"properties-manager-add__image-preview"}/>
                                        <button 
                                            type={"button"}
                                            className={"properties-manager-add__image-remove"}
                                            onClick={() => removeImage(img.id)}
                                        >
                                            ×
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                        {previewImages.length === 0 && (
                            <p className={"properties-manager-add__images-hint"}>
                                Загрузите фотографии недвижимости. Можно выбрать несколько файлов.
                            </p>
                        )}
                    </div>
                    <h3>Удобства</h3>
                    <div className={"properties-manager-add__checkboxes"}>
                        <Checkbox name={"hasParking"}
                                  value={formik.values.hasParking}
                                  onChange={formik.handleChange} title={"Парковка"}/>
                        <Checkbox name={"hasElevator"}
                                  value={formik.values.hasElevator}
                                  onChange={formik.handleChange} title={"Лифт"}/>
                        <Checkbox name={"hasBalcony"}
                                  value={formik.values.hasBalcony}
                                  onChange={formik.handleChange}
                                  title={"Балкон"}/>
                        <Checkbox name={"hasFurniture"}
                                  value={formik.values.hasFurniture}
                                  onChange={formik.handleChange} title={"Мебель"}/>
                        <Checkbox name={"hasAppliances"}
                                  value={formik.values.hasAppliances}
                                  onChange={formik.handleChange} title={"Бытовая техника"}/>
                        <Checkbox name={"hasInternet"}
                                  value={formik.values.hasInternet}
                                  onChange={formik.handleChange} title={"Интернет"}/>
                        <Checkbox name={"hasSecurity"}
                                  value={formik.values.hasSecurity}
                                  onChange={formik.handleChange} title={"Охрана"}/>
                    </div>
                    <Button type={"reset"} onClick={() => {
                        setFiles([]);
                        setPreviewImages([]);
                    }}>
                        Очистить форму
                    </Button>
                    <div className={"properties-manager-add__actions"}>
                        <Button type={"submit"}>
                            Добавить
                        </Button>
                        {error && <p className={"ui-error"}>{error}</p>}
                    </div>
                </div>
            </form>
    );
};

export default PropertiesManagerAdd;

