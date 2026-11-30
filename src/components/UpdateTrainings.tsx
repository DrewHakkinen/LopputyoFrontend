import { useEffect, useState } from "react";
import type { CustomerData, TrainingsData } from "../type";
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogTitle from '@mui/material/DialogTitle';
import TrainingsForm from "./TrainingsForm";
import { getCustomers } from "../customerapi";


type UpdateTrainingsProps = {
    fetchTrainings: () => void;
    trainingsData: TrainingsData;
}

export default function UpdateTrainings(props: UpdateTrainingsProps) {
    const [open, setOpen] = useState(false);
    const [training, setTraining] = useState<TrainingsData>({} as TrainingsData);
    const [customers, setCustomers] = useState<CustomerData[]>([]);


    const fetchCustomers = () => {
        getCustomers()
            .then(data => setCustomers(data._embedded.customers))
            .catch(err => console.error(err))
    }

    useEffect(() => {
        fetchCustomers();
    }, []);

    const handleClickOpen = () => {
        setOpen(true);
        setTraining({
            date: props.trainingsData.date,
            duration: props.trainingsData.duration,
            activity: props.trainingsData.activity,
        })
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleSubmit = () => {
        fetch(props.trainingsData._links?.self.href || "", {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(training)
        })
            .then(response => {
                if (!response.ok)
                    throw new Error("Error when adding a new training");
                return response.json;
            })
            .then(() => props.fetchTrainings())
            .catch(err => console.error(err))
        handleClose();
    };

    return (
        <>
            <IconButton onClick={handleClickOpen}>
                <EditIcon />
            </IconButton>
            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>Update Training</DialogTitle>
                <TrainingsForm training={training} setTraining={setTraining} customers={customers} />
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button onClick={handleSubmit}>
                        Save
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}