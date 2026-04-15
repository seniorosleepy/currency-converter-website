import { useState } from "react";
import arrow from "../assets/arrow.svg";

function CurrencyBlockFrom({ from, setFrom, sum, setSum, rates }) {
  const [open, setOpen] = useState(false);
  const [lastCur, setLastCur] = useState("GBP");

  const currencies = ["USD", "EUR", "RUB", lastCur].filter(
    (v, i, arr) => arr.indexOf(v) === i,
  );

  return (
    <div className="block">
      <p className="titles">У меня есть</p>
      <div className="currency-choise">
        {currencies.map((cur) => (
          <div
            key={cur}
            className={`currency ${from === cur ? "active" : ""}`}
            onClick={() => setFrom(cur)}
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
                    setFrom(cur);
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

      <input
        type="number"
        value={sum}
        onChange={(e) => setSum(e.target.value)}
      />
    </div>
  );
}

export default CurrencyBlockFrom;
