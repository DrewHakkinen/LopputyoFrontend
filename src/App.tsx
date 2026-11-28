import AppBar from "@mui/material/AppBar"
import Container from "@mui/material/Container"
import Toolbar from "@mui/material/Toolbar"
import Typography from "@mui/material/Typography"
import CustomerList from "./components/CustomerList"
import CssBaseline from "@mui/material/CssBaseline"
import type { CustomerData, TrainingsData } from "./type"
import { useState } from "react"
import { getTrainings } from "./trainingsapi"
import { getCustomers } from "./customerapi"
import TrainingList from "./components/TrainingList"


function App() {

  const [trainings, setTrainings] = useState<TrainingsData[]>([]);
  const [customers, setCustomers] = useState<CustomerData[]>([]);

  const fetchTrainings = () => {
    getTrainings()
      .then(data => setTrainings(data._embedded.trainings))
      .catch(err => console.error(err));
  };

  const fetchCustomers = () => {
    getCustomers()
      .then(data => setCustomers(data))
      .catch(err => console.error(err));
  };


  return (
    <Container maxWidth="lg" >
      <AppBar position="static" sx={{ mb: 2 }}>
        <Toolbar>
          <Typography variant="h6">Customers</Typography>
        </Toolbar>
      </AppBar>
      <CustomerList
        fetchTrainings={fetchTrainings}
        trainingsData={trainings}
      />
      <TrainingList
        fetchCustomers={fetchCustomers}
        customerData={customers}
      />
      <CssBaseline />
    </Container>
  )
}

export default App
