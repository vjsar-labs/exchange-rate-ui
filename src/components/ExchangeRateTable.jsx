import { Table, Button, Space, Slider, Card, Tooltip } from "antd";
import { DownloadOutlined, ReloadOutlined, ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";
import { useMemo, useState } from "react";
import dayjs from "dayjs";
import { exportToExcel } from "../utils/exportToExcel";
import ReactCountryFlag from "react-country-flag";
import { currencyCountryMap } from "../utils/currencyCountryMap";
import "./ExchangeRateTable.css";

const ExchangeRateTable = ({ data = [], viewType, loading }) => {
  const [range, setRange] = useState(null);

  // Calculate min and max for slider
  const [minRate, maxRate] = useMemo(() => {
    if (!data.length) return [0, 0];
    const rates = data.map((d) => d.rate);
    return [Math.min(...rates), Math.max(...rates)];
  }, [data]);

  // Filter by slider range
  const filteredData = useMemo(() => {
    if (!range) return data;
    return data.filter((d) => d.rate >= range[0] && d.rate <= range[1]);
  }, [data, range]);

  // Columns
  const columns = [
    {
      title: "Base Currency",
      dataIndex: "baseCurrency",
      render: (code) => (
        <Space>
          <ReactCountryFlag svg countryCode={currencyCountryMap[code]} />
          <strong>{code}</strong>
        </Space>
      ),
    },
    {
      title: "Quote Currency",
      dataIndex: "targetCurrency",
      render: (code) => (
        <Space>
          <ReactCountryFlag svg countryCode={currencyCountryMap[code]} />
          <strong>{code}</strong>
        </Space>
      ),
    },
    {
      title: "Rate",
      dataIndex: "rate",
      sorter: (a, b) => a.rate - b.rate,
      render: (rate, r) => {
        const isUp = r.rate > (r.previousRate || r.rate);
        return (
          <Space>
            <strong>{rate}</strong>
            {isUp ? (
              <ArrowUpOutlined style={{ color: "#52c41a" }} />
            ) : (
              <ArrowDownOutlined style={{ color: "#ff4d4f" }} />
            )}
          </Space>
        );
      },
      filterDropdown: ({ confirm }) => (
        <div style={{ padding: 12, width: 220 }}>
          <Slider
            range
            min={minRate}
            max={maxRate}
            value={range || [minRate, maxRate]}
            onChange={setRange}
          />
          <Space style={{ marginTop: 8 }}>
            <Button type="primary" size="small" onClick={confirm}>
              Apply
            </Button>
            <Button size="small" onClick={() => setRange(null)}>
              Reset
            </Button>
          </Space>
        </div>
      ),
    },
    {
      title: "Date",
      dataIndex: "date",
      render: (d) =>
        viewType === "monthly"
          ? dayjs(d).format("MMM YYYY")
          : viewType === "yearly"
          ? dayjs(d).format("YYYY")
          : dayjs(d).format("DD MMM YYYY"),
    },
  ];

  return (
    <Card
      bordered={false}
      title="Exchange Rates"
      extra={
        <Space>
          {/* <Tooltip title="Reset filters">
            <Button type="text" icon={<ReloadOutlined />} onClick={() => setRange(null)} />
          </Tooltip> */}

          <Button
            type="primary"
            icon={<DownloadOutlined />}
            onClick={() => exportToExcel(filteredData, `Exchange_Rates_${viewType}`)}
          >
            Export
          </Button>
        </Space>
      }
    >
      <Table
        loading={loading}
        columns={columns}
        dataSource={filteredData}
        rowKey="id"
        sticky
        pagination={{ pageSize: 10 }}
        locale={{ emptyText: "No exchange rates available" }}
      />
    </Card>
  );
};

export default ExchangeRateTable;
