export const formatCreatedAt = (createdAt: number | Date) => {
    const date = new Date(createdAt);

    if (Number.isNaN(date.getTime())) return '';

    const formattedDate = date.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
    });

    const formattedTime = date.toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
    });

    return `${formattedDate} at ${formattedTime}`;
};