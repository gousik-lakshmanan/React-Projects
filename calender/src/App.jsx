import { useState } from 'react'
import './App.css'

import leftarrow from "./assets/left.png";
import rightarrow from "./assets/right.jpg";

const dayOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function App() {

  const [selectedDate, setSelectedDate] = useState(new Date());

  const daysInMonth = () => {
    const daysArray = [];

    const firstDay = new Date(
      selectedDate.getFullYear(),
      selectedDate.getMonth(),
      1
    );

    const lastDay = new Date(
      selectedDate.getFullYear(),
      selectedDate.getMonth() + 1,
      0
    );

    // Empty slots before first day
    for (let i = 0; i < firstDay.getDay(); i++) {
      daysArray.push(null);
    }

    // Actual days of the month
    for (let day = 1; day <= lastDay.getDate(); day++) {
      daysArray.push(
        new Date(
          selectedDate.getFullYear(),
          selectedDate.getMonth(),
          day
        )
      );
    }

    return daysArray;
  };

  const handleChangeMonth = (e) => {
    const newMonth=parseInt(e.target.value, 10);
    setSelectedDate(new Date(selectedDate.getFullYear(), newMonth, 1))
  };

  const handleChangeYear = (e) => {
    const newYear=parseInt(e.target.value, 10);
    setSelectedDate(new Date(newYear, selectedDate.getMonth(), 1))
  };

  const isSameDay = (date1, date2) => {
    return date1.getDate() === date2.getDate() 
    && date1.getMonth() === date2.getMonth() 
    && date1.getFullYear() === date2.getFullYear();
  }


  return (
    <>
      <div className="calender">
        <div className="header">
          <button onClick={() => {
              setSelectedDate(new Date(selectedDate.getFullYear(),
              selectedDate.getMonth() - 1, 1));
            }}
          >
            <img src={leftarrow} />
          </button>
          <select id="" value={selectedDate.getMonth()} onChange={handleChangeMonth}>
            {
              months.map((month, index) => (
                <option value={index} key={index}>
                  {month}</option>
              ))
            }
          </select>
          <select id="" value={selectedDate.getFullYear()} onChange={handleChangeYear}>
            {
              Array.from({ length: 10 }, (_, i) => selectedDate.getFullYear() - 5 + i).map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))
            }
          </select>
          <button onClick={() => {
              setSelectedDate(new Date(selectedDate.getFullYear(),
              selectedDate.getMonth() + 1, 1));
            }}
          >
            <img src={rightarrow} />
          </button>
        </div>
        <div className="daysOfWeek">
          {dayOfWeek.map((day) => (
            <div key={day}>{day}</div>
          ))}
        </div>
        <div className="days">
          {daysInMonth().map((day, index) => (
            <div key={index} className={day? (isSameDay(day, new Date()))?"day current":day :"empty"}>
              {day ? day.getDate() : ""}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default App