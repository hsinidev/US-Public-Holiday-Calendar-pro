
export interface Holiday {
  name: string;
  date: Date;
}

// Helper to get the Nth specific weekday of a month
// year: e.g., 2024
// month: 0-11 (Jan=0, Dec=11)
// dayOfWeek: 0-6 (Sun=0, Mon=1, ..., Sat=6)
// n: 1-5 (1st, 2nd, 3rd, 4th, 5th)
const getNthDayOfMonth = (year: number, month: number, dayOfWeek: number, n: number): Date => {
  const date = new Date(year, month, 1);
  let count = 0;
  while (count < n) {
    if (date.getDay() === dayOfWeek) {
      count++;
    }
    if (count < n) {
      date.setDate(date.getDate() + 1);
    }
  }
  return date;
};

// Helper to get the last specific weekday of a month
const getLastDayOfMonth = (year: number, month: number, dayOfWeek: number): Date => {
    const date = new Date(year, month + 1, 0); // Start at the last day of the month
    while(date.getDay() !== dayOfWeek) {
        date.setDate(date.getDate() - 1);
    }
    return date;
};


// Main function to calculate all US Federal Holidays for a given year
export const getUSFederalHolidays = (year: number): Holiday[] => {
  const holidays: Holiday[] = [];

  // New Year's Day: January 1
  let newYearsDay = new Date(year, 0, 1);
  if (newYearsDay.getDay() === 6) { // Saturday
    newYearsDay.setDate(newYearsDay.getDate() - 1);
  } else if (newYearsDay.getDay() === 0) { // Sunday
    newYearsDay.setDate(newYearsDay.getDate() + 1);
  }
  holidays.push({ name: "New Year's Day", date: newYearsDay });

  // Martin Luther King, Jr.'s Birthday: Third Monday in January
  holidays.push({ name: "Martin Luther King, Jr.'s Birthday", date: getNthDayOfMonth(year, 0, 1, 3) });

  // Washington's Birthday (Presidents' Day): Third Monday in February
  holidays.push({ name: "Washington's Birthday (Presidents' Day)", date: getNthDayOfMonth(year, 1, 1, 3) });

  // Memorial Day: Last Monday in May
  holidays.push({ name: "Memorial Day", date: getLastDayOfMonth(year, 4, 1) });
  
  // Juneteenth National Independence Day: June 19
  let juneteenth = new Date(year, 5, 19);
  if (juneteenth.getDay() === 6) { // Saturday
    juneteenth.setDate(juneteenth.getDate() - 1);
  } else if (juneteenth.getDay() === 0) { // Sunday
    juneteenth.setDate(juneteenth.getDate() + 1);
  }
  holidays.push({ name: "Juneteenth National Independence Day", date: juneteenth });

  // Independence Day: July 4
  let independenceDay = new Date(year, 6, 4);
  if (independenceDay.getDay() === 6) { // Saturday
    independenceDay.setDate(independenceDay.getDate() - 1);
  } else if (independenceDay.getDay() === 0) { // Sunday
    independenceDay.setDate(independenceDay.getDate() + 1);
  }
  holidays.push({ name: "Independence Day", date: independenceDay });

  // Labor Day: First Monday in September
  holidays.push({ name: "Labor Day", date: getNthDayOfMonth(year, 8, 1, 1) });

  // Columbus Day: Second Monday in October
  holidays.push({ name: "Columbus Day", date: getNthDayOfMonth(year, 9, 1, 2) });

  // Veterans Day: November 11
  let veteransDay = new Date(year, 10, 11);
  if (veteransDay.getDay() === 6) { // Saturday
    veteransDay.setDate(veteransDay.getDate() - 1);
  } else if (veteransDay.getDay() === 0) { // Sunday
    veteransDay.setDate(veteransDay.getDate() + 1);
  }
  holidays.push({ name: "Veterans Day", date: veteransDay });

  // Thanksgiving Day: Fourth Thursday in November
  holidays.push({ name: "Thanksgiving Day", date: getNthDayOfMonth(year, 10, 4, 4) });

  // Christmas Day: December 25
  let christmasDay = new Date(year, 11, 25);
  if (christmasDay.getDay() === 6) { // Saturday
    christmasDay.setDate(christmasDay.getDate() - 1);
  } else if (christmasDay.getDay() === 0) { // Sunday
    christmasDay.setDate(christmasDay.getDate() + 1);
  }
  holidays.push({ name: "Christmas Day", date: christmasDay });

  return holidays.sort((a, b) => a.date.getTime() - b.date.getTime());
};
