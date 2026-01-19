import { CssBaseline, Container, Typography } from "@mui/material";
import ExchangeRates from "./pages/ExchangeRates";

function App() {
  return (
    <>
      <CssBaseline />
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Typography variant="h5" gutterBottom>
          Exchange Rate Information
        </Typography>

        <ExchangeRates />
      </Container>
    </>
  );
}

export default App;
