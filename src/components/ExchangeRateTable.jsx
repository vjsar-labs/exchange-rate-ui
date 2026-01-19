import { Table, Button, Space, DatePicker, Slider } from "antd";
import { DownloadOutlined, ReloadOutlined } from "@ant-design/icons";
import { useMemo, useState } from "react";
import dayjs from "dayjs";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
import { exportToExcel } from "../utils/exportToExcel";
import "./ExchangeRateTable.css";

dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);

const { RangePicker } = DatePicker;

const ExchangeRateTable = ({ data }) => {
  // 🔹 Filter states (single source of truth)
  const [columnBaseCurrency, setColumnBaseCurrency] = useState(null);
  const [columnTargetCurrency, setColumnTargetCurrency] = useState(null);
  const [columnProvider, setColumnProvider] = useState(null);
  const [columnDateRange, setColumnDateRange] = useState(null);
  const [columnRateRange, setColumnRateRange] = useState(null);

  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
  });

  const [tableKey, setTableKey] = useState(0);

  // 🔹 Min / Max rate
  const rateMinMax = useMemo(() => {
    if (!data.length) return [0, 0];
    const rates = data.map((d) => d.rate);
    return [Math.min(...rates), Math.max(...rates)];
  }, [data]);

  // 🔹 Final filtered data (used by Table + Export)
  const filteredData = useMemo(() => {
    return data
      .filter((r) => !columnBaseCurrency || r.baseCurrency === columnBaseCurrency)
      .filter((r) => !columnTargetCurrency || r.targetCurrency === columnTargetCurrency)
      .filter((r) => !columnProvider || r.provider === columnProvider)
      .filter((r) => {
        if (!columnDateRange) return true;
        return (
          dayjs(r.date).isSameOrAfter(columnDateRange[0], "day") &&
          dayjs(r.date).isSameOrBefore(columnDateRange[1], "day")
        );
      })
      .filter((r) => {
        if (!columnRateRange) return true;
        return r.rate >= columnRateRange[0] && r.rate <= columnRateRange[1];
      });
  }, [
    data,
    columnBaseCurrency,
    columnTargetCurrency,
    columnProvider,
    columnDateRange,
    columnRateRange,
  ]);

  // 🔹 Reset ALL filters
  const resetAllFilters = () => {
    setColumnBaseCurrency(null);
    setColumnTargetCurrency(null);
    setColumnProvider(null);
    setColumnDateRange(null);
    setColumnRateRange(null);

    setPagination({ current: 1, pageSize: 10 });
    setTableKey((k) => k + 1);
  };

  const columns = [
    {
      title: "Base Currency",
      dataIndex: "baseCurrency",
      filters: [...new Set(data.map((d) => d.baseCurrency))].map((c) => ({
        text: c,
        value: c,
      })),
      filteredValue: columnBaseCurrency ? [columnBaseCurrency] : null,
    },
    {
      title: "Target Currency",
      dataIndex: "targetCurrency",
      filters: [...new Set(data.map((d) => d.targetCurrency))].map((c) => ({
        text: c,
        value: c,
      })),
      filteredValue: columnTargetCurrency ? [columnTargetCurrency] : null,
    },
    {
    title: "Exchange Rate",
    dataIndex: "rate",
    filteredValue: columnRateRange ? [columnRateRange] : null,
    sorter: (a, b) => a.rate - b.rate,
    filterDropdown: ({ confirm }) => (
    <div style={{ padding: 12, width: 220 }}>
      <Slider
        range
        min={rateMinMax[0]}
        max={rateMinMax[1]}
        step={0.01}
        value={columnRateRange || rateMinMax}
        onChange={setColumnRateRange}
      />
      <Space style={{ marginTop: 12 }}>
        <Button
          type="primary"
          size="small"
          onClick={() => confirm({ closeDropdown: true })}
        >
          Apply
        </Button>
        <Button
          size="small"
          onClick={() => {
            setColumnRateRange(null);
            confirm({ closeDropdown: true });
          }}
        >
          Reset
        </Button>
        </Space>
        </div>
    ),
    },

    {
      title: "Date",
      dataIndex: "date",
      render: (v) => dayjs(v).format("YYYY-MM-DD"),
      filterDropdown: ({ setSelectedKeys, selectedKeys, confirm }) => (
        <div style={{ padding: 8 }}>
          <RangePicker
            value={selectedKeys[0]}
            onChange={(d) => setSelectedKeys(d ? [d] : [])}
          />
          <Space style={{ marginTop: 8 }}>
            <Button
              type="primary"
              size="small"
              onClick={() => {
                setColumnDateRange(selectedKeys[0] || null);
                confirm();
              }}
            >
              Apply
            </Button>
            <Button
              size="small"
              onClick={() => {
                setColumnDateRange(null);
                confirm();
              }}
            >
              Reset
            </Button>
          </Space>
        </div>
      ),
    },
    {
      title: "Provider",
      dataIndex: "provider",
      filters: [...new Set(data.map((d) => d.provider))].map((p) => ({
        text: p,
        value: p,
      })),
      filteredValue: columnProvider ? [columnProvider] : null,
    },
  ];

  return (
    <>
      {/* 🔹 Right-aligned actions */}
      <div className="filters-bar-right">
        <Space>
          <Button icon={<ReloadOutlined />} onClick={resetAllFilters}>
            Reset Filters
          </Button>

          <Button
            type="primary"
            icon={<DownloadOutlined />}
            disabled={!filteredData.length}
            onClick={() => {
            const fileName = `${dayjs().format("YYYYMMDD_HHmmss")}_ExchangeRate`;

            exportToExcel(
            filteredData.map((r) => ({
            ...r,
            date: dayjs(r.date).format("YYYY-MM-DD"),
            })),
            fileName
            );
            }}

          >
            Export Excel
          </Button>
        </Space>
      </div>

        <Table
        columns={columns}
        dataSource={filteredData}
        rowKey="id"
        pagination={{
        ...pagination,

        // ✅ KEEP page-size selector
        showSizeChanger: {
        showSearch: false,   // 🚫 disables cursor & search icon
        },

        showQuickJumper: false, // extra safety
        pageSizeOptions: ["5", "10", "20", "50"],

        locale: {
        items_per_page: "rows",
        },

        showTotal: (total, range) =>
        `${range[0]}–${range[1]} of ${total} records`,
        }}
        onChange={(newPagination, filters) => {
        setPagination(newPagination);
        setColumnBaseCurrency(filters.baseCurrency?.[0] || null);
        setColumnTargetCurrency(filters.targetCurrency?.[0] || null);
        setColumnProvider(filters.provider?.[0] || null);
        }}
        />

    </>
  );
};

export default ExchangeRateTable;
