import { useEffect, useState } from "react";
import type { TrainingsData } from "../type";
import type { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import UpdateTrainings from "./UpdateTrainings";
import UpdateCustomer from "./UpdateCustomer";
import { deleteTrainings, getTrainings } from "../trainingsapi";
import AddTrainings from "./AddTraining";
import Snackbar from '@mui/material/Snackbar';
import { DataGrid } from "@mui/x-data-grid";
import ResetDatabase from "./ResetDatabase";
import { useOutletContext } from "react-router";


type OutletContextType = {
    fetchCustomers: () => void;
    fetchTrainings: () => void;
}

function TrainingList() {
    const { fetchCustomers } = useOutletContext<OutletContextType>();
    const [trainings, setTrainings] = useState<TrainingsData[] | null>();
    const [open, setOpen] = useState(false);

    const columns: GridColDef[] = [
        { field: 'date', headerName: 'Date', width: 200 },
        { field: 'duration', headerName: 'Duration' },
        { field: 'activity', headerName: 'Activity' },
        {
            field: '_links.self.href',
            headerName: ' ',
            renderCell: (params: GridRenderCellParams) =>
                <IconButton onClick={() => handleDelete(params.row._links.self.href)}>
                    <DeleteIcon color="error" />
                </IconButton>
        },
        {
            field: '_links.training.href',
            headerName: ' ',
            renderCell: (params: GridRenderCellParams) =>
                <UpdateTrainings fetchTrainings={fetchTrainings} trainingsData={params.row} />
        },
        {
            field: '_links.customer.href',
            headerName: 'Customer',
            renderCell: (params: GridRenderCellParams) =>
                <a href={params.row._links.customer.href}>Customer</a>
        }
    ]

    const fetchTrainings = () => {
        getTrainings()
            .then(data => setTrainings(data._embedded.trainings))
            .catch(err => console.error(err))
    }

    useEffect(() => {
        fetchTrainings();
    }, []);

    const handleDelete = (url: string) => {
        if (window.confirm("Are you sure?")) {
            deleteTrainings(url)
                .then(() => {
                    fetchTrainings();
                    setOpen(true);
                })
                .catch(err => console.error(err))
        }

    }

    return (
        <>
            <AddTrainings fetchTrainings={fetchTrainings} />
            <ResetDatabase
                fetchCustomers={fetchCustomers}
                fetchTrainings={fetchTrainings}
            />
            <div style={{ width: '90%', height: 500, marginTop: 10 }}>
                <DataGrid
                    rows={trainings || []}
                    columns={columns}
                    autoPageSize
                    getRowId={row => row._links.self.href}
                />
            </ div>
            <Snackbar
                open={open}
                message="Training deleted successfully"
                autoHideDuration={3000}
                onClose={() => setOpen(false)}
            />
        </>
    );
}

export default TrainingList;