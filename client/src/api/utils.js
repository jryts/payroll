import { differenceInSeconds } from 'date-fns'




export function calcBusinessDays(dDate1, dDate2) {
    var startDate = new Date(dDate1);
    var endDate = new Date(dDate2);

    let is2Month = monthDiff(startDate, endDate);
    if (is2Month > 0) {
        let month1 = startDate.getMonth();
        let month2 = endDate.getMonth();

        let month1Dates = [];
        let month2Dates = [];

        const dates = getDates(startDate, endDate)
        dates.forEach(function (date) {
            const checkMonth = date.getMonth();
            if (checkMonth == month1) {
                month1Dates.push(date)
            } else {
                month2Dates.push(date)
            }
        })

        return {
            month1: {
                from: month1Dates[0],
                to: month1Dates[month1Dates.length - 1],
                noOfDays: getDays(month1Dates[0], month1Dates[month1Dates.length - 1])
            },
            month2: {
                from: month2Dates[0],
                to: month2Dates[month2Dates.length - 1],
                noOfDays: getDays(month2Dates[0], month2Dates[month2Dates.length - 1])
            }
        }
    } else {
        return getDays(startDate, endDate);
    }
}

function monthDiff(d1, d2) {
    var months;
    months = (d2.getFullYear() - d1.getFullYear()) * 12;
    months -= d1.getMonth();
    months += d2.getMonth();
    return months <= 0 ? 0 : months;
}

function getDays(startDate, endDate) {
    var elapsed, daysAfterLastSunday, daysBeforeFirstSunday;
    var ifThen = function (a, b, c) {
        return a == b ? c : a;
    };

    elapsed = endDate - startDate;
    elapsed /= 86400000;

    daysBeforeFirstSunday = (7 - startDate.getDay()) % 7;
    daysAfterLastSunday = endDate.getDay();

    elapsed -= (daysBeforeFirstSunday + daysAfterLastSunday);
    elapsed = (elapsed / 7) * 5;
    elapsed += ifThen(daysBeforeFirstSunday - 1, -1, 0) + ifThen(daysAfterLastSunday, 6, 5);

    return Math.ceil(elapsed);
}


function getDates(startDate, endDate) {
    const dates = []
    let currentDate = startDate
    const addDays = function (days) {
        const date = new Date(this.valueOf())
        date.setDate(date.getDate() + days)
        return date
    }
    while (currentDate <= endDate) {
        dates.push(currentDate)
        currentDate = addDays.call(currentDate, 1)
    }
    return dates
}