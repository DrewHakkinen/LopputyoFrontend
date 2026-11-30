import Container from "@mui/material/Container";
import CssBaseline from "@mui/material/CssBaseline";
import { Link, Outlet } from 'react-router';
import { getTrainings } from "./trainingsapi";
import { getCustomers } from "./customerapi";
import Button from "@mui/material/Button";


function App() {

  const fetchTrainings = () => {
    getTrainings()
      .catch(err => console.error(err));
  };

  const fetchCustomers = () => {
    getCustomers()
      .catch(err => console.error(err));
  };

  return (
    <>
      <Container maxWidth="lg" >
        <nav style={{ display: "flex", justifyContent: "center" }}>
          <Button component={Link} to="/" variant="text">
            Customers
          </Button>

          <Button component={Link} to="/trainingList" variant="text">
            Trainings
          </Button>
        </nav>
        <Outlet context={{ fetchTrainings, fetchCustomers }} />
        <CssBaseline />
      </Container >
    </>
  )
}

export default App
