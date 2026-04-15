import { useState } from "react";
import { useEffect } from "react";

export function useRates() {
  const [rates, setRates] = useState({ USD: 1 });

  useEffect(() => {
    const fetchRates = async () => {
      try {
        const response = await fetch("http://localhost:8080/rates");
        const data = await response.json();
        setRates(data);
      } catch (err) {
        console.log(err);
        alert("Network error");
      }
    };
    fetchRates();
  }, []);

  return rates;
}
