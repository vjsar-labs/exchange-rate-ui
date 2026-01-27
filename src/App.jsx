import { CssBaseline, Container, Typography } from "@mui/material";
import ExchangeRates from "./pages/ExchangeRates";
import ExchangeRatesTabs from "./components/ExchangeRatesTabs";


function App() {
  return (
    <>
      <CssBaseline />
      <Container maxWidth="lg" sx={{ mt: 4 }}>

        <ExchangeRates />
      </Container>
    </>
  );
}

export default App;


