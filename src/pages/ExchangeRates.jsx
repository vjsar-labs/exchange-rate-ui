import ExchangeRatesTabs from "../components/ExchangeRatesTabs";
import { exchangeRatesMock } from "../data/exchangeRates.mock";
import { Layout, Card, Typography, Space } from "antd";

const { Content } = Layout;
const { Text } = Typography;

const ExchangeRates = () => {
  return (
    <Layout style={{ minHeight: "100vh", background: "#f5f7fa" }}>
      <Content style={{ padding: "12px 20px" }}>
        {/* Inline Compact Section Header */}
        <Card
          bordered={false}
          style={{
            marginBottom: 16,
            borderRadius: 12,
            background: "#ffffff",
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
          }}
          bodyStyle={{ padding: "12px 16px" }}
        >
        <Text
        strong
        style={{
        fontSize: 16,
        fontFamily: 'Poppins, sans-serif', // fallback to Poppins or default sans-serif
        color: '#52D19D'
        }}
        >
        💱 Context FX Rates
        </Text>

          <Text type="secondary" style={{  fontSize: 16,
    fontFamily: 'Poppins, sans-serif',
    fontWeight: 400, marginLeft: 8 }}>
            • Daily / Monthly / Yearly Insights
          </Text>
        </Card>

        <ExchangeRatesTabs data={exchangeRatesMock} />
      </Content>
    </Layout>
  );
};

export default ExchangeRates;
