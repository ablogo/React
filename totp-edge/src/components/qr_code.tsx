import { Box, Stack, Button, DialogActions, DialogContent } from '@mui/material';
import { useState } from 'react';
import QRCode from 'react-qr-code';

type Props = {
    key_url: string,
    is_open: boolean,
    setOpen: (b: boolean) => void
};

const QRModalDialog = (props: Props) => {
    const [showText, setShowText] = useState(false);
    const [buttonText, setButtonText] = useState('Show Key');

    const showKey = () => {
        if (showText) {
            setShowText(false);
            setButtonText('Show text');
        }
        else {
            setShowText(true);
            setButtonText('Show QRCode');
        }
    };

    return (
        <>
            <DialogContent>
                {showText ?
                    <Box component="section" sx={{ p: 2, border: '1px dashed grey' }}>
                        {
                            props.key_url.substring(props.key_url.indexOf('totp/') + 5, props.key_url.indexOf('?')) + "\n\n" +
                            props.key_url.substring(props.key_url.indexOf('secret=') + 7, props.key_url.indexOf('&'))
                        }
                    </Box> :
                    <Stack spacing={2} sx={{ mt: 1 }}>
                        <QRCode value={props.key_url} size={256}></QRCode>
                    </Stack>
                }
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 3 }}>
                <Button onClick={() => props.setOpen(false)}>Close</Button>
                <Button onClick={showKey} variant="contained">
                    {buttonText}
                </Button>
            </DialogActions>
        </>
    );
};

export default QRModalDialog;