import { useState, useEffect } from 'react';
import { Box, Card, CardContent, Typography, CardActionArea, LinearProgress, IconButton } from '@mui/material';
import VpnKeyIcon from '@mui/icons-material/VpnKey';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import getTOTP from '../scripts/totp';
import { getCurrentSecond } from '../scripts/time';
import { deleteItemFromArray, exportKeys } from '../scripts/storage';
import Tooltip from '@mui/material/Tooltip';

type Props = {
    id: number,
    name: string,
    tag: string,
    codeKey: string,
    changed: number,
    securityLevel: number,
    setOpen: (b: boolean) => void,
    setTypeModal: (b: number) => void;
    setKeyToExport: (s: string) => void;
    setChanged: (b: number) => void;
};

const clearCodeText = {
    color: '#fff',
    letterSpacing: 6,
    fontWeight: 700,
    fontFamily: 'Monospace',
    mb: 1
};

const blurCodeText = {
    color: '#fff',
    letterSpacing: 6,
    fontWeight: 700,
    fontFamily: 'Monospace',
    mb: 1,
    filter: 'blur(8px)'
};

const clearTag = { color: 'rgba(255, 255, 255, 0.4)', fontSize: '0.75rem' };
const blueTag = { color: 'rgba(255, 255, 255, 0.4)', fontSize: '0.75rem', filter: 'blur(8px)' };

const CardBox = (props: Props) => {
    const [timeLeft, setTimeLeft] = useState(getCurrentSecond());
    const [code, setCode] = useState('');

    useEffect(() => {
        if (code == '') {
            refreshCodes();
        }
        const timer = setInterval(() => setTimeLeft(getCurrentSecond()), 950);
        return () => clearInterval(timer);
    }, []);

    const refreshCodes = () => {
        get2FACode().then((code) => {
            setCode(code);
        });
    }

    // Dynamic color for the progress bar
    const getProgressColor = () => {
        let result: 'error' | 'warning' | 'primary';
        (timeLeft < 10 ? result = 'error' : timeLeft < 20 ? result = 'warning' : result = 'primary')
        if (timeLeft <= 1 || timeLeft == 30) refreshCodes();
        return result;
    };

    const get2FACode = async () => {
        const movingFactor = Math.floor((Math.floor(Date.now() / 1000)) / 30);
        return await getTOTP(props.codeKey, movingFactor);
    };

    const deleteKey = async () => {
        deleteItemFromArray('2FA-codes', props.id);
        props.setChanged(props.changed + 1);
    };

    const exportKeyQRCode = async (id: number) => {
        const account = exportKeys(id);
        if (account) {
            props.setTypeModal(0);
            props.setKeyToExport(account);
            props.setOpen(true);
        }
    };

    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(code);
        } catch (err) {
            console.error('Failed to copy text: ', err);
        }
    }


    return (
        <Card key={props.id} sx={{
            bgcolor: 'rgba(0, 0, 0, 0.3)',
            borderRadius: 3,
            border: '1px solid rgba(255, 255, 255, 0.05)',
            transition: 'transform 0.2s',
            '&:hover': { transform: 'scale(1.02)' }
        }}>
            <CardContent sx={{ pb: '16px !important' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Tooltip title="Click to export the key" placement='top' >
                        <CardActionArea onClick={() => exportKeyQRCode(props.id)}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                <VpnKeyIcon sx={{ color: 'rgba(255, 255, 255, 0.5)' }} />
                                <Box sx={{ textAlign: 'left' }}>
                                    <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.9rem' }}>{props.name}</Typography>
                                    <Typography sx={props.securityLevel <= 1 ? clearTag : blueTag}>{props.tag}</Typography>
                                </Box>
                            </Box>
                        </CardActionArea>
                    </Tooltip>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <IconButton size="small" sx={{ color: '#007fff' }} onClick={deleteKey} >
                            <DeleteOutlineIcon fontSize="medium" />
                        </IconButton>
                    </Box>
                </Box>

                <Tooltip title="Click to copy the code to the clipboard" placement='top' >
                    <CardActionArea onClick={copyToClipboard}>
                        <Typography variant="h4" sx={props.securityLevel == 0 ? clearCodeText : blurCodeText}>
                            { props.securityLevel == 0 ? code : code.substring(2, 4) + code.substring(2) }
                        </Typography>

                        <LinearProgress
                            variant="determinate"
                            value={(timeLeft / 30) * 100}
                            color={getProgressColor()}
                            sx={{ height: 4, borderRadius: 2, bgcolor: 'rgba(255, 255, 255, 0.1)' }}
                        />
                    </CardActionArea>
                </Tooltip>
            </CardContent>
        </Card>
    );
};

export default CardBox;