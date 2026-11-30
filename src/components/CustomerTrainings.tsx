import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogTitle from '@mui/material/DialogTitle';
import { useState } from 'react';
import type { TrainingsData } from '../type';
import { DataGrid, type GridColDef } from '@mui/x-data-grid';
import DialogContent from '@mui/material/DialogContent';

type CustomerTrainingsProps = {
    url: string;
}

export default function CustomerTrainings({ url }: CustomerTrainingsProps) {
    const [trainings, setTrainings] = useState<TrainingsData[]>([]);
    const [open, setOpen] = useState(false);

    const columns: GridColDef[] = [
        { field: 'date', headerName: 'Date', width: 250 },
        { field: 'duration', headerName: 'Duration' },
        { field: 'activity', headerName: 'Activity', width: 150 }
    ];

    const fetchCustomerTrainings = () => {
        fetch(url)
            .then(response => {
                if (!response.ok)
                    throw new Error("Error when fetching customer trainings");
                return response.json();
            })
            .then(data => setTrainings(data._embedded.trainings))
            .catch(err => console.error(err));
    };

    const handleClickOpen = () => {
        setOpen(true);
        fetchCustomerTrainings();
    };

    const handleClose = () => {
        setOpen(false);
    };

    return (
        <>
            <Button variant="outlined" onClick={handleClickOpen}>
                Trainings
            </Button>

            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>Customer trainings</DialogTitle>

                <DialogContent>
                    <div style={{ height: 400, width: 500 }}>
                        <DataGrid
                            rows={trainings}
                            columns={columns}
                            getRowId={row => row._links.self.href}
                        />
                    </div>
                </DialogContent>

                <DialogActions>
                    <Button onClick={handleClose}>Close</Button>
                </DialogActions>
            </Dialog>
        </>
    );
}