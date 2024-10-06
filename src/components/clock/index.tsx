import { useState } from 'react';

function Clock() {
  const monthList = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  const dayList = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];

  let [year, setYear] = useState<any>();
  let [hours, setHour] = useState<any>();
  let [minutes, setMinutes] = useState<any>();

  let [days, setDays] = useState<any>();
  let [months, setMonths] = useState<any>();
  let [monthDates, setMonthDate] = useState<any>();
  let session = 'PM';
  setInterval(() => {
    let date = new Date();
    let hour: number = date.getHours();
    setHour(hour);
    let minute = date.getMinutes();
    setMinutes(minute);

    let day = date.getDay();
    setDays(day);
    let month = date.getMonth();
    setMonths(month);
    let monthDate = date.getDate();
    setMonthDate(monthDate);
    let year = date.getFullYear();
    setYear(year);
  });
  let daay = dayList[days as number];
  let monthh = monthList[months as number];

  if (hours && hours < 12) {
    session = 'AM';
  }
  hours = hours < 10 ? '0' + hours : hours;
  minutes = minutes < 10 ? '0' + minutes : minutes;

  return (
    <div className="w-max">
      <div className="flex gap-2 font-poppins font-[275] text-[6rem] lg:text-[10rem] items-baseline leading-none">
        <p>{hours + ':'}</p>
        <p>{minutes}</p>
        <p className="text-[2.75rem]">{session}</p>
      </div>
      <p className="text-center font-poppins text-2xl font-normal">
        {daay}, {monthDates} {monthh} {year}
      </p>
    </div>
  );
}

export default Clock;
