import { useState, useEffect } from "react";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import type { CustomerData } from "../type";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import Snackbar from "@mui/material/Snackbar";
import { getCustomers } from "../customerapi";
import AddCustomer from "./AddCustomer";
import UpdateCustomer from "./UpdateCustomer";
import { deleteCustomer } from "../customerapi";
import ResetDatabase from "./ResetDatabase";
import CustomerTrainings from "./CustomerTrainings";
import { useOutletContext } from "react-router";
import { AppBar, Toolbar, Typography } from "@mui/material";

type OutletContextType = {
    fetchTrainings: () => void;
    fetchCustomers: () => void;
}

function CustomerList() {
    const { fetchTrainings } = useOutletContext<OutletContextType>()
    const [customers, setCustomers] = useState<CustomerData[] | null>();
    const [open, setOpen] = useState(false);

    const columns: GridColDef[] = [
        { field: 'firstname', headerName: 'Firstname' },
        { field: 'lastname', headerName: 'Lastname' },
        { field: 'streetaddress', headerName: 'Street address', width: 140 },
        { field: 'postcode', headerName: 'Postcode' },
        { field: 'city', headerName: 'City' },
        { field: 'email', headerName: 'Email', width: 160 },
        { field: 'phone', headerName: 'Phone', width: 120 },
        {
            field: '_links.customer.href',
            headerName: ' ',
            width: 70,
            filterable: false,
            renderCell: (params: GridRenderCellParams) =>
                <UpdateCustomer fetchCustomers={fetchCustomers} customerData={params.row} />
        },
        {
            field: '_links.self.href',
            headerName: ' ',
            width: 70,
            filterable: false,
            renderCell: (params: GridRenderCellParams) =>
                <IconButton onClick={() => handleDelete(params.row._links.self.href)}>
                    <DeleteIcon color="error" />
                </IconButton>
        },
        {
            field: '_links.trainings.href',
            headerName: ' ',
            filterable: false,
            width: 130,
            renderCell: (params: GridRenderCellParams) =>
                <CustomerTrainings url={params.row._links.trainings.href} />
        }
    ]

    const fetchCustomers = () => {
        getCustomers()
            .then(data => setCustomers(data._embedded.customers))
            .catch(err => console.error(err))
    }

    useEffect(() => {
        fetchCustomers();
    }, []);

    const handleDelete = (url: string) => {
        if (window.confirm("Are you sure")) {
            deleteCustomer(url)
                .then(() => {
                    fetchCustomers();
                    setOpen(true);
                })
                .catch(err => console.error(err))
        }
    }

    return (
        <>
            <AppBar position="static" sx={{ mb: 2 }}>
                <Toolbar>
                    <Typography variant="h6">Customers</Typography>
                </Toolbar>
            </AppBar>
            <div style={{ width: '90%', height: 500, marginTop: 10 }}>
                <DataGrid
                    rows={customers || []}
                    columns={columns}
                    autoPageSize
                    getRowId={row => row._links.self.href}
                />
            </div>

            <div style={{ padding: 20, display: "flex", gap: 10 }}>
                <AddCustomer fetchCustomers={fetchCustomers} />
                <ResetDatabase
                    fetchCustomers={fetchCustomers}
                    fetchTrainings={fetchTrainings}
                />
            </div>
            <Snackbar
                open={open}
                message="Customer deleted successfully"
                autoHideDuration={3000}
                onClose={() => setOpen(false)}
            />
        </>
    );
}

export default CustomerList;