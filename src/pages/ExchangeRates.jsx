import ExchangeRateTable from "../components/ExchangeRateTable";
import { exchangeRatesMock } from "../data/exchangeRates.mock";
import "./ExchangeRates.css";

const ExchangeRates = () => {
  return (
    <div className="exchange-page">
      <div className="exchange-card">
        <div className="page-title">Exchange Rate Information</div>
        <ExchangeRateTable data={exchangeRatesMock} />
      </div>
    </div>
  );
};

export default ExchangeRates;
