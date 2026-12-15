import { Stack, Button, DialogActions, TextField, DialogContent, Alert, Zoom } from '@mui/material';
import { getItem, saveItem, removeItem } from '../scripts/storage';
import { useState, useEffect } from 'react';
import { hashString } from '../scripts/crypto';

type Props = {
    is_open: boolean,
    setOpen: (b: boolean) => void,
    setSecureLevel: (i: number) => void
};
type AlertColor = 'success' | 'info' | 'warning' | 'error';

const PasswordDialog = (props: Props) => {
    const [typed_password, setNewPassword] = useState('');
    const [password, setPassword] = useState('');
    const [alertText, setAlertText] = useState('');
    const [alertType, setAlertType] = useState<AlertColor>('success');
    const [show_alert, setShowAlert] = useState(false);
    const [show_button, setShowButton] = useState(true);
    const [show_blur_button, setShowBlurButton] = useState(true);

    useEffect(() => {
        let item = getItem('totp-edge-password');
        if (item) {
            setShowBlurButton(false);
            setPassword(item);
        }
    }, []);

    function setAlert(text: string, type: AlertColor, is_visible: boolean) {
        setAlertType(type);
        setAlertText(text);
        setShowAlert(is_visible);
    }

    const handlePassword = async () => {
        let close_modal = true;
        if (password && typed_password.length >= 6) {
            let hash_pass = await hashString(typed_password);
            if (password == hash_pass) {
                removeItem('totp-edge-password');
                props.setSecureLevel(0);
                saveItem('secureLevel', 0);
                setAlert('Security removed', 'success', true);
                setShowButton(false);
            }
            else {
                setAlert('Incorrect password', 'error', true);
                close_modal = false;
            }
        }
        else {
            if (typed_password && typed_password.length >= 6) {
                saveItem('totp-edge-password', await hashString(typed_password));
                setShowButton(false);
                setShowBlurButton(false);
                setAlert('Security added', 'success', true);
                setPassword(password);
                setNewPassword('');
            }
            else {
                setAlert('Password must be at least 6 characters and contain at least one number', 'error', true);
                close_modal = false;
            }
        }
        setTimeout(() => {
            setShowAlert(false);
            if (close_modal) {
                props.setOpen(false);
            }
        }, 4000);
    };

    const removeSecurity = () => {
        props.setSecureLevel(0);
        saveItem('secureLevel', 0);
        props.setOpen(false);
    };

    return (
        <>
            <DialogContent>
                <Zoom in={show_alert} unmountOnExit>
                    <Alert variant="filled" severity={alertType}>{alertText}</Alert>
                </Zoom>
                <Stack spacing={2} sx={{ mt: 1 }}>
                    <TextField
                        label={password ? "To remove the protection enter your password" : "Enter a new password"}
                        fullWidth
                        value={typed_password}
                        type='password'
                        onChange={(e) => setNewPassword(e.target.value)}
                    />
                </Stack>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 3 }}>
                <Button onClick={() => props.setOpen(false)}>Close</Button>
                {show_blur_button &&
                    <Button onClick={removeSecurity} variant="contained" >Remove blur</Button>
                }
                {show_button &&
                    <Button onClick={handlePassword} variant="contained">{password ? "Remove security" : "Set password"}</Button>
                }
            </DialogActions>
        </>
    );
};

export default PasswordDialog;