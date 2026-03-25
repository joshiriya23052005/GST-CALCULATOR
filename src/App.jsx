import { useState, useCallback } from "react";
import "./App.css";
const GST_RATES = [3, 5, 12, 18, 28];
const formatINR = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
  }).format(amount);

export default function GSTCalculator() {
  const [amount, setAmount] = useState("");
  const [gstRate, setGstRate] = useState(18);
  const [mode, setMode] = useState("exclusive"); // exclusive = add GST, inclusive = extract GST

  const numAmount = parseFloat(amount) || 0;

  const calc = useCallback(() => {
    const rate = gstRate / 100;
    if (mode === "exclusive") {
      const gstAmount = numAmount * rate;
      const total = numAmount + gstAmount;
      const cgst = gstAmount / 2;
      const sgst = gstAmount / 2;
      return { baseAmount: numAmount, gstAmount, total, cgst, sgst };
    } else {
      const baseAmount = numAmount / (1 + rate);
      const gstAmount = numAmount - baseAmount;
      const cgst = gstAmount / 2;
      const sgst = gstAmount / 2;
      return { baseAmount, gstAmount, total: numAmount, cgst, sgst };
    }
  }, [numAmount, gstRate, mode]);

  const result = calc();

  return (
    <div className="gst-wrapper">
      <div className="card">
        <div className="header">
          <p className="eyebrow">India</p>
          <h1 className="title">GST Calculator</h1>
          <div className="divider" />
        </div>

        <div className="input-group">
          <p className="section-label">Amount</p>
          <div className="input-wrap">
            <span className="prefix">₹</span>
            <input
              className="amount-input"
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="0"
            />
          </div>
        </div>

        <div className="mode-group">
          <p className="section-label">Mode</p>
          <div className="toggle-row">
            <button
              className={`toggle-btn ${mode === "exclusive" ? "active" : ""}`}
              onClick={() => setMode("exclusive")}
            >
              Add GST
            </button>
            <button
              className={`toggle-btn ${mode === "inclusive" ? "active" : ""}`}
              onClick={() => setMode("inclusive")}
            >
              Extract GST
            </button>
          </div>
        </div>

        <div className="rate-group">
          <p className="section-label">GST Rate</p>
          <div className="rates-row">
            {GST_RATES.map((r) => (
              <button
                key={r}
                className={`rate-btn ${gstRate === r ? "active" : ""}`}
                onClick={() => setGstRate(r)}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="results">
          {numAmount > 0 ? (
            <>
              <div className="result-row">
                <span className="result-label">
                  {mode === "exclusive" ? "Original Amount" : "Base Amount"}
                </span>
                <span className="result-value">{formatINR(result.baseAmount)}</span>
              </div>
              <div className="result-row">
                <span className="result-label">
                  CGST <span className="gst-tag">{gstRate / 2}%</span>
                </span>
                <span className="result-value">{formatINR(result.cgst)}</span>
              </div>
              <div className="result-row">
                <span className="result-label">
                  SGST <span className="gst-tag">{gstRate / 2}%</span>
                </span>
                <span className="result-value">{formatINR(result.sgst)}</span>
              </div>
              <div className="result-row">
                <span className="result-label">
                  Total GST <span className="gst-tag">{gstRate}%</span>
                </span>
                <span className="result-value">{formatINR(result.gstAmount)}</span>
              </div>
              <div className="result-row total">
                <span className="result-label">
                  {mode === "exclusive" ? "Total (Incl. GST)" : "Total Amount"}
                </span>
                <span className="result-value">{formatINR(result.total)}</span>
              </div>
            </>
          ) : (
            <p className="empty-state">Enter an amount above</p>
          )}
        </div>
      </div>
    </div>
  );
}