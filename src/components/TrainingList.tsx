import { useEffect, useState } from "react";
import type { TrainingsData } from "../type";
import type { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import UpdateTrainings from "./UpdateTrainings";
import { deleteTrainings, getTrainings } from "../trainingsapi";
import AddTrainings from "./AddTraining";
import Snackbar from '@mui/material/Snackbar';
import { DataGrid } from "@mui/x-data-grid";
import ResetDatabase from "./ResetDatabase";
import { useOutletContext } from "react-router";
import TrainingCustomer from "./TrainingCustomer";
import dayjs from "dayjs";
import { AppBar, Toolbar, Typography } from "@mui/material";



type OutletContextType = {
    fetchCustomers: () => void;
    fetchTrainings: () => void;
}

function TrainingList() {
    const { fetchCustomers } = useOutletContext<OutletContextType>();
    const [trainings, setTrainings] = useState<TrainingsData[] | null>();
    const [open, setOpen] = useState(false);

    const columns: GridColDef[] = [
        {
            field: 'date',
            headerName: 'Date',
            valueFormatter: (value) => dayjs(value).format('DD.MM.YYYY HH:mm'),
            width: 150
        },
        { field: 'duration', headerName: 'Duration' },
        { field: 'activity', headerName: 'Activity', width: 150 },
        {
            field: 'name',
            headerName: 'Name',
            width: 150,
            renderCell: (params: GridRenderCellParams) =>
                <TrainingCustomer
                    url={params.row._links.customer.href}
                    showName={true}
                />
        },
        {
            field: '_links.self.href',
            headerName: ' ',
            filterable: false,
            renderCell: (params: GridRenderCellParams) =>
                <IconButton onClick={() => handleDelete(params.row._links.self.href)}>
                    <DeleteIcon color="error" />
                </IconButton>
        },
        {
            field: '_links.training.href',
            headerName: ' ',
            filterable: false,
            renderCell: (params: GridRenderCellParams) =>
                <UpdateTrainings fetchTrainings={fetchTrainings} trainingsData={params.row} />
        },
        {
            field: '_links.customer.href',
            headerName: 'Customer',
            filterable: false,
            renderCell: (params: GridRenderCellParams) =>
                <TrainingCustomer url={params.row._links.customer.href} />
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
            <AppBar position="static" sx={{ mb: 2 }}>
                <Toolbar>
                    <Typography variant="h6">Trainings</Typography>
                </Toolbar>
            </AppBar>
            <div style={{ width: '90%', height: 500, marginTop: 10 }}>
                <DataGrid
                    rows={trainings || []}
                    columns={columns}
                    autoPageSize
                    getRowId={row => row._links.self.href}
                />
            </ div>

            <div style={{ padding: 20, display: "flex", gap: 10 }}>
                <AddTrainings fetchTrainings={fetchTrainings} />
                <ResetDatabase
                    fetchCustomers={fetchCustomers}
                    fetchTrainings={fetchTrainings}
                />
            </div>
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