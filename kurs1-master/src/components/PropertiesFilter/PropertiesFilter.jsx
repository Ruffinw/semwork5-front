import React, {useState} from 'react';
import "./propertiesFilter.css";
import Input from "../ui/Input/Input";
import Button from "../ui/Button/Button";
import Checkbox from "../ui/CheckBox/Checkbox";

const PropertiesFilter = ({onFilterChange, filters, onReset}) => {
    const [isExpanded, setIsExpanded] = useState(true);

    // Подсчет активных фильтров
    const getActiveFiltersCount = () => {
        let count = 0;
        Object.keys(filters).forEach(key => {
            const value = filters[key];
            if (value !== '' && value !== false && value !== null && value !== undefined) {
                count++;
            }
        });
        return count;
    };

    const activeFiltersCount = getActiveFiltersCount();

    const handleChange = (field, value) => {
        onFilterChange({
            ...filters,
            [field]: value
        });
    };

    const handleCheckboxChange = (field, checked) => {
        const newFilters = {
            ...filters,
            [field]: checked
        };
        onFilterChange(newFilters);
    };

    const handleReset = () => {
        const resetFilters = {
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
        };
        onFilterChange(resetFilters);
        if (onReset) onReset();
    };

    return (
        <div className={"properties-filter"}>
            <div className={"properties-filter__header"}>
                <div className={"properties-filter__title-section"}>
                    <h2 className={"properties-filter__title"}>Фильтры</h2>
                    {activeFiltersCount > 0 && (
                        <span className={"properties-filter__badge"}>{activeFiltersCount}</span>
                    )}
                </div>
                <div className={"properties-filter__header-actions"}>
                    <button 
                        className={"properties-filter__toggle"}
                        onClick={() => setIsExpanded(!isExpanded)}
                    >
                        {isExpanded ? 'Свернуть' : 'Развернуть'}
                    </button>
                    {activeFiltersCount > 0 && (
                        <Button onClick={handleReset} type={"button"}>
                            Сбросить
                        </Button>
                    )}
                </div>
            </div>

            {isExpanded && (
                <div className={"properties-filter__content"}>
                    {activeFiltersCount > 0 && (
                        <div className={"properties-filter__active-filters"}>
                            <span className={"properties-filter__active-filters-label"}>Активные фильтры:</span>
                            <div className={"properties-filter__active-filters-tags"}>
                                {filters.propertyType && (
                                    <span className={"properties-filter__tag"}>
                                        Тип: {filters.propertyType === 'Apartment' ? 'Квартира' : 
                                              filters.propertyType === 'House' ? 'Дом' : 
                                              filters.propertyType === 'Commercial' ? 'Коммерческая' : 'Земельный участок'}
                                        <button onClick={() => handleChange('propertyType', '')}>×</button>
                                    </span>
                                )}
                                {filters.transactionType && (
                                    <span className={"properties-filter__tag"}>
                                        {filters.transactionType === 'Rent' ? 'Аренда' : 'Продажа'}
                                        <button onClick={() => handleChange('transactionType', '')}>×</button>
                                    </span>
                                )}
                                {filters.country && (
                                    <span className={"properties-filter__tag"}>
                                        Страна: {filters.country}
                                        <button onClick={() => handleChange('country', '')}>×</button>
                                    </span>
                                )}
                                {filters.city && (
                                    <span className={"properties-filter__tag"}>
                                        Город: {filters.city}
                                        <button onClick={() => handleChange('city', '')}>×</button>
                                    </span>
                                )}
                                {(filters.minPrice || filters.maxPrice) && (
                                    <span className={"properties-filter__tag"}>
                                        Цена: {filters.minPrice || '0'} - {filters.maxPrice || '∞'} BYN
                                        <button onClick={() => {
                                            handleChange('minPrice', '');
                                            handleChange('maxPrice', '');
                                        }}>×</button>
                                    </span>
                                )}
                            </div>
                        </div>
                    )}
                    <div className={"properties-filter__section"}>
                        <h3 className={"properties-filter__section-title"}>Основные параметры</h3>
                        <div className={"properties-filter__section-content"}>
                            <div className={"properties-filter__field"}>
                                <label>Тип недвижимости</label>
                                <select 
                                    value={filters.propertyType || ''}
                                    onChange={(e) => handleChange('propertyType', e.target.value)}
                                    className={"properties-filter__select"}
                                >
                                    <option value="">Все типы</option>
                                    <option value="Apartment">Квартира</option>
                                    <option value="House">Дом</option>
                                    <option value="Commercial">Коммерческая</option>
                                    <option value="Land">Земельный участок</option>
                                </select>
                            </div>

                            <div className={"properties-filter__field"}>
                                <label>Тип операции</label>
                                <select 
                                    value={filters.transactionType || ''}
                                    onChange={(e) => handleChange('transactionType', e.target.value)}
                                    className={"properties-filter__select"}
                                >
                                    <option value="">Все операции</option>
                                    <option value="Rent">Аренда</option>
                                    <option value="Sale">Продажа</option>
                                </select>
                            </div>

                            <div className={"properties-filter__field"}>
                                <Input
                                    title={"Страна"}
                                    placeholder={"Введите страну"}
                                    value={filters.country || ''}
                                    onChange={(e) => handleChange('country', e.target.value)}
                                />
                            </div>

                            <div className={"properties-filter__field"}>
                                <Input
                                    title={"Город"}
                                    placeholder={"Введите город"}
                                    value={filters.city || ''}
                                    onChange={(e) => handleChange('city', e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    <div className={"properties-filter__section"}>
                        <h3 className={"properties-filter__section-title"}>Цена и площадь</h3>
                        <div className={"properties-filter__section-content"}>
                            <div className={"properties-filter__field"}>
                                <Input
                                    title={"Минимальная цена (BYN)"}
                                    placeholder={"От"}
                                    type={"number"}
                                    value={filters.minPrice || ''}
                                    onChange={(e) => handleChange('minPrice', e.target.value)}
                                />
                            </div>

                            <div className={"properties-filter__field"}>
                                <Input
                                    title={"Максимальная цена (BYN)"}
                                    placeholder={"До"}
                                    type={"number"}
                                    value={filters.maxPrice || ''}
                                    onChange={(e) => handleChange('maxPrice', e.target.value)}
                                />
                            </div>

                            <div className={"properties-filter__field"}>
                                <Input
                                    title={"Минимальная площадь (м²)"}
                                    placeholder={"От"}
                                    type={"number"}
                                    value={filters.minArea || ''}
                                    onChange={(e) => handleChange('minArea', e.target.value)}
                                />
                            </div>

                            <div className={"properties-filter__field"}>
                                <Input
                                    title={"Максимальная площадь (м²)"}
                                    placeholder={"До"}
                                    type={"number"}
                                    value={filters.maxArea || ''}
                                    onChange={(e) => handleChange('maxArea', e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    <div className={"properties-filter__section"}>
                        <h3 className={"properties-filter__section-title"}>Характеристики</h3>
                        <div className={"properties-filter__section-content"}>
                            <div className={"properties-filter__field"}>
                                <Input
                                    title={"Минимум комнат"}
                                    placeholder={"От"}
                                    type={"number"}
                                    value={filters.minRooms || ''}
                                    onChange={(e) => handleChange('minRooms', e.target.value)}
                                />
                            </div>

                            <div className={"properties-filter__field"}>
                                <Input
                                    title={"Минимум спален"}
                                    placeholder={"От"}
                                    type={"number"}
                                    value={filters.minBedrooms || ''}
                                    onChange={(e) => handleChange('minBedrooms', e.target.value)}
                                />
                            </div>

                            <div className={"properties-filter__field"}>
                                <Input
                                    title={"Минимум ванных"}
                                    placeholder={"От"}
                                    type={"number"}
                                    value={filters.minBathrooms || ''}
                                    onChange={(e) => handleChange('minBathrooms', e.target.value)}
                                />
                            </div>

                            <div className={"properties-filter__field"}>
                                <Input
                                    title={"Этаж"}
                                    placeholder={"Введите этаж"}
                                    type={"number"}
                                    value={filters.floor || ''}
                                    onChange={(e) => handleChange('floor', e.target.value)}
                                />
                            </div>

                            {filters.transactionType === 'Rent' && (
                                <div className={"properties-filter__field"}>
                                    <Input
                                        title={"Мин. дней аренды"}
                                        placeholder={"Минимум"}
                                        type={"number"}
                                        value={filters.minRentDays || ''}
                                        onChange={(e) => handleChange('minRentDays', e.target.value)}
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    <div className={"properties-filter__section"}>
                        <h3 className={"properties-filter__section-title"}>Удобства</h3>
                        <div className={"properties-filter__section-content properties-filter__amenities"}>
                            <Checkbox
                                name={"hasParking"}
                                value={filters.hasParking || false}
                                onChange={(e) => handleCheckboxChange('hasParking', e.target.checked)}
                                title={"Парковка"}
                            />
                            <Checkbox
                                name={"hasElevator"}
                                value={filters.hasElevator || false}
                                onChange={(e) => handleCheckboxChange('hasElevator', e.target.checked)}
                                title={"Лифт"}
                            />
                            <Checkbox
                                name={"hasBalcony"}
                                value={filters.hasBalcony || false}
                                onChange={(e) => handleCheckboxChange('hasBalcony', e.target.checked)}
                                title={"Балкон"}
                            />
                            <Checkbox
                                name={"hasFurniture"}
                                value={filters.hasFurniture || false}
                                onChange={(e) => handleCheckboxChange('hasFurniture', e.target.checked)}
                                title={"Мебель"}
                            />
                            <Checkbox
                                name={"hasAppliances"}
                                value={filters.hasAppliances || false}
                                onChange={(e) => handleCheckboxChange('hasAppliances', e.target.checked)}
                                title={"Бытовая техника"}
                            />
                            <Checkbox
                                name={"hasInternet"}
                                value={filters.hasInternet || false}
                                onChange={(e) => handleCheckboxChange('hasInternet', e.target.checked)}
                                title={"Интернет"}
                            />
                            <Checkbox
                                name={"hasSecurity"}
                                value={filters.hasSecurity || false}
                                onChange={(e) => handleCheckboxChange('hasSecurity', e.target.checked)}
                                title={"Охрана"}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PropertiesFilter;

