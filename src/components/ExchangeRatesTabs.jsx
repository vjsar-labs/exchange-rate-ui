import { Tabs, Card, Row, Col, Statistic, Select, Input, Tooltip, Button } from "antd";
import { ArrowUpOutlined, ArrowDownOutlined, BarChartOutlined } from "@ant-design/icons";
import { useMemo, useState, useEffect } from "react";
import dayjs from "dayjs";
import ExchangeRateTable from "./ExchangeRateTable";
import axios from "axios";
import {
  DollarOutlined,
  CalendarOutlined,
  ReloadOutlined,
  SearchOutlined,
} from "@ant-design/icons";


const { Option } = Select;

const ExchangeRatesTabs = () => {
  const [activeTab, setActiveTab] = useState("daily");
  const [data, setData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [loading, setLoading] = useState(false);

  const [monthFilter, setMonthFilter] = useState(12);
  const [yearFilter, setYearFilter] = useState(2025);
  const [baseCurrencyFilter, setBaseCurrencyFilter] = useState("");
  const [quoteCurrencyFilter, setQuoteCurrencyFilter] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [availableCurrencies, setAvailableCurrencies] = useState({ base: [], quote: [] });

  // Fetch daily data
  useEffect(() => { fetchAllDailyRates(); }, []);

  const fetchAllDailyRates = async () => {
    try {
      setLoading(true);
      let page = 1;
      const pageSize = 500;
      let allItems = [];
      let hasNextPage = true;

      while (hasNextPage) {
        const res = await axios.get(`https://localhost:6001/fxrates/daily?page=${page}&pageSize=${pageSize}`);
        allItems = allItems.concat(res.data.items || []);
        hasNextPage = res.data.hasNextPage;
        page++;
      }

      const normalized = allItems.map((item, index) => ({
        id: index + 1,
        baseCurrency: item.baseCurrency,
        targetCurrency: item.quoteCurrency,
        rate: item.exchangeRate,
        date: item.rateDate,
        provider: item.provider || "Default",
      }));

      setData(normalized);
    } catch (error) {
      console.error("FX API Error:", error);
    } finally { setLoading(false); }
  };

  // Fetch monthly data
  useEffect(() => {
    if (activeTab === "monthly") fetchMonthlyData();
  }, [activeTab, monthFilter, yearFilter, baseCurrencyFilter, quoteCurrencyFilter, searchTerm]);

  const fetchMonthlyData = async () => {
    try {
      setLoading(true);
      let page = 1;
      const pageSize = 100;
      let allItems = [];
      let hasNextPage = true;

      while (hasNextPage) {
        const res = await axios.get("https://localhost:6001/fxrates/monthly-average", {
          params: {
            Year: yearFilter,
            Month: monthFilter,
            BaseCurrency: baseCurrencyFilter || undefined,
            QuoteCurrency: quoteCurrencyFilter || undefined,
            q: searchTerm || undefined,
            Page: page,
            PageSize: pageSize,
          },
        });

        allItems = allItems.concat(res.data.items || []);
        hasNextPage = res.data.hasNextPage;
        page++;
      }

      const normalized = allItems.map((item, index) => ({
        id: index + 1,
        baseCurrency: item.baseCurrency,
        targetCurrency: item.quoteCurrency,
        rate: item.monthlyAverageRate,
        date: item.rateDate,
      }));

      setMonthlyData(normalized);

      const baseCurr = [...new Set(normalized.map(i => i.baseCurrency))];
      const quoteCurr = [...new Set(normalized.map(i => i.targetCurrency))];
      setAvailableCurrencies({ base: baseCurr, quote: quoteCurr });

    } catch (error) {
      console.error("Monthly API Error:", error);
    } finally { setLoading(false); }
  };

  // Aggregation for yearly tab
  const aggregatedData = useMemo(() => {
    if (activeTab === "daily") return data;
    if (activeTab === "monthly") return monthlyData;

    const grouped = {};
    data.forEach((item) => {
      const key = `${item.baseCurrency}_${item.targetCurrency}_${item.provider}_${dayjs(item.date).format("YYYY")}`;
      if (!grouped[key]) grouped[key] = { ...item, rateSum: 0, count: 0 };
      grouped[key].rateSum += item.rate;
      grouped[key].count += 1;
    });

    return Object.values(grouped).map((g, i) => ({
      id: i + 1,
      baseCurrency: g.baseCurrency,
      targetCurrency: g.targetCurrency,
      provider: g.provider,
      date: g.date,
      rate: Number((g.rateSum / g.count).toFixed(6)),
    }));
  }, [data, monthlyData, activeTab]);

  // KPI stats
  const stats = useMemo(() => {
    if (!aggregatedData.length) return { min: 0, avg: 0, max: 0 };
    const rates = aggregatedData.map((d) => d.rate);
    return {
      min: Math.min(...rates),
      max: Math.max(...rates),
      avg: Number((rates.reduce((a, b) => a + b, 0) / rates.length).toFixed(6)),
    };
  }, [aggregatedData]);

  return (
    <div style={{ }}>
  
      {/* Vertical Tabs */}
      <Card style={{ marginTop: 16 }} bordered={false}>
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          tabPosition="left"   // ← vertical tabs
          size="middle"
          items={[
            {
              key: "daily",
              label: "📅 Daily",
              children: <ExchangeRateTable data={aggregatedData} viewType="daily" loading={loading} />,
            },
            {
              key: "monthly",
              label: "📊 Monthly",
              children: (
                <>
                  {/* Filters */}
                 <Row
  gutter={[10, 10]}
  align="middle"
  style={{
    marginBottom: 16,
    padding: "10px 12px",
    background: "#ffffff",
    borderRadius: 10,
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  }}
>
  <Col>
    <Select
      allowClear
      placeholder={
        <span>
          <DollarOutlined /> Base
        </span>
      }
      value={baseCurrencyFilter || undefined}
      onChange={setBaseCurrencyFilter}
      style={{ width: 130 }}
    >
      {(availableCurrencies.base || []).map((c) => (
        <Option key={c} value={c}>{c}</Option>
      ))}
    </Select>
  </Col>

  <Col>
    <Select
      allowClear
      placeholder={
        <span>
          <DollarOutlined /> Quote
        </span>
      }
      value={quoteCurrencyFilter || undefined}
      onChange={setQuoteCurrencyFilter}
      style={{ width: 130 }}
    >
      {(availableCurrencies.quote || []).map((c) => (
        <Option key={c} value={c}>{c}</Option>
      ))}
    </Select>
  </Col>

  <Col>
    <Select
      placeholder={
        <span>
          <CalendarOutlined /> Year
        </span>
      }
      value={yearFilter}
      onChange={setYearFilter}
      style={{ width: 95 }}
    >
      {Array.from({ length: 5 }, (_, i) => 2021 + i).map((y) => (
        <Option key={y} value={y}>{y}</Option>
      ))}
    </Select>
  </Col>

  <Col>
    <Select
      placeholder="Month"
      value={monthFilter}
      onChange={setMonthFilter}
      style={{ width: 90 }}
    >
      {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
        <Option key={m} value={m}>{m}</Option>
      ))}
    </Select>
  </Col>

  {/* Spacer */}
  <Col flex="auto" />

  <Col>
    <Input
      allowClear
      prefix={<SearchOutlined />}
      placeholder="Search Currency"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      style={{ width: 220 }}
    />
  </Col>

  <Col>
    <Tooltip title="Reset filters">
      <Button
        icon={<ReloadOutlined />}
        onClick={() => {
          setBaseCurrencyFilter(null);
          setQuoteCurrencyFilter(null);
          setYearFilter(null);
          setMonthFilter(null);
          setSearchTerm("");
        }}
      />
    </Tooltip>
  </Col>
</Row>

                  <ExchangeRateTable data={aggregatedData} viewType="monthly" loading={loading} />
                </>
              ),
            },
            {
              key: "yearly",
              label: "📈 Yearly",
              children: <ExchangeRateTable data={aggregatedData} viewType="yearly" loading={loading} />,
            },
          ]}
        />
      </Card>
    </div>
  );
};

export default ExchangeRatesTabs;
