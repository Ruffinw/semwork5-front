import React, {useContext, useEffect, useId, useState} from 'react';
import {OtherContext} from "../../app/context/OtherContext";
import * as Yup from "yup";
import useInfoPopup from "../../hooks/useInfoPopup";
import {useFormik} from "formik";
import {propertyDelete, propertyEdit as editPropertyAPI} from "../../api/API";
import Input from "../ui/Input/Input";
import Counter from "../ui/Counter/Counter";
import Checkbox from "../ui/CheckBox/Checkbox";
import Button from "../ui/Button/Button";
import {getPropertyImage} from "../../utils/images";
import "./propertiesManageEdit.css";

const PropertiesManageEdit = () => {
    const {propertyEdit, setPropertyEdit} = useContext(OtherContext)
    const id = useId();

    const validateSchema = Yup.object().shape({
        name: Yup.string().required("Это поле обязательно"),
        fullName: Yup.string().required("Это поле обязательно"),
    });

    const [error, setError] = useState("")
    const [files, setFiles] = useState([])
    // eslint-disable-next-line no-unused-vars
    const [existingImages, setExistingImages] = useState(propertyEdit.info.images || [])
    const [previewImages, setPreviewImages] = useState([])
    const {showInfoPopup} = useInfoPopup()

    const handleDelete = () => {
        propertyDelete({id: propertyEdit.info.id}).then(e => {
            setPropertyEdit({
                isActive: false,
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
        if (propertyEdit.info.images && propertyEdit.info.images.length > 0) {
            const existingPreviews = propertyEdit.info.images.map(img => ({
                id: img.id,
                url: getPropertyImage(img.imageURL),
                isNew: false
            }));
            setPreviewImages(existingPreviews);
            setExistingImages(propertyEdit.info.images);
        } else {
            // Если изображений нет, очищаем превью
            setPreviewImages([]);
            setExistingImages([]);
        }
        // Сбрасываем файлы при изменении объекта
        setFiles([]);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [propertyEdit.info.id]);

    const formik = useFormik({
        initialValues: {
            name: propertyEdit.info.name || '',
            fullName: propertyEdit.info.fullName || '',
            country: propertyEdit.info.country || '',
            city: propertyEdit.info.city || '',
            address: propertyEdit.info.address || '',
            description: propertyEdit.info.description || "",
            hasParking: propertyEdit.info.hasParking || false,
            hasElevator: propertyEdit.info.hasElevator || false,
            hasBalcony: propertyEdit.info.hasBalcony || false,
            hasFurniture: propertyEdit.info.hasFurniture || false,
            hasAppliances: propertyEdit.info.hasAppliances || false,
            hasInternet: propertyEdit.info.hasInternet || false,
            hasSecurity: propertyEdit.info.hasSecurity || false,
            price: propertyEdit.info.price || 0,
            minRentDays: propertyEdit.info.minRentDays || 0,
            rooms: propertyEdit.info.rooms || 0,
            bedrooms: propertyEdit.info.bedrooms || 0,
            bathrooms: propertyEdit.info.bathrooms || 0,
            area: propertyEdit.info.area || 0,
            floor: propertyEdit.info.floor || '',
            totalFloors: propertyEdit.info.totalFloors || '',
        },
        validationSchema: validateSchema,
        validateOnChange: false,
        validateOnMount: false,
        validateOnBlur: false,
        enableReinitialize: true,
        onSubmit: async (values, { resetForm }) => {
            // Проверяем наличие ID
            if (!propertyEdit.info || !propertyEdit.info.id) {
                setError("Ошибка: ID недвижимости не найден");
                return;
            }

            const propertyId = propertyEdit.info.id;
            console.log('Отправка данных для редактирования. ID:', propertyId);

            const formData = new FormData();
            
            // НЕ добавляем ID в FormData - передадим его через query параметры и headers
            // Это более надежно с multer при наличии файлов
            
            // Добавляем все остальные поля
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
            
            // Добавляем новые файлы в конце
            if (files.length > 0) {
                console.log('Добавляем файлы:', files.length);
                for (let x = 0; x < files.length; x++) {
                    formData.append('file[]', files[x]);
                }
            } else {
                console.log('Нет файлов для добавления');
            }
            
            // Убеждаемся, что ID точно есть
            if (!propertyId) {
                console.error('ОШИБКА: ID не найден!');
                setError("Ошибка: ID недвижимости не найден");
                return;
            }
            
            console.log('Отправляем запрос на редактирование с ID:', propertyId, 'через query параметры');
            // Передаем ID отдельно, не в FormData
            editPropertyAPI(formData, propertyId).then(e => {
                console.log('Ответ от сервера:', e.status, e.data);
                if(e.data?.error) {
                    console.error('Ошибка от сервера:', e.data.error);
                    setError(e.data?.error)
                } else if(e.status === 200) {
                    setPropertyEdit({
                        isActive: false,
                        info: {},
                    })
                    showInfoPopup("Недвижимость отредактирована")
                    resetForm()
                    setFiles([])
                    setPreviewImages([])
                    setExistingImages([])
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

    return (
        <form onSubmit={formik.handleSubmit} onReset={e => formik.resetForm()}>
            <div className={"properties-manager-add"}>
                <h1 className={"properties-manager-add__title"}>Редактировать недвижимость</h1>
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
                    <Input title={propertyEdit.info.transactionType === "Rent" ? "Цена за месяц (BYN)" : "Цена (BYN)"}
                           placeholder={propertyEdit.info.transactionType === "Rent" ? "Введите цену за месяц" : "Введите цену"}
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
                    {propertyEdit.info.transactionType === "Rent" && (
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
                <Button type={"reset"}>
                    Очистить форму
                </Button>
                <div className={"properties-manager-add__actions"}>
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

export default PropertiesManageEdit;

