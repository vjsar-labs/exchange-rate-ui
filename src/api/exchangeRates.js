import axios from "axios";

const API_BASE = "https://localhost:6001/fxrates";

export const getDailyRates = async ({
  page = 1,
  pageSize = 20,
  baseCurrency,
  quoteCurrency,
}) => {
  const params = {
    page,
    pageSize,
    baseCurrency,
    quoteCurrency,
  };

  const response = await axios.get(`${API_BASE}/daily`, { params });
  return response.data;
};
