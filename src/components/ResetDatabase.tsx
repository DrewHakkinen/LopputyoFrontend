import Button from "@mui/material/Button";
import { resetDatabase } from "../customerapi";

type ResetDatabaseProps = {
    fetchCustomers: () => void;
    fetchTrainings: () => void;
}

function ResetDatabase({ fetchCustomers, fetchTrainings }: ResetDatabaseProps) {

    const handleReset = () => {
        if (window.confirm("Reset database?")) {
            resetDatabase()
                .then(() => {
                    fetchCustomers();
                    fetchTrainings();
                })
                .catch(err => console.error(err));
        }
    }

    return (
        <Button color="error" variant="contained" onClick={handleReset}>
            Reset database
        </Button>
    );
}

export default ResetDatabase;