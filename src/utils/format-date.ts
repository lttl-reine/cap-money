export const formatCreatedAt = (createdAt: number | Date, locale = 'en-GB') => {
    const date = new Date(createdAt);

    if (Number.isNaN(date.getTime())) return '';

    const formattedDate = date.toLocaleDateString(locale, {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
    });

    const formattedTime = date.toLocaleTimeString(locale, {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
    });

    return `${formattedDate}${locale === 'vi-VN' ? ' lúc ' : ' at '}${formattedTime}`;
};