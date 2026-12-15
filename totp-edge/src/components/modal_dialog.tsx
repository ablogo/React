import { Dialog, DialogTitle } from '@mui/material';
import type React from 'react';

type Props = {
    is_open: boolean,
    title: string,
    setOpen: (b: boolean) => void;
    content: React.ReactNode;
}

const ModalDialog = (props: Props) => {
    return (
        <Dialog open={props.is_open} onClose={() => props.setOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>{props.title}</DialogTitle>
            {props.content}
        </Dialog>
    );
};

export default ModalDialog;