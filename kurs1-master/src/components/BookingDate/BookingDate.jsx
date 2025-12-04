import React, {forwardRef} from 'react';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./bookingDate.css";
import {convertTime} from "../../utils/time";

const BookingDate = ({className, isStart, startDate, endDate, selected, onChange, label, minDate, name}) => {
    const Input = forwardRef(({ value, onClick }, ref) => (
        <div className="booking-date__input-wrapper">
            <input
                type="text"
                value={selected ? convertTime(new Date(selected).getTime()) : ''}
                placeholder={label}
                onClick={onClick}
                ref={ref}
                readOnly
                className="booking-date__input"
            />
            <svg 
                width="20" 
                height="20" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2"
                className="booking-date__icon"
            >
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
        </div>
    ));

    return (
        <div className={`booking-date ${className || ''}`}>
            <label className="booking-date__label">{label}</label>
            <DatePicker 
                dateFormat="dd.MM.yyyy"
                disablePast
                customInput={<Input />}
                name={name}
                selectsStart={isStart}
                selectsEnd={!isStart}
                startDate={startDate}
                endDate={endDate}
                minDate={minDate}
                selected={selected}
                onChange={onChange}
                calendarClassName="booking-date__calendar"
                wrapperClassName="booking-date__wrapper"
                popperClassName="booking-date__popper"
            />
        </div>
    );
};

export default BookingDate;