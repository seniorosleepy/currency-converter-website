import { useState } from "react";
import arrow from "../assets/arrow.svg";

function CurrencyBlockTo({ to, setTo, result, rates }) {
  const [open, setOpen] = useState(false);
  const [lastCur, setLastCur] = useState("GBP");
  const date = new Date().toLocaleDateString();

  const currencies = ["USD", "EUR", "RUB", lastCur].filter(
    (v, i, arr) => arr.indexOf(v) === i,
  );

  return (
    <div className="block">
      <p className="titles">Хочу приобрести</p>
      <div className="currency-choise">
        {currencies.map((cur) => (
          <div
            key={cur}
            className={`currency ${to === cur ? "active" : ""}`}
            onClick={() => setTo(cur)}
          >
            {cur}
          </div>
        ))}

        <div className="dropDown">
          <img
            src={arrow}
            onClick={() => setOpen(!open)}
            className="currency"
          />

          {open && (
            <div className="menu">
              {Object.keys(rates).map((cur) => (
                <div
                  key={cur}
                  className="addCur"
                  onClick={() => {
                    setTo(cur);
                    setLastCur(cur);
                    setOpen(false);
                  }}
                >
                  {cur}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <input type="number" value={result} readOnly />
      <p className="date">Данные за {date}</p>
    </div>
  );
}

export default CurrencyBlockTo;
