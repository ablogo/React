import { Stack, Button, DialogActions, TextField, DialogContent } from '@mui/material';
import { saveAsJsonItem } from '../scripts/storage';
import { useState } from 'react';

type Props = {
    accounts: account[],
    is_open: boolean,
    setOpen: (b: boolean) => void,
    setAccounts: (a: account[]) => void,
};

type account = {
    id: number,
    name: string,
    tag: string,
    key: string
};

const AddAccountlDialog = (props: Props) => {
    const [newAcc, setNewAcc] = useState({ name: '', tag: '', key: '' });

    const handleAddAccount = () => {
        if (newAcc.name && newAcc.tag) {
            const entry = {
                id: Date.now(),
                ...newAcc,
            };
            props.setAccounts([...props.accounts, entry]);
            saveAsJsonItem('2FA-codes', entry);
            props.setOpen(false);
            setNewAcc({ name: '', tag: '', key: '' });
        }
    };

    return (
        <>
            <DialogContent>
                <Stack spacing={2} sx={{ mt: 1 }}>
                    <TextField
                        label="Service Name (e.g. Gmail, GitHub)"
                        fullWidth
                        value={newAcc.name}
                        onChange={(e) => setNewAcc({ ...newAcc, name: e.target.value })}
                    />
                    <TextField
                        label="Tag (e.g. email@gmail.com)"
                        fullWidth
                        value={newAcc.tag}
                        onChange={(e) => setNewAcc({ ...newAcc, tag: e.target.value })}
                    />
                    <TextField
                        label="Key"
                        fullWidth
                        value={newAcc.key}
                        onChange={(e) => setNewAcc({ ...newAcc, key: e.target.value })}
                    />
                </Stack>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 3 }}>
                <Button onClick={() => props.setOpen(false)}>Cancel</Button>
                <Button onClick={handleAddAccount} variant="contained">Add Account</Button>
            </DialogActions>
        </>
    );
};

export default AddAccountlDialog;