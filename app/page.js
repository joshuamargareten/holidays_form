import HolidayForm from "./hf/HolidayForm";
import "./hf/hf.css";

export default function Page() {
  return (
    <div className="hf-page">
      <div className="hf-container">
        <header className="hf-header">
          <img className="hf-logo" src="/holiday_form_ui/teklink.svg" alt="logo" />
          <h1 className="hf-title">SET YOUR YOM TOV SCHEDULE</h1>
        </header>
        <HolidayForm />
      </div>
    </div>
  );
}
