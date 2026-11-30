import type { CustomerData, TrainingsData } from "../type";
import React from 'react';
import TextField from "@mui/material/TextField";
import DialogContent from "@mui/material/DialogContent";
import dayjs from "dayjs";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";



type TrainingsFormProps = {
    training: TrainingsData;
    setTraining: React.Dispatch<React.SetStateAction<TrainingsData>>;
    customers: CustomerData[];
    disableCustomer?: boolean;
}

function TrainingsForm({ training, setTraining, customers, disableCustomer = false }: TrainingsFormProps) {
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
                label="Duration (min)"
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
            <FormControl margin="dense">
                <InputLabel>Customer</InputLabel>
                <Select
                    required
                    value={training.customer || ""}
                    disabled={disableCustomer}
                    label="Customer"
                    fullWidth
                    onChange={e => setTraining({
                        ...training,
                        customer: e.target.value
                    })}

                >
                    {customers.map((customer, index) => (
                        <MenuItem key={index} value={customer._links?.self.href}>
                            {customer.firstname} {customer.lastname}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
        </DialogContent>
    );
}

export default TrainingsForm;