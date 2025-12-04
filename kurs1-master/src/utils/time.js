export const convertTime = (value) => {
    const date = new Date();
    const formatter = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'short' });
    date.setTime(value);
    const formattedDate = formatter.format(date);
    return formattedDate
}

export const convertTimeFromDB = (value) => {
    const date = new Date(value);
    const formatter = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'short' });
    const formattedDate = formatter.format(date);
    return formattedDate
}

export const getTimeDeltaFromNow = (value) => {
    const date = new Date(value);
    const delta = new Date().getTime() - date.getTime();
    return Math.round(delta / 1000 / 24 / 60 / 60)
}