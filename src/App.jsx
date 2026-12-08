import { useState } from "react";
import "./App.css";

function App() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [tenure, setTenure] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const calculate = () => {
    const P = parseFloat(amount);
    const annualRate = parseFloat(rate);
    const years = parseFloat(tenure);

    if (!amount || !rate || !tenure) {
      setError("Please fill all fields.");
      setResult(null);
      return;
    }
    if (P <= 0) {
      setError("Loan amount must be greater than 0.");
      setResult(null);
      return;
    }
    if (annualRate <= 0 || annualRate > 50) {
      setError("Interest rate must be between 0 and 50.");
      setResult(null);
      return;
    }
    if (years <= 0 || years > 30) {
      setError("Tenure must be between 1 and 30 years.");
      setResult(null);
      return;
    }

    setError("");
    const r = annualRate / 12 / 100;
    const n = years * 12;
    const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayable = emi * n;
    const totalInterest = totalPayable - P;

    setResult({
      emi: emi.toFixed(2),
      totalInterest: totalInterest.toFixed(2),
      totalPayable: totalPayable.toFixed(2),
    });
  };

  return (
    <div style={{ maxWidth: 450, margin: "40px auto", padding: 20, border: "1px solid #ddd", borderRadius: 10, fontFamily: "Arial",backgroundColor:"lightpink" }}>
      <h2>Loan EMI Calculator</h2>

      <label>Loan Amount (₹)</label>
      <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="e.g. 500000" style={{ width: "100%", padding: 10, margin: "6px 0 14px",boxSizing:"border-box" }} />

      <label>Interest Rate (%) per year</label>
      <input type="number" value={rate} onChange={(e) => setRate(e.target.value)} placeholder="e.g. 9.5" style={{ width: "100%", padding: 10, margin: "6px 0 14px",boxSizing:"border-box" }} />

      <label>Tenure (Years)</label>
      <input type="number" value={tenure} onChange={(e) => setTenure(e.target.value)} placeholder="e.g. 5" style={{ width: "100%", padding: 10, margin: "6px 0 14px",boxSizing:"border-box" }} />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button onClick={calculate} style={{ width: "100%", padding: 12, background: "#0a66c2", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" }}>
        Calculate EMI
      </button>

      {result && (
        <div style={{ marginTop: 20, background: "#f0f7ff", padding: 16, borderRadius: 8 }}>
          <p><strong>Monthly EMI:</strong> ₹{Number(result.emi).toLocaleString("en-IN")}</p>
          <p><strong>Total Interest:</strong> ₹{Number(result.totalInterest).toLocaleString("en-IN")}</p>
          <p><strong>Total Payable:</strong> ₹{Number(result.totalPayable).toLocaleString("en-IN")}</p>
        </div>
      )}
    </div>
  );
}

export default App;