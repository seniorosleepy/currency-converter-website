import { useState } from "react";
import { useRates } from "./components/useRates";
import { convert } from "./components/utils";
import CurrencyBlockFrom from "./components/CurrencyBlockFrom";
import CurrencyBlockTo from "./components/CurrencyBlockTo";
import CrossArrow from "../src/assets/crossArrow.svg";

function App() {
  const rates = useRates();
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("USD");
  const [sum, setSum] = useState("");
  
  const result = convert(sum, from, to, rates);

  function swap() {
    const temp = from;
    setFrom(to);
    setTo(temp);
  }

  return (
    <div className="container">
      <CurrencyBlockFrom
        from={from}
        setFrom={setFrom}
        sum={sum}
        setSum={setSum}
        rates={rates}
      />

      <img src={CrossArrow} alt="" onClick={swap} className="crossArrow" />

      <CurrencyBlockTo to={to} setTo={setTo} result={result} rates={rates} />
    </div>
  );
}

export default App;
