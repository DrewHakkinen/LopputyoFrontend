import type { TrainingsData } from "../type";
import React from 'react';
import TextField from "@mui/material/TextField";
import DialogContent from "@mui/material/DialogContent";
import dayjs from "dayjs";



type TrainingsFormProps = {
    training: TrainingsData
    setTraining: React.Dispatch<React.SetStateAction<TrainingsData>>
}

function TrainingsForm({ training, setTraining }: TrainingsFormProps) {
    return (
        <DialogContent>
            <TextField
                required
                margin="dense"
                label="Date"
                type="date"
                value={training.date?.format('YYYY-MM-DD')}
                onChange={e => setTraining({ ...training, date: dayjs(e.target.value) })}
                fullWidth
                variant="standard"
            />
            <TextField
                required
                margin="dense"
                label="Duration"
                type="number"
                value={training.duration}
                onChange={e => setTraining({ ...training, duration: Number(e.target.value) })}
                fullWidth
                variant="standard"
            />
            <TextField
                required
                margin="dense"
                label="Activity"
                value={training.activity}
                onChange={e => setTraining({ ...training, activity: e.target.value })}
                fullWidth
                variant="standard"
            />
        </DialogContent>
    );
}

export default TrainingsForm;