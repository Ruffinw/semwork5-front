import React, {useState, useEffect} from 'react';
import PropertyCard from "../PropertyCard/PropertyCard";
import PropertiesFilter from "../PropertiesFilter/PropertiesFilter";
import "./propertiesList.css"
import axios from "axios";
import {baseURL} from "../../app/config/config";

const PropertiesList = () => {
    const [filters, setFilters] = useState({
        propertyType: '',
        transactionType: '',
        country: '',
        city: '',
        minPrice: '',
        maxPrice: '',
        minArea: '',
        maxArea: '',
        minRooms: '',
        minBedrooms: '',
        minBathrooms: '',
        floor: '',
        minRentDays: '',
        hasParking: false,
        hasElevator: false,
        hasBalcony: false,
        hasFurniture: false,
        hasAppliances: false,
        hasInternet: false,
        hasSecurity: false,
    });
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProperties = async () => {
            setLoading(true);
            try {
                // Строим query параметры
                const params = new URLSearchParams();
                
                Object.keys(filters).forEach(key => {
                    const value = filters[key];
                    if (value !== '' && value !== false && value !== null && value !== undefined) {
                        params.append(key, value);
                    }
                });

                const response = await axios.get(`${baseURL}/properties/list?${params.toString()}`);
                setData(response.data || []);
            } catch (error) {
                console.error('Error fetching properties:', error);
                setData([]);
            } finally {
                setLoading(false);
            }
        };

        const timeoutId = setTimeout(() => {
            fetchProperties();
        }, 300); // Небольшая задержка для debounce при вводе текста

        return () => clearTimeout(timeoutId);
    }, [filters]);

    const handleFilterChange = (newFilters) => {
        setFilters(newFilters);
    };

    const handleReset = () => {
        // Фильтры уже сброшены в компоненте фильтра через onFilterChange
        // useEffect автоматически обновит данные
    };

    return (
        <>
            <hr className={"line--gray"}/>
            <div className={"default-padding"}>
                <PropertiesFilter 
                    filters={filters}
                    onFilterChange={handleFilterChange}
                    onReset={handleReset}
                />
            </div>
            <hr className={"line--gray"}/>
            <div className={"default-padding"}>
                {!loading && (
                    <div className={"properties-list__header"}>
                        <h3 className={"properties-list__count"}>
                            Найдено: {data.length} {data.length === 1 ? 'объект' : data.length < 5 ? 'объекта' : 'объектов'}
                        </h3>
                    </div>
                )}
            </div>
            <div className={"properties-list default-padding"}>
                {loading ? (
                    <div className={"properties-list__loading"}>Загрузка...</div>
                ) : data && data.length > 0 ? (
                    data.map((elem, index) => (<PropertyCard key={elem.id || index} data={elem} />))
                ) : (
                    <div className={"properties-list__empty"}>Недвижимость не найдена</div>
                )}
            </div>
        </>
    );
};

export default PropertiesList;

