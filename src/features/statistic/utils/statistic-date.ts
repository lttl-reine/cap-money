export type Period = 'day' | 'week' | 'month' | 'year' | 'all';

export function getDateRange(
    period: Period,
    currentMonth: Date,
    today = new Date(),
): { start: number; end: number } | null {
    const startOfDay = (date: Date) =>
        new Date(
            date.getFullYear(),
            date.getMonth(),
            date.getDate(),
        );

    let start: Date;
    let end: Date;

    switch (period) {
        case 'day': {
            start = startOfDay(today);
            end = new Date(start);
            end.setDate(end.getDate() + 1);
            break;
        }

        case 'week': {
            start = startOfDay(today);

            const day = start.getDay();
            const diff = day === 0 ? 6 : day - 1;

            start.setDate(start.getDate() - diff);

            end = new Date(start);
            end.setDate(end.getDate() + 7);
            break;
        }

        case 'month': {
            start = new Date(
                currentMonth.getFullYear(),
                currentMonth.getMonth(),
                1,
            );

            end = new Date(
                currentMonth.getFullYear(),
                currentMonth.getMonth() + 1,
                1,
            );
            break;
        }

        case 'year': {
            start = new Date(
                currentMonth.getFullYear(),
                0,
                1,
            );

            end = new Date(
                currentMonth.getFullYear() + 1,
                0,
                1,
            );
            break;
        }

        case 'all':
            return null;
    }

    return {
        start: start.getTime(),
        end: end.getTime(),
    };
}