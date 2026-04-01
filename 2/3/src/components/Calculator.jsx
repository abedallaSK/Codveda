import React, { useState, useEffect, useCallback, useRef } from "react";
import * as math from "mathjs";

export default function Calculator({ saveLocally }) {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("0");
  const [mode, setMode] = useState("pro");
  const [history, setHistory] = useState(() => {
    try {
      if (!saveLocally) return [];
      const s = localStorage.getItem("abedallask-history");
      return s ? JSON.parse(s) : [];
    } catch (e) {
      return [];
    }
  });
  const [showHistory, setShowHistory] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [isRad, setIsRad] = useState(true);
  const [memory, setMemory] = useState(() => {
    try {
      if (!saveLocally) return 0;
      const s = localStorage.getItem("abedallask-memory");
      return s ? parseFloat(s) : 0;
    } catch (e) {
      return 0;
    }
  });

  // Converter State
  const [convCat, setConvCat] = useState("Length");
  const [convFrom, setConvFrom] = useState("meters");
  const [convTo, setConvTo] = useState("feet");
  const [convValue, setConvValue] = useState(""); // Added: input value for converter

  // BMI Calculator State
  const [bmiWeight, setBmiWeight] = useState("");
  const [bmiHeight, setBmiHeight] = useState("");
  const [bmiUnit, setBmiUnit] = useState("metric");

  // Tip Calculator State
  const [tipBill, setTipBill] = useState("");
  const [tipPercent, setTipPercent] = useState("15");
  const [tipPeople, setTipPeople] = useState("1");

  // Loan Calculator State
  const [loanAmount, setLoanAmount] = useState("");
  const [loanRate, setLoanRate] = useState("");
  const [loanTerm, setLoanTerm] = useState("");
  const [loanType, setLoanType] = useState("years");

  // Age Calculator State
  const [birthDate, setBirthDate] = useState("");
  const [ageResult, setAgeResult] = useState(null);

  const conversionData = {
    Length: {
      units: ["meters", "kilometers", "centimeters", "miles", "feet", "inches"],
      rates: {
        meters: 1,
        kilometers: 1000,
        centimeters: 0.01,
        miles: 1609.344,
        feet: 0.3048,
        inches: 0.0254,
      },
    },
    Weight: {
      units: ["kilograms", "grams", "pounds", "ounces"],
      rates: {
        kilograms: 1,
        grams: 0.001,
        pounds: 0.45359237,
        ounces: 0.02834952,
      },
    },
    Data: {
      units: ["bytes", "kilobytes", "megabytes", "gigabytes", "terabytes"],
      rates: {
        bytes: 1,
        kilobytes: 1024,
        megabytes: 1048576,
        gigabytes: 1073741824,
        terabytes: 1099511627776,
      },
    },
    Temperature: {
      units: ["celsius", "fahrenheit", "kelvin"],
    },
    Area: {
      units: [
        "sqMeters",
        "sqKilometers",
        "sqCentimeters",
        "sqMiles",
        "sqFeet",
        "acres",
        "hectares",
      ],
      rates: {
        sqMeters: 1,
        sqKilometers: 1e6,
        sqCentimeters: 0.0001,
        sqMiles: 2.59e6,
        sqFeet: 0.092903,
        acres: 4046.86,
        hectares: 10000,
      },
    },
    Volume: {
      units: [
        "liters",
        "milliliters",
        "cubicMeters",
        "gallons",
        "quarts",
        "pints",
        "cups",
      ],
      rates: {
        liters: 1,
        milliliters: 0.001,
        cubicMeters: 1000,
        gallons: 3.78541,
        quarts: 0.946353,
        pints: 0.473176,
        cups: 0.236588,
      },
    },
    Speed: {
      units: ["m/s", "km/h", "mph", "knots", "mach"],
      rates: {
        "m/s": 1,
        "km/h": 0.277778,
        mph: 0.44704,
        knots: 0.514444,
        mach: 343,
      },
    },
    Time: {
      units: ["seconds", "minutes", "hours", "days", "weeks", "years"],
      rates: {
        seconds: 1,
        minutes: 60,
        hours: 3600,
        days: 86400,
        weeks: 604800,
        years: 31536000,
      },
    },
  };

  useEffect(() => {
    if (saveLocally) {
      if (history.length > 0)
        localStorage.setItem("abedallask-history", JSON.stringify(history));
      else localStorage.removeItem("abedallask-history");
    } else {
      localStorage.removeItem("abedallask-history");
    }
  }, [history, saveLocally]);

  useEffect(() => {
    if (saveLocally) {
      if (memory !== 0)
        localStorage.setItem("abedallask-memory", String(memory));
      else localStorage.removeItem("abedallask-memory");
    } else {
      localStorage.removeItem("abedallask-memory");
    }
  }, [memory, saveLocally]);

  // Programmer mode bases
  const bases = { hex: "0", dec: "0", oct: "0", bin: "0" };
  const [activeKey, setActiveKey] = useState(null);
  const scrollRef = useRef(null);

  // Math Evaluator
  const evaluateExpression = (expr) => {
    if (!expr) return "0";
    try {
      let safeExpr = expr
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/π/g, "pi");
      if (!isRad) {
        safeExpr = safeExpr.replace(/sin\((.*?)\)/g, "sin(($1) * pi / 180)");
        safeExpr = safeExpr.replace(/cos\((.*?)\)/g, "cos(($1) * pi / 180)");
        safeExpr = safeExpr.replace(/tan\((.*?)\)/g, "tan(($1) * pi / 180)");
      }
      if (safeExpr.includes("x") || safeExpr.includes("y")) {
        return math.simplify(safeExpr).toString();
      }
      let res = math.evaluate(safeExpr);
      if (typeof res === "number") {
        res = Math.round(res * 1000000000) / 1000000000;
      }
      return String(res);
    } catch (e) {
      return "Error";
    }
  };

  const parsedResult = parseFloat(
    evaluateExpression(expression) !== "Error" && expression
      ? evaluateExpression(expression)
      : result,
  );

  if (
    !isNaN(parsedResult) &&
    Math.abs(parsedResult) < Number.MAX_SAFE_INTEGER
  ) {
    const intVal = Math.trunc(parsedResult);
    bases.hex = (intVal >>> 0).toString(16).toUpperCase();
    bases.dec = intVal.toString(10);
    bases.oct = (intVal >>> 0).toString(8);
    bases.bin = (intVal >>> 0).toString(2);
  }

  const getConversionResult = () => {
    // FIX: Use convValue input instead of parsedResult
    const val = convValue === "" ? 0 : parseFloat(convValue);
    if (isNaN(val)) return "0";
    
    if (convCat === "Temperature") {
      let c;
      if (convFrom === "celsius") c = val;
      else if (convFrom === "fahrenheit") c = ((val - 32) * 5) / 9;
      else if (convFrom === "kelvin") c = val - 273.15;
      else return "0";

      if (convTo === "celsius") return Math.round(c * 10000) / 10000;
      if (convTo === "fahrenheit")
        return Math.round(((c * 9) / 5 + 32) * 10000) / 10000;
      if (convTo === "kelvin") return Math.round((c + 273.15) * 10000) / 10000;
      return "0";
    } else {
      const rates = conversionData[convCat].rates;
      if (!rates) return "0";
      const inBase = val * rates[convFrom];
      const out = inBase / rates[convTo];
      return Math.round(out * 1000000) / 1000000;
    }
  };

  // BMI Functions
  const calculateBMI = () => {
    const weight = parseFloat(bmiWeight);
    const height = parseFloat(bmiHeight);
    if (isNaN(weight) || isNaN(height) || height <= 0 || weight <= 0)
      return null;

    let bmi;
    if (bmiUnit === "metric") {
      bmi = weight / Math.pow(height / 100, 2);
    } else {
      bmi = (weight / Math.pow(height, 2)) * 703;
    }
    return Math.round(bmi * 10) / 10;
  };

  const getBMICategory = (bmi) => {
    if (bmi < 18.5) return { label: "Underweight", color: "text-blue-500" };
    if (bmi < 25) return { label: "Normal", color: "text-green-500" };
    if (bmi < 30) return { label: "Overweight", color: "text-orange-500" };
    return { label: "Obese", color: "text-red-500" };
  };

  // Tip Functions
  const calculateTip = () => {
    const bill = parseFloat(tipBill);
    const percent = parseFloat(tipPercent);
    const people = parseInt(tipPeople) || 1;
    if (isNaN(bill) || isNaN(percent)) return null;

    const tipAmount = bill * (percent / 100);
    const total = bill + tipAmount;
    return {
      tip: Math.round(tipAmount * 100) / 100,
      total: Math.round(total * 100) / 100,
      perPerson: Math.round((total / people) * 100) / 100,
    };
  };

  // Loan Functions
  const calculateLoan = () => {
    const principal = parseFloat(loanAmount);
    const annualRate = parseFloat(loanRate) / 100;
    const term =
      loanType === "years" ? parseFloat(loanTerm) * 12 : parseFloat(loanTerm);

    if (isNaN(principal) || isNaN(annualRate) || isNaN(term) || term <= 0)
      return null;

    const monthlyRate = annualRate / 12;
    const payment =
      (principal * (monthlyRate * Math.pow(1 + monthlyRate, term))) /
      (Math.pow(1 + monthlyRate, term) - 1);
    const totalPayment = payment * term;
    const totalInterest = totalPayment - principal;

    return {
      monthly: Math.round(payment * 100) / 100,
      total: Math.round(totalPayment * 100) / 100,
      interest: Math.round(totalInterest * 100) / 100,
    };
  };

  // Age Functions
  const calculateAge = () => {
    if (!birthDate) return null;
    const birth = new Date(birthDate);
    const today = new Date();

    if (birth > today) return null;

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    return { years, months, days };
  };

  const handleInput = useCallback((val) => {
    setActiveKey(val);
    setTimeout(() => setActiveKey(null), 100);
    setExpression((prev) => {
      if (prev === "Error" || prev === "Infinity") return String(val);
      return prev + String(val);
    });
    setTimeout(() => {
      if (scrollRef.current)
        scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
    }, 10);
  }, []);

  const calculate = useCallback(() => {
    setActiveKey("=");
    setTimeout(() => setActiveKey(null), 100);
    setExpression((prev) => {
      if (!prev) return prev;
      const res = evaluateExpression(prev);
      setResult(res);
      if (res !== "Error") {
        setHistory((h) => [{ expression: prev, result: res }, ...h]);
        return res;
      }
      return prev;
    });
  }, [isRad]);

  const clearAll = useCallback(() => {
    setActiveKey("AC");
    setTimeout(() => setActiveKey(null), 100);
    setExpression("");
    setResult("0");
  }, []);

  const handleDelete = useCallback(() => {
    setActiveKey("DEL");
    setTimeout(() => setActiveKey(null), 100);
    setExpression((prev) => {
      if (prev.length > 0) return prev.slice(0, -1);
      return "";
    });
  }, []);

  const handleMemory = useCallback(
    (action) => {
      setActiveKey(action);
      setTimeout(() => setActiveKey(null), 100);
      switch (action) {
        case "MC":
          setMemory(0);
          break;
        case "MR":
          handleInput(String(memory));
          break;
        case "M+":
          try {
            setMemory(
              (prev) =>
                prev + parseFloat(evaluateExpression(expression || "0")),
            );
          } catch (e) {}
          break;
        case "M-":
          try {
            setMemory(
              (prev) =>
                prev - parseFloat(evaluateExpression(expression || "0")),
            );
          } catch (e) {}
          break;
      }
    },
    [expression, memory, handleInput],
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        e.target &&
        (e.target.tagName === "INPUT" || e.target.tagName === "SELECT")
      )
        return;
      const key = e.key;
      if (/[0-9\.\+\-\*\/\(\)\^%]/.test(key)) {
        if (key === "*") handleInput("×");
        else if (key === "/") handleInput("÷");
        else handleInput(key);
      } else if (key === "Enter" || key === "=") {
        e.preventDefault();
        calculate();
      } else if (key === "Escape") {
        clearAll();
      } else if (key === "Backspace") {
        handleDelete();
      } else if (key.toLowerCase() === "p") {
        handleInput("π");
      } else if (key.toLowerCase() === "x") {
        handleInput("x");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleInput, calculate, clearAll, handleDelete]);

  return (
    <div
      className={`bg-[#ffffff] dark:bg-[#1c1c1e] rounded-[2rem] p-[1.5em] shadow-2xl border border-black/5 dark:border-white/5 transition-colors overflow-hidden relative backdrop-blur-3xl flex flex-col gap-4 mx-auto ${["programmer", "converter", "bmi", "tip", "loan", "age"].includes(mode) ? "max-w-xl" : "max-w-md"}`}
    >
      {/* Mode Switcher */}
      <div className="flex bg-black/5 dark:bg-white/5 p-1 rounded-xl w-fit self-center z-10 flex-wrap justify-center gap-1 overflow-x-auto max-w-full custom-scrollbar">
        {[
          "simple",
          "pro",
          "programmer",
          "converter",
          "bmi",
          "tip",
          "loan",
          "age",
        ].map((m) => (
          <button
            key={m}
            onClick={() => {
              setMode(m);
              if (m !== "converter") {
                setConvCat("Length");
                setConvFrom("meters");
                setConvTo("feet");
                setConvValue(""); // Reset converter value on mode change
              }
            }}
            className={`px-[1em] py-[0.5em] rounded-lg text-[0.8em] font-bold transition-all capitalize ${mode === m ? "bg-[var(--color-primary-light)] text-white shadow-sm" : "text-[#a1a1aa] hover:text-[#52525b] dark:hover:text-[#e4e4e7]"}`}
          >
            {m}
          </button>
        ))}
        <button
          onClick={() => setShowInfo(true)}
          className="px-[0.6em] py-[0.5em] rounded-lg text-[0.8em] font-bold text-[#a1a1aa] hover:text-[#52525b] dark:hover:text-[#e4e4e7] transition-all bg-black/5 dark:bg-white/5 ml-1"
        >
          i
        </button>
      </div>

      {mode === "programmer" && (
        <div className="bg-black/5 dark:bg-white/5 rounded-2xl p-[1em] flex flex-col gap-[0.5em] shadow-inner border border-black/5 dark:border-white/5">
          {["hex", "dec", "oct", "bin"].map((b) => (
            <div
              key={b}
              className="flex font-mono text-[0.75em] items-center justify-between"
            >
              <span className="text-[#a1a1aa] font-bold w-[3em] uppercase">
                {b}
              </span>
              <span className="text-[#1c1c1e] dark:text-white font-medium break-all text-right whitespace-pre-wrap">
                {b === "bin"
                  ? bases[b].match(/.{1,4}/g)?.join(" ") || "0"
                  : bases[b]}
              </span>
            </div>
          ))}
        </div>
      )}

      {mode === "converter" && (
        <div className="bg-black/5 dark:bg-white/5 rounded-2xl p-[1em] flex flex-col gap-[0.5em] shadow-inner border border-black/5 dark:border-white/5">
          <select
            className="bg-white dark:bg-[#2c2c2e] text-[#1c1c1e] dark:text-[#f2f2f7] p-2 rounded-xl mb-2 font-bold focus:outline-none border border-black/10 dark:border-white/10 custom-scrollbar"
            value={convCat}
            onChange={(e) => {
              const cat = e.target.value;
              setConvCat(cat);
              setConvFrom(conversionData[cat].units[0]);
              setConvTo(conversionData[cat].units[1]);
            }}
          >
            {Object.keys(conversionData).map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          
          {/* FIX: Added input field for conversion value */}
          <input
            type="number"
            value={convValue}
            onChange={(e) => setConvValue(e.target.value)}
            className="w-full p-3 rounded-xl bg-white dark:bg-[#2c2c2e] text-[#1c1c1e] dark:text-[#f2f2f7] font-bold focus:outline-none border border-black/10 dark:border-white/10 mb-2"
            placeholder={`Enter value in ${convFrom}`}
          />
          
          <div className="flex gap-2 items-center">
            <select
              className="flex-1 bg-white dark:bg-[#2c2c2e] text-sm p-2 rounded-lg focus:outline-none"
              value={convFrom}
              onChange={(e) => setConvFrom(e.target.value)}
            >
              {conversionData[convCat].units.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
            <span className="font-bold text-[#a1a1aa]">→</span>
            <select
              className="flex-1 bg-white dark:bg-[#2c2c2e] text-sm p-2 rounded-lg focus:outline-none"
              value={convTo}
              onChange={(e) => setConvTo(e.target.value)}
            >
              {conversionData[convCat].units.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
          <div className="mt-2 text-right">
            <span className="text-[2em] font-medium text-[var(--color-primary-light)] break-all">
              {getConversionResult()}
            </span>
            <span className="text-[0.8em] text-[#a1a1aa] ml-2 block">
              {convTo}
            </span>
          </div>
        </div>
      )}

      {/* BMI Calculator */}
      {mode === "bmi" && (
        <div className="bg-black/5 dark:bg-white/5 rounded-2xl p-[1em] flex flex-col gap-[0.75em] shadow-inner border border-black/5 dark:border-white/5">
          <div className="flex gap-2">
            <button
              onClick={() => setBmiUnit("metric")}
              className={`flex-1 py-2 rounded-xl font-bold text-sm transition-all ${bmiUnit === "metric" ? "bg-[var(--color-primary-light)] text-white" : "bg-white dark:bg-[#2c2c2e] text-[#1c1c1e] dark:text-[#f2f2f7]"}`}
            >
              Metric (kg/cm)
            </button>
            <button
              onClick={() => setBmiUnit("imperial")}
              className={`flex-1 py-2 rounded-xl font-bold text-sm transition-all ${bmiUnit === "imperial" ? "bg-[var(--color-primary-light)] text-white" : "bg-white dark:bg-[#2c2c2e] text-[#1c1c1e] dark:text-[#f2f2f7]"}`}
            >
              Imperial (lb/in)
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[0.75em] text-[#a1a1aa] font-bold block mb-1">
                Weight {bmiUnit === "metric" ? "(kg)" : "(lb)"}
              </label>
              <input
                type="number"
                value={bmiWeight}
                onChange={(e) => setBmiWeight(e.target.value)}
                className="w-full p-3 rounded-xl bg-white dark:bg-[#2c2c2e] text-[#1c1c1e] dark:text-[#f2f2f7] font-bold focus:outline-none border border-black/10 dark:border-white/10"
                placeholder="0"
              />
            </div>
            <div>
              <label className="text-[0.75em] text-[#a1a1aa] font-bold block mb-1">
                Height {bmiUnit === "metric" ? "(cm)" : "(in)"}
              </label>
              <input
                type="number"
                value={bmiHeight}
                onChange={(e) => setBmiHeight(e.target.value)}
                className="w-full p-3 rounded-xl bg-white dark:bg-[#2c2c2e] text-[#1c1c1e] dark:text-[#f2f2f7] font-bold focus:outline-none border border-black/10 dark:border-white/10"
                placeholder="0"
              />
            </div>
          </div>
          {calculateBMI() && (
            <div className="mt-2 text-center p-3 bg-white/50 dark:bg-[#2c2c2e]/50 rounded-xl">
              <div className="text-[2em] font-bold text-[var(--color-primary-light)]">
                {calculateBMI()}
              </div>
              <div
                className={`text-[0.9em] font-bold ${getBMICategory(calculateBMI())?.color}`}
              >
                {getBMICategory(calculateBMI())?.label}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tip Calculator */}
      {mode === "tip" && (
        <div className="bg-black/5 dark:bg-white/5 rounded-2xl p-[1em] flex flex-col gap-[0.75em] shadow-inner border border-black/5 dark:border-white/5">
          <div>
            <label className="text-[0.75em] text-[#a1a1aa] font-bold block mb-1">
              Bill Amount ($)
            </label>
            <input
              type="number"
              value={tipBill}
              onChange={(e) => setTipBill(e.target.value)}
              className="w-full p-3 rounded-xl bg-white dark:bg-[#2c2c2e] text-[#1c1c1e] dark:text-[#f2f2f7] font-bold focus:outline-none border border-black/10 dark:border-white/10"
              placeholder="0.00"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[0.75em] text-[#a1a1aa] font-bold block mb-1">
                Tip %
              </label>
              <input
                type="number"
                value={tipPercent}
                onChange={(e) => setTipPercent(e.target.value)}
                className="w-full p-3 rounded-xl bg-white dark:bg-[#2c2c2e] text-[#1c1c1e] dark:text-[#f2f2f7] font-bold focus:outline-none border border-black/10 dark:border-white/10"
                placeholder="15"
              />
            </div>
            <div>
              <label className="text-[0.75em] text-[#a1a1aa] font-bold block mb-1">
                People
              </label>
              <input
                type="number"
                value={tipPeople}
                onChange={(e) => setTipPeople(e.target.value)}
                min="1"
                className="w-full p-3 rounded-xl bg-white dark:bg-[#2c2c2e] text-[#1c1c1e] dark:text-[#f2f2f7] font-bold focus:outline-none border border-black/10 dark:border-white/10"
                placeholder="1"
              />
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            {[10, 15, 18, 20, 25].map((p) => (
              <button
                key={p}
                onClick={() => setTipPercent(String(p))}
                className={`px-3 py-1.5 rounded-lg text-sm font-bold transition-all ${tipPercent === String(p) ? "bg-[var(--color-primary-light)] text-white" : "bg-white dark:bg-[#2c2c2e] text-[#1c1c1e] dark:text-[#f2f2f7] hover:bg-black/5 dark:hover:bg-white/5"}`}
              >
                {p}%
              </button>
            ))}
          </div>
          {calculateTip() && (
            <div className="mt-2 space-y-2 p-3 bg-white/50 dark:bg-[#2c2c2e]/50 rounded-xl text-right">
              <div className="flex justify-between text-[0.9em]">
                <span className="text-[#a1a1aa]">Tip:</span>
                <span className="font-bold">${calculateTip()?.tip}</span>
              </div>
              <div className="flex justify-between text-[0.9em]">
                <span className="text-[#a1a1aa]">Total:</span>
                <span className="font-bold text-[var(--color-primary-light)]">
                  ${calculateTip()?.total}
                </span>
              </div>
              {parseInt(tipPeople) > 1 && (
                <div className="flex justify-between text-[0.9em]">
                  <span className="text-[#a1a1aa]">Per Person:</span>
                  <span className="font-bold">
                    ${calculateTip()?.perPerson}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Loan Calculator */}
      {mode === "loan" && (
        <div className="bg-black/5 dark:bg-white/5 rounded-2xl p-[1em] flex flex-col gap-[0.75em] shadow-inner border border-black/5 dark:border-white/5">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="text-[0.75em] text-[#a1a1aa] font-bold block mb-1">
                Loan Amount ($)
              </label>
              <input
                type="number"
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
                className="w-full p-3 rounded-xl bg-white dark:bg-[#2c2c2e] text-[#1c1c1e] dark:text-[#f2f2f7] font-bold focus:outline-none border border-black/10 dark:border-white/10"
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="text-[0.75em] text-[#a1a1aa] font-bold block mb-1">
                Interest Rate (%)
              </label>
              <input
                type="number"
                value={loanRate}
                onChange={(e) => setLoanRate(e.target.value)}
                step="0.01"
                className="w-full p-3 rounded-xl bg-white dark:bg-[#2c2c2e] text-[#1c1c1e] dark:text-[#f2f2f7] font-bold focus:outline-none border border-black/10 dark:border-white/10"
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="text-[0.75em] text-[#a1a1aa] font-bold block mb-1">
                Term
              </label>
              {/* FIX: Added flex-wrap and adjusted spacing to prevent overflow */}
              <div className="flex gap-1 flex-wrap">
                <input
                  type="number"
                  value={loanTerm}
                  onChange={(e) => setLoanTerm(e.target.value)}
                  className="flex-1 min-w-[80px] p-3 rounded-xl bg-white dark:bg-[#2c2c2e] text-[#1c1c1e] dark:text-[#f2f2f7] font-bold focus:outline-none border border-black/10 dark:border-white/10"
                  placeholder="0"
                />
                <select
                  value={loanType}
                  onChange={(e) => setLoanType(e.target.value)}
                  className="p-3 rounded-xl bg-white dark:bg-[#2c2c2e] text-[#1c1c1e] dark:text-[#f2f2f7] font-bold focus:outline-none border border-black/10 dark:border-white/10 min-w-[70px]"
                >
                  <option value="years">Yrs</option>
                  <option value="months">Mos</option>
                </select>
              </div>
            </div>
          </div>
          {calculateLoan() && (
            <div className="mt-2 space-y-2 p-3 bg-white/50 dark:bg-[#2c2c2e]/50 rounded-xl text-right">
              <div className="flex justify-between text-[0.9em]">
                <span className="text-[#a1a1aa]">Monthly:</span>
                <span className="font-bold text-[var(--color-primary-light)]">
                  ${calculateLoan()?.monthly}
                </span>
              </div>
              <div className="flex justify-between text-[0.9em]">
                <span className="text-[#a1a1aa]">Total Interest:</span>
                <span className="font-bold">${calculateLoan()?.interest}</span>
              </div>
              <div className="flex justify-between text-[0.9em]">
                <span className="text-[#a1a1aa]">Total Payment:</span>
                <span className="font-bold">${calculateLoan()?.total}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Age Calculator */}
      {mode === "age" && (
        <div className="bg-black/5 dark:bg-white/5 rounded-2xl p-[1em] flex flex-col gap-[0.75em] shadow-inner border border-black/5 dark:border-white/5">
          <div>
            <label className="text-[0.75em] text-[#a1a1aa] font-bold block mb-1">
              Date of Birth
            </label>
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              max={new Date().toISOString().split("T")[0]}
              className="w-full p-3 rounded-xl bg-white dark:bg-[#2c2c2e] text-[#1c1c1e] dark:text-[#f2f2f7] font-bold focus:outline-none border border-black/10 dark:border-white/10"
            />
          </div>
          {calculateAge() && (
            <div className="mt-2 grid grid-cols-3 gap-2 p-3 bg-white/50 dark:bg-[#2c2c2e]/50 rounded-xl text-center">
              <div>
                <div className="text-[1.5em] font-bold text-[var(--color-primary-light)]">
                  {calculateAge()?.years}
                </div>
                <div className="text-[0.7em] text-[#a1a1aa] font-bold uppercase">
                  Years
                </div>
              </div>
              <div>
                <div className="text-[1.5em] font-bold text-[var(--color-primary-light)]">
                  {calculateAge()?.months}
                </div>
                <div className="text-[0.7em] text-[#a1a1aa] font-bold uppercase">
                  Months
                </div>
              </div>
              <div>
                <div className="text-[1.5em] font-bold text-[var(--color-primary-light)]">
                  {calculateAge()?.days}
                </div>
                <div className="text-[0.7em] text-[#a1a1aa] font-bold uppercase">
                  Days
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      <div
        className={`bg-[#f2f2f7] dark:bg-[#000000] rounded-[1.5rem] p-[1.2em] text-right border border-black/5 dark:border-white/10 flex flex-col justify-between items-end relative overflow-hidden shadow-inner ${mode === "programmer" ? "min-h-[110px]" : ["converter", "bmi", "tip", "loan", "age"].includes(mode) ? "min-h-[80px]" : "min-h-[160px]"}`}
      >
        <div className="absolute top-[1em] left-[1em] right-[1em] flex justify-between items-center w-[calc(100%-2em)]">
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="text-[#a1a1aa] hover:text-[var(--color-primary-light)] transition-colors p-[0.5em] -ml-[0.5em] rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
              <path d="M12 7v5l4 2" />
            </svg>
          </button>

          {(mode === "pro" || mode === "programmer") && (
            <div className="flex items-center gap-[0.75em]">
              {memory !== 0 && (
                <span className="text-[0.75em] font-bold text-[var(--color-primary-light)]">
                  M (Saved)
                </span>
              )}
              <button
                onClick={() => setIsRad(!isRad)}
                className="text-[0.6em] font-black tracking-widest px-[0.6em] py-[0.3em] rounded bg-black/10 dark:bg-white/10 text-[#52525b] dark:text-[#a1a1aa] hover:bg-black/20 dark:hover:bg-white/20 transition-colors"
              >
                {isRad ? "RAD" : "DEG"}
              </button>
            </div>
          )}
        </div>

        {!["converter", "bmi", "tip", "loan", "age"].includes(mode) && (
          <div className="text-zinc-400 dark:text-zinc-500 text-[1.1em] h-[1.5em] mt-[2.5em] opacity-80 font-mono tracking-wider w-full overflow-x-auto whitespace-nowrap custom-scrollbar text-right pb-1">
            {expression &&
            expression !== result &&
            expression !== "Error" &&
            expression !== "Infinity"
              ? `= ${evaluateExpression(expression)}`
              : ""}
          </div>
        )}

        <div
          ref={scrollRef}
          className={`font-light text-[#1c1c1e] dark:text-[#f2f2f7] w-full overflow-x-auto whitespace-nowrap custom-scrollbar text-right pb-[0.3em] transition-all 
           ${["converter", "bmi", "tip", "loan", "age"].includes(mode) ? "text-[1.2em]" : expression.length > 20 ? "text-[2.2em]" : expression.length > 15 ? "text-[3em]" : "text-[3.8em]"} 
           ${expression.length > 30 ? "tracking-tight" : "tracking-tighter"}`}
        >
          {["converter", "bmi", "tip", "loan", "age"].includes(mode)
            ? mode === "converter"
              ? `${convValue || "0"} ${convFrom} → ${convTo}`
              : mode === "bmi"
                ? "BMI Calculator"
                : mode === "tip"
                  ? "Tip Calculator"
                  : mode === "loan"
                    ? "Loan Calculator"
                    : "Age Calculator"
            : expression || "0"}
        </div>
      </div>

      {showInfo && (
        <div className="absolute inset-0 bg-white/95 dark:bg-[#1c1c1e]/95 backdrop-blur-xl z-50 p-6 flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className="flex justify-between items-center mb-6 border-b border-black/10 dark:border-white/10 pb-4">
            <h3 className="text-[1.5em] font-bold bg-gradient-to-r from-[var(--color-primary-light)] to-blue-500 bg-clip-text text-transparent">
              Abedallask Calculator Info
            </h3>
            <button
              onClick={() => setShowInfo(false)}
              className="p-[0.5em] rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors text-black dark:text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto space-y-[1.25em] pr-2 custom-scrollbar text-[0.9em] text-[#1c1c1e] dark:text-[#f2f2f7] font-medium leading-relaxed">
            <p>
              <strong className="text-[var(--color-primary-light)] text-[1.2em]">
                Simple Mode:
              </strong>{" "}
              Basic arithmetic layout specifically designed for quick, everyday
              math. No distractions.
            </p>
            <p>
              <strong className="text-[var(--color-primary-light)] text-[1.2em]">
                Pro Mode:
              </strong>{" "}
              Expanded scientific capabilities. Long equations with parentheses
              `( )`, variables `x var`, Pi, Euler's number, roots, and robust
              parsing.
            </p>
            <p>
              <strong className="text-[var(--color-primary-light)] text-[1.2em]">
                Programmer Mode:
              </strong>{" "}
              Real-time `HEX`, `DEC`, `OCT`, and `BIN` rendering of the integer
              part of the layout. Adds logic operators (`AND`, `OR`, `XOR`,
              bitwise shifts) and base-16 letters `A-F`.
            </p>
            <p>
              <strong className="text-[var(--color-primary-light)] text-[1.2em]">
                Converter Mode:
              </strong>{" "}
              Converts actively to Area, Length, Volume, Speed, Time, Weight,
              Data, or Temperature with automatic rates.
            </p>
            <p>
              <strong className="text-[var(--color-primary-light)] text-[1.2em]">
                BMI Calculator:
              </strong>{" "}
              Calculate Body Mass Index with metric (kg/cm) or imperial (lb/in)
              units. Get instant health category feedback.
            </p>
            <p>
              <strong className="text-[var(--color-primary-light)] text-[1.2em]">
                Tip Calculator:
              </strong>{" "}
              Split bills, calculate tips by percentage, and see per-person
              totals. Quick-select buttons for common tip rates.
            </p>
            <p>
              <strong className="text-[var(--color-primary-light)] text-[1.2em]">
                Loan Calculator:
              </strong>{" "}
              Estimate monthly payments, total interest, and total cost for
              loans. Support for months or years term input.
            </p>
            <p>
              <strong className="text-[var(--color-primary-light)] text-[1.2em]">
                Age Calculator:
              </strong>{" "}
              Precise age calculation showing years, months, and days from any
              birth date.
            </p>
            <p>
              <strong className="text-[var(--color-primary-light)] text-[1.2em]">
                Smart Saving:
              </strong>{" "}
              Your memory (M) and calculation history automatically locally
              persist into your browser! Safe and clean.
            </p>
            <p>
              <strong className="text-[var(--color-primary-light)] text-[1.2em]">
                Keyboard Navigation:
              </strong>{" "}
              Fully keyboard mapped. Use numbers, logic operators `+ - / *`,
              `Enter` to solve, `Backspace` and `Esc` natively.
            </p>
          </div>
        </div>
      )}

      {showHistory && (
        <div className="absolute inset-0 bg-white/95 dark:bg-[#1c1c1e]/95 backdrop-blur-xl z-20 p-[1.5em] flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className="flex justify-between items-center mb-[1.5em] border-b border-black/10 dark:border-white/10 pb-[1em]">
            <h3 className="text-[1.25em] font-bold bg-gradient-to-r from-[var(--color-primary-light)] to-blue-500 bg-clip-text text-transparent">
              History (Saved)
            </h3>
            <button
              onClick={() => setShowHistory(false)}
              className="p-[0.5em] rounded-full hover:bg-black/10 dark:hover:bg-white/10 text-black dark:text-white transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto space-y-[1.5em] pr-[0.5em] custom-scrollbar">
            {history.length === 0 ? (
              <div className="text-center text-[#a1a1aa] mt-[2.5em] font-medium text-[0.9em]">
                No history yet
              </div>
            ) : (
              history.map((item, i) => (
                <div
                  key={i}
                  className="text-right pb-[1em] border-b border-black/5 dark:border-white/10 last:border-0"
                >
                  <div className="text-[#a1a1aa] text-[0.8em] mb-[0.25em] overflow-x-auto whitespace-nowrap custom-scrollbar pb-[0.25em]">
                    {item.expression} =
                  </div>
                  <div
                    onClick={() => {
                      setExpression(String(item.result));
                      setShowHistory(false);
                    }}
                    className="text-[1.5em] font-bold cursor-pointer hover:text-[var(--color-primary-light)] transition-colors text-[#1c1c1e] dark:text-[#f2f2f7]"
                  >
                    {item.result}
                  </div>
                </div>
              ))
            )}
          </div>
          <button
            onClick={() => setHistory([])}
            className="mt-[1.5em] py-[1em] bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 rounded-2xl font-bold w-full transition-colors text-[0.9em]"
          >
            Clear History
          </button>
        </div>
      )}

      {(mode === "pro" || mode === "programmer") && (
        <div
          className={`grid gap-[0.5em] mb-[0.25em] ${mode === "programmer" ? "grid-cols-6" : "grid-cols-5"}`}
        >
          <button
            onClick={() => handleMemory("MC")}
            className="text-[0.75em] font-bold py-[0.5em] rounded-lg bg-black/5 dark:bg-white/5 text-[#52525b] dark:text-[#a1a1aa] hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
          >
            MC
          </button>
          <button
            onClick={() => handleMemory("MR")}
            className="text-[0.75em] font-bold py-[0.5em] rounded-lg bg-black/5 dark:bg-white/5 text-[#52525b] dark:text-[#a1a1aa] hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
          >
            MR
          </button>
          <button
            onClick={() => handleMemory("M+")}
            className="text-[0.75em] font-bold py-[0.5em] rounded-lg bg-black/5 dark:bg-white/5 text-[#52525b] dark:text-[#a1a1aa] hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
          >
            M+
          </button>
          <button
            onClick={() => handleMemory("M-")}
            className="text-[0.75em] font-bold py-[0.5em] rounded-lg bg-black/5 dark:bg-white/5 text-[#52525b] dark:text-[#a1a1aa] hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
          >
            M-
          </button>
          <button
            onClick={() => handleInput("x")}
            className="text-[0.75em] font-bold py-[0.5em] rounded-lg bg-black/5 dark:bg-white/5 text-[var(--color-primary-light)] hover:bg-black/10 dark:hover:bg-white/10 transition-colors font-mono tracking-widest"
          >
            X var
          </button>
          {mode === "programmer" && (
            <button
              onClick={() => handleInput("y")}
              className="text-[0.75em] font-bold py-[0.5em] rounded-lg bg-black/5 dark:bg-white/5 text-[var(--color-primary-light)] hover:bg-black/10 dark:hover:bg-white/10 transition-colors font-mono tracking-widest"
            >
              Y var
            </button>
          )}
        </div>
      )}

      {/* Only show keypad for calculator modes */}
      {["simple", "pro", "programmer"].includes(mode) && (
        <div
          className={`grid gap-[0.75em] ${mode === "simple" ? "grid-cols-4" : mode === "programmer" ? "grid-cols-7" : "grid-cols-5"}`}
        >
          {(mode === "pro" || mode === "programmer") && (
            <div
              className={`flex flex-col gap-[0.75em] ${mode === "programmer" ? "col-span-2 grid grid-cols-2" : "col-span-1"}`}
            >
              {mode === "programmer" && (
                <>
                  <button
                    onClick={() => handleInput("<<")}
                    className="btn-sci uppercase font-mono text-[0.75em]"
                  >
                    shl
                  </button>
                  <button
                    onClick={() => handleInput(">>")}
                    className="btn-sci uppercase font-mono text-[0.75em]"
                  >
                    shr
                  </button>
                  <button
                    onClick={() => handleInput("&")}
                    className="btn-sci uppercase font-mono text-[0.75em]"
                  >
                    and
                  </button>
                  <button
                    onClick={() => handleInput("|")}
                    className="btn-sci uppercase font-mono text-[0.75em]"
                  >
                    or
                  </button>
                  <button
                    onClick={() => handleInput("^")}
                    className="btn-sci uppercase font-mono text-[0.75em]"
                  >
                    xor
                  </button>
                  <button
                    onClick={() => handleInput("~")}
                    className="btn-sci uppercase font-mono text-[0.75em]"
                  >
                    not
                  </button>
                </>
              )}

              <button
                onClick={() => handleInput("sin(")}
                className="btn-sci text-[0.8em]"
              >
                sin
              </button>
              <button
                onClick={() => handleInput("cos(")}
                className="btn-sci text-[0.8em]"
              >
                cos
              </button>
              <button
                onClick={() => handleInput("tan(")}
                className="btn-sci text-[0.8em]"
              >
                tan
              </button>
              <button
                onClick={() => handleInput("log(")}
                className="btn-sci text-[0.8em]"
              >
                log
              </button>
              <button
                onClick={() => handleInput("ln(")}
                className="btn-sci text-[0.8em]"
              >
                ln
              </button>
              <button
                onClick={() => handleInput("sqrt(")}
                className="btn-sci text-[0.8em]"
              >
                √
              </button>
            </div>
          )}

          <div
            className={`grid gap-[0.75em] col-span-4 grid-cols-4 ${mode === "programmer" && "col-span-5 grid-cols-5"}`}
          >
            {mode === "pro" || mode === "programmer" ? (
              <>
                {mode === "programmer" && (
                  <button
                    onClick={() => handleInput("mod")}
                    className="btn-sci font-mono text-[0.75em] uppercase"
                  >
                    mod
                  </button>
                )}
                <button
                  onClick={() => handleInput("(")}
                  className={`btn-sci text-[1.25em] font-bold ${activeKey === "(" ? "scale-90 opacity-80" : ""}`}
                >
                  ({" "}
                </button>
                <button
                  onClick={() => handleInput(")")}
                  className={`btn-sci text-[1.25em] font-bold ${activeKey === ")" ? "scale-90 opacity-80" : ""}`}
                >
                  ){" "}
                </button>
                <button
                  onClick={() => handleInput("^")}
                  className={`btn-sci text-[1em] ${activeKey === "^" ? "scale-90 opacity-80" : ""}`}
                >
                  xʸ
                </button>
                <button
                  onClick={() => handleInput("!")}
                  className={`btn-sci text-[1em] ${activeKey === "!" ? "scale-90 opacity-80" : ""}`}
                >
                  x!
                </button>
              </>
            ) : null}

            {mode === "programmer" && (
              <button
                onClick={() => handleInput("A")}
                className="btn-sci text-[1em] font-mono font-bold text-[#1c1c1e] dark:text-[#f2f2f7]"
              >
                A
              </button>
            )}
            <button
              onClick={clearAll}
              className={`btn-op text-[0.9em] text-[#ea580c] dark:text-[#fb923c] bg-orange-500/10 hover:bg-orange-500/20 font-bold ${activeKey === "AC" ? "scale-90 opacity-80" : ""}`}
            >
              AC
            </button>
            <button
              onClick={handleDelete}
              className={`btn-op text-[1em] font-bold ${activeKey === "DEL" ? "scale-90 opacity-80" : ""}`}
            >
              ⌫
            </button>
            <button
              onClick={() => handleInput("%")}
              className={`btn-op text-[1em] font-bold ${activeKey === "%" ? "scale-90 opacity-80" : ""}`}
            >
              %
            </button>
            <button
              onClick={() => handleInput("÷")}
              className={`btn-op text-[1.25em] text-[var(--color-primary-light)] font-light bg-[var(--color-primary-light)]/10 hover:bg-[var(--color-primary-light)]/20 ${activeKey === "÷" ? "scale-90 opacity-80" : ""}`}
            >
              ÷
            </button>

            {mode === "programmer" && (
              <button
                onClick={() => handleInput("B")}
                className="btn-sci text-[1em] font-mono font-bold text-[#1c1c1e] dark:text-[#f2f2f7]"
              >
                B
              </button>
            )}
            {[7, 8, 9].map((num) => (
              <button
                key={num}
                onClick={() => handleInput(String(num))}
                className={`btn-num text-[1.5em] ${activeKey === String(num) ? "scale-90 opacity-80" : ""}`}
              >
                {num}
              </button>
            ))}
            <button
              onClick={() => handleInput("×")}
              className={`btn-op text-[1.25em] text-[var(--color-primary-light)] font-light bg-[var(--color-primary-light)]/10 hover:bg-[var(--color-primary-light)]/20 ${activeKey === "×" ? "scale-90 opacity-80" : ""}`}
            >
              ×
            </button>

            {mode === "programmer" && (
              <button
                onClick={() => handleInput("C")}
                className="btn-sci text-[1em] font-mono font-bold text-[#1c1c1e] dark:text-[#f2f2f7]"
              >
                C
              </button>
            )}
            {[4, 5, 6].map((num) => (
              <button
                key={num}
                onClick={() => handleInput(String(num))}
                className={`btn-num text-[1.5em] ${activeKey === String(num) ? "scale-90 opacity-80" : ""}`}
              >
                {num}
              </button>
            ))}
            <button
              onClick={() => handleInput("-")}
              className={`btn-op text-[1.8em] text-[var(--color-primary-light)] font-light bg-[var(--color-primary-light)]/10 hover:bg-[var(--color-primary-light)]/20 ${activeKey === "-" ? "scale-90 opacity-80" : ""}`}
            >
              -
            </button>

            {mode === "programmer" && (
              <button
                onClick={() => handleInput("D")}
                className="btn-sci text-[1em] font-mono font-bold text-[#1c1c1e] dark:text-[#f2f2f7]"
              >
                D
              </button>
            )}
            {[1, 2, 3].map((num) => (
              <button
                key={num}
                onClick={() => handleInput(String(num))}
                className={`btn-num text-[1.5em] ${activeKey === String(num) ? "scale-90 opacity-80" : ""}`}
              >
                {num}
              </button>
            ))}
            <button
              onClick={() => handleInput("+")}
              className={`btn-op text-[1.25em] text-[var(--color-primary-light)] font-light bg-[var(--color-primary-light)]/10 hover:bg-[var(--color-primary-light)]/20 ${activeKey === "+" ? "scale-90 opacity-80" : ""}`}
            >
              +
            </button>

            {mode === "programmer" && (
              <button
                onClick={() => handleInput("E")}
                className="btn-sci text-[1em] font-mono font-bold text-[#1c1c1e] dark:text-[#f2f2f7]"
              >
                E
              </button>
            )}
            {mode === "pro" || mode === "programmer" ? (
              <button
                onClick={() => handleInput("π")}
                className={`btn-num text-[1.25em] font-serif italic ${activeKey === "π" ? "scale-90 opacity-80" : ""}`}
              >
                π
              </button>
            ) : (
              <button
                onClick={() => handleInput("00")}
                className={`btn-num text-[1.2em] ${activeKey === "00" ? "scale-90 opacity-80" : ""}`}
              >
                00
              </button>
            )}
            <button
              onClick={() => handleInput("0")}
              className={`btn-num text-[1.5em] ${activeKey === "0" ? "scale-90 opacity-80" : ""}`}
            >
              0
            </button>

            {mode === "programmer" ? (
              <button
                onClick={() => handleInput("F")}
                className="btn-sci text-[1em] font-mono font-bold text-[#1c1c1e] dark:text-[#f2f2f7]"
              >
                F
              </button>
            ) : (
              <button
                onClick={() => handleInput(".")}
                className={`btn-num text-[1.5em] font-bold ${activeKey === "." ? "scale-90 opacity-80" : ""}`}
              >
                .
              </button>
            )}

            <button
              onClick={calculate}
              className={`col-span-1 border-none rounded-2xl font-medium text-[2em] shadow-[0_8px_16px_-4px_var(--color-primary-light)] hover:shadow-[0_12px_20px_-4px_var(--color-primary-light)] transition-all flex items-center justify-center text-white ${activeKey === "=" ? "scale-90 shadow-none" : ""}`}
              style={{
                backgroundColor: "var(--color-primary-light)",
                padding: 0,
              }}
            >
              =
            </button>
          </div>
        </div>
      )}
      
      {/* Add CSS for custom button styles */}
      <style>{`
        .btn-num {
          @apply bg-white dark:bg-[#2c2c2e] text-[#1c1c1e] dark:text-[#f2f2f7] font-bold rounded-2xl shadow-sm hover:bg-black/5 dark:hover:bg-white/5 transition-all flex items-center justify-center;
        }
        .btn-op {
          @apply bg-[var(--color-primary-light)]/10 hover:bg-[var(--color-primary-light)]/20 text-[var(--color-primary-light)] font-bold rounded-2xl shadow-sm transition-all flex items-center justify-center;
        }
        .btn-sci {
          @apply bg-black/5 dark:bg-white/5 text-[#52525b] dark:text-[#a1a1aa] hover:bg-black/10 dark:hover:bg-white/10 rounded-xl font-bold transition-all flex items-center justify-center;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
          height: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(161, 161, 170, 0.5);
          border-radius: 2px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(161, 161, 170, 0.8);
        }
      `}</style>
    </div>
  );
}