import React, {useContext, useEffect, useId, useState} from 'react';
import * as Yup from "yup";
import {useFormik} from "formik";
import {adminPropertyEdit, propertyDelete} from "../../api/API";
import Input from "../ui/Input/Input";
import Counter from "../ui/Counter/Counter";
import Checkbox from "../ui/CheckBox/Checkbox";
import Button from "../ui/Button/Button";
import {OtherContext} from "../../app/context/OtherContext";
import useInfoPopup from "../../hooks/useInfoPopup";
import {getPropertyImage} from "../../utils/images";
import "../PropertiesManageEdit/propertiesManageEdit.css";

const AdminPropertyEdit = () => {
    const {adminEdit, setAdminEdit} = useContext(OtherContext)
    const id = useId();

    const validateSchema = Yup.object().shape({
        name: Yup.string().required("Это поле обязательно"),
        fullName: Yup.string().required("Это поле обязательно"),
    });

    const [files, setFiles] = useState([])
    // eslint-disable-next-line no-unused-vars
    const [existingImages, setExistingImages] = useState(adminEdit.info.images || [])
    const [previewImages, setPreviewImages] = useState([])
    const [error, setError] = useState("")
    const {showInfoPopup} = useInfoPopup()

    const handleDelete = () => {
        propertyDelete({id: adminEdit.info.id}).then(e => {
            setAdminEdit({
                isActive: false,
                typeOfEdit: "",
                info: {},
            })
            showInfoPopup("Недвижимость удалена")
        })
    }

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
        if (imageToRemove) {
            if (imageToRemove.isNew && imageToRemove.file) {
                // Удаляем файл из массива files
                setFiles(prev => prev.filter(file => file !== imageToRemove.file));
            } else {
                // Удаляем существующее изображение
                setExistingImages(prev => prev.filter(img => img.id !== imageId));
            }
            // Удаляем из превью
            setPreviewImages(prev => prev.filter(img => img.id !== imageId));
        }
    }

    useEffect(() => {
        // Инициализируем превью для существующих изображений
        if (adminEdit.info.images && adminEdit.info.images.length > 0) {
            const existingPreviews = adminEdit.info.images.map(img => ({
                id: img.id,
                url: getPropertyImage(img.imageURL),
                isNew: false
            }));
            setPreviewImages(existingPreviews);
            setExistingImages(adminEdit.info.images);
        } else {
            // Если изображений нет, очищаем превью
            setPreviewImages([]);
            setExistingImages([]);
        }
        // Сбрасываем файлы при изменении объекта
        setFiles([]);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [adminEdit.info.id]);

    const formik = useFormik({
        initialValues: {
            name: adminEdit.info.name || '',
            fullName: adminEdit.info.fullName || '',
            country: adminEdit.info.country || '',
            city: adminEdit.info.city || '',
            address: adminEdit.info.address || '',
            description: adminEdit.info.description || "",
            hasParking: adminEdit.info.hasParking || false,
            hasElevator: adminEdit.info.hasElevator || false,
            hasBalcony: adminEdit.info.hasBalcony || false,
            hasFurniture: adminEdit.info.hasFurniture || false,
            hasAppliances: adminEdit.info.hasAppliances || false,
            hasInternet: adminEdit.info.hasInternet || false,
            hasSecurity: adminEdit.info.hasSecurity || false,
            price: adminEdit.info.price || 0,
            minRentDays: adminEdit.info.minRentDays || 0,
            rooms: adminEdit.info.rooms || 0,
            bedrooms: adminEdit.info.bedrooms || 0,
            bathrooms: adminEdit.info.bathrooms || 0,
            area: adminEdit.info.area || 0,
            floor: adminEdit.info.floor || '',
            totalFloors: adminEdit.info.totalFloors || '',
        },
        validationSchema: validateSchema,
        validateOnChange: false,
        validateOnMount: false,
        validateOnBlur: false,
        enableReinitialize: true,
        onSubmit: async (values, { resetForm }) => {
            // Проверяем наличие ID
            if (!adminEdit.info || !adminEdit.info.id) {
                setError("Ошибка: ID недвижимости не найден");
                return;
            }

            const propertyId = adminEdit.info.id;
            
            const formData = new FormData();
            // НЕ добавляем ID в FormData - передадим его через query параметры и headers
            
            for (let key in values) {
                if(key === 'floor' || key === 'totalFloors') {
                    if(values[key]) formData.append(key, String(values[key]));
                } else if (typeof values[key] === 'boolean') {
                    // Булевы значения преобразуем в строки
                    formData.append(key, values[key] ? 'true' : 'false');
                } else {
                    formData.append(key, String(values[key]));
                }
            }
            
            // Добавляем новые файлы
            if (files.length > 0) {
                for (let x = 0; x < files.length; x++) {
                    formData.append('file[]', files[x]);
                }
            }
            
            // Передаем ID отдельно, не в FormData
            adminPropertyEdit(formData, propertyId).then(e => {
                setAdminEdit({
                    isActive: false,
                    typeOfEdit: "",
                    info: {},
                })
                showInfoPopup("Недвижимость отредактирована")
                resetForm()
                setFiles([])
                setPreviewImages([])
                setExistingImages([])
            })
        },
    });

    return (
        <form onSubmit={formik.handleSubmit} onReset={e => formik.resetForm()}>
            <div className={"admin-property-edit"}>
                <h1 className={"admin-property-edit__title"}>Редактировать недвижимость</h1>
                <div className={"admin-property-edit__forms"}>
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
                    <Input title={adminEdit.info.transactionType === "Rent" ? "Цена за месяц (BYN)" : "Цена (BYN)"}
                           placeholder={adminEdit.info.transactionType === "Rent" ? "Введите цену за месяц" : "Введите цену"}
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
                    {adminEdit.info.transactionType === "Rent" && (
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
                <div className={"admin-property-edit__checkboxes"}>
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
                <Button type={"reset"}>
                    Очистить форму
                </Button>
                <div className={"admin-property-edit__actions"}>
                    <Button type={"submit"}>
                        Сохранить
                    </Button>
                    <Button onClick={handleDelete} type={"button"}>
                        Удалить недвижимость
                    </Button>
                    {error && <p className={"ui-error"}>{error}</p>}
                </div>
            </div>
        </form>
    );
};

export default AdminPropertyEdit;

