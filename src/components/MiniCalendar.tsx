import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

type Props = {
  date: Date;
  setDate: (date: Date) => void;
};

export default function MiniCalendar({ date, setDate }: Props) {

  return (
    <div className="bg-white p-4 rounded-xl shadow">

      <DatePicker
        selected={date}
        onChange={(d:Date)=>setDate(d)}
        inline
        showMonthDropdown
        showYearDropdown
        dropdownMode="select"
        yearDropdownItemNumber={200}
        minDate={new Date(1900,0,1)}
        maxDate={new Date(2100,11,31)}
      />

    </div>
  );
}