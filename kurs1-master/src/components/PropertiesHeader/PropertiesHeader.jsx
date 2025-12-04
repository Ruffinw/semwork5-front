import React, {useState} from 'react';
import {getPropertyImage} from "../../utils/images";
import {PhotoSlider} from "react-photo-view";
import 'react-photo-view/dist/react-photo-view.css';
import "./propertiesHeader.css"

const PropertiesHeader = ({data}) => {
    const [visible, setVisible] = useState(false);
    const [index, setIndex] = useState(0);
    const [mainImageIndex, setMainImageIndex] = useState(0);
    
    const loadPhoto = () => {
        const photos = [];
        if (data.images && data.images.length > 0) {
            data.images.forEach(elem => {
                photos.push({ src: getPropertyImage(elem.imageURL), width: 3, height: 1 })
            })
        } else {
            // Если нет изображений, используем placeholder
            photos.push({ src: '/api/public/properties/template.jpg', width: 3, height: 1 })
        }
        return photos
    }

    const photos = loadPhoto();
    const mainImage = photos[mainImageIndex] || photos[0];

    return (
        <>
            <PhotoSlider
                images={photos.map((item) => ({ src: item.src, key: item.src }))}
                visible={visible}
                onClose={() => setVisible(false)}
                index={index}
                onIndexChange={setIndex}
            />
            <div className={"properties-header default-padding"}>
                <div className={"properties-header__title-section"}>
                    <h1 className={"properties-header__title"}>{data.name}</h1>
                    <div className={"properties-header__location"}>
                        <span>{data.city}, {data.country}</span>
                        <span className={"properties-header__address"}>{data.address}</span>
                    </div>
                </div>
                
                <div className={"properties-header__gallery"}>
                    <div className={"properties-header__main-photo"} onClick={() => {
                        setIndex(mainImageIndex);
                        setVisible(true);
                    }}>
                        <img 
                            className={"properties-header__main-photo-img"} 
                            src={mainImage?.src || '/api/public/properties/template.jpg'} 
                            alt={data.name}
                        />
                        <div className={"properties-header__photo-overlay"}>
                            <span className={"properties-header__photo-count"}>{photos.length} фото</span>
                        </div>
                    </div>
                    
                    {photos.length > 1 && (
                        <div className={"properties-header__thumbnails"}>
                            {photos.slice(0, 8).map((photo, idx) => (
                                <div 
                                    key={idx} 
                                    className={`properties-header__thumbnail ${idx === mainImageIndex ? 'active' : ''}`}
                                    onClick={() => setMainImageIndex(idx)}
                                >
                                    <img 
                                        src={photo.src} 
                                        alt={`Фото ${idx + 1}`}
                                        className={"properties-header__thumbnail-img"}
                                    />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                
                <div className={"properties-header__stats"}>
                    <div className={"properties-header__stat"}>
                        <span className={"properties-header__stat-label"}>Общая площадь</span>
                        <span className={"properties-header__stat-value"}>{data.area} м²</span>
                    </div>
                    <div className={"properties-header__stat"}>
                        <span className={"properties-header__stat-label"}>Комнат</span>
                        <span className={"properties-header__stat-value"}>{data.rooms}</span>
                    </div>
                    <div className={"properties-header__stat"}>
                        <span className={"properties-header__stat-label"}>Этаж</span>
                        <span className={"properties-header__stat-value"}>
                            {data.floor ? `${data.floor} из ${data.totalFloors || data.floor}` : '-'}
                        </span>
                    </div>
                </div>
            </div>
        </>
    );
};

export default PropertiesHeader;
