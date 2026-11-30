import AppBar from "@mui/material/AppBar";
import Container from "@mui/material/Container";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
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
        <AppBar position="static" sx={{ mb: 2 }}>
          <Toolbar>
            <Typography variant="h6">Customers</Typography>
          </Toolbar>
        </AppBar>
        <nav>
          <Button component={Link} to="/" variant="text">
            Customers
          </Button>

          <Button component={Link} to="/trainingList" variant="text">
            Trainings
          </Button>
        </nav>
        <Outlet context={{ fetchTrainings, fetchCustomers }} />
        <CssBaseline />
      </Container>
    </>
  )
}

export default App
