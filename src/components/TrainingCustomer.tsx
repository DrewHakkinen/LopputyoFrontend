import { useEffect, useState } from "react";
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import type { CustomerData } from "../type";

type TrainingCustomerProps = {
    url: string;
    showName?: boolean;
}

function TrainingCustomer({ url, showName }: TrainingCustomerProps) {
    const [customer, setCustomer] = useState<CustomerData | null>();
    const [open, setOpen] = useState(false);

    const handleOpen = () => {
        setOpen(true);

        fetch(url)
            .then(response => {
                if (!response.ok)
                    throw new Error("Error fetching customer");
                return response.json();
            })
            .then(data => setCustomer(data))
            .catch(err => console.error(err));
    };

    const handleClose = () => {
        setOpen(false);
    };

    useEffect(() => {
        fetch(url)
            .then(response => {
                if (!response.ok)
                    throw new Error("Error fetching customer");
                return response.json();
            })
            .then(data => setCustomer(data))
            .catch(err => console.error(err));
    }, [url]);

    if (showName) {
        return (
            <span>
                {customer ? `${customer.firstname} ${customer.lastname}` : ""}
            </span>
        );
    }

    return (
        <>
            <Button variant="text" onClick={handleOpen}>
                Customer
            </Button>

            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>Customer details</DialogTitle>

                <DialogContent>
                    {customer && (
                        <>
                            <p>Firstname: {customer.firstname}</p>
                            <p>Lastname: {customer.lastname}</p>
                            <p>Street address: {customer.streetaddress}</p>
                            <p>Postcode: {customer.postcode}</p>
                            <p>City: {customer.city}</p>
                            <p>Email: {customer.email}</p>
                            <p>Phone: {customer.phone}</p>
                        </>
                    )}
                </DialogContent>

                <DialogActions>
                    <Button onClick={handleClose}>Close</Button>
                </DialogActions>
            </Dialog>
        </>
    );
}

export default TrainingCustomer;