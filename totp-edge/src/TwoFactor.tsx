import { useState, useEffect } from 'react';
import { Box, Typography, Container, Stack, Paper, Fab, CardActionArea } from '@mui/material';
import SecurityIcon from '@mui/icons-material/Security';
import GppBadIcon from '@mui/icons-material/GppBad';
import PrivacyTipIcon from '@mui/icons-material/PrivacyTip';
import LocalPoliceIcon from '@mui/icons-material/LocalPolice';
import RefreshIcon from '@mui/icons-material/Refresh';
import CardBox from './components/card';
import AddIcon from '@mui/icons-material/Add';
import { saveItem, getAsJsonItem, getItem } from './scripts/storage';
import ModalDialog from './components/modal_dialog';
import AddAccountlDialog from './components/add_account';
import QRModalDialog from './components/qr_code';
import PasswordDialog from './components/set_password';

type account = {
  id: number,
  name: string,
  tag: string,
  key: string
};

const TwoFactorPage = () => {
  const [accounts, setAccounts] = useState<account[]>([]);
  const [open, setOpen] = useState(false);
  const [changed, setChanged] = useState(0);
  const [typeModal, setTypeModal] = useState(0);
  const [keyToExport, setKeyToExport] = useState('');
  const [secureLevel, setSecureLevel] = useState(0);

  useEffect(() => { fetchData(); getSecurityLevel(); }, [changed]);

  const fetchData = async () => {
    const storedAccounts = getAsJsonItem('2FA-codes');
    if (storedAccounts) {
      setAccounts(storedAccounts);
    }
  };

  const getSecurityLevel = async () => {
    const level = Number(getItem('secureLevel'));
    if (level) {
      setSecureLevel(level);
    }
    else {
      setSecureLevel(0);
    }
  };

  const setSecurity = async () => {
    let level = secureLevel;
    if (secureLevel <= 1) {
      level += 1;
    }
    else if (secureLevel >= 2){
      setTypeModal(2);
      setOpen(true);
    }
    else {
      level = 0;
    }
    setSecureLevel(level);
    saveItem('secureLevel', level);
  };

  return (
    <Box sx={{
      minHeight: '100vh',
      bgcolor: '#0a1929',
      //display: 'flex',
      //alignItems: 'center',
      py: 4
    }}>
      <Container maxWidth="sm">
        <Paper elevation={0} sx={{
          p: 3,
          borderRadius: 4,
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(27, 13, 13, 0.1)',
          textAlign: 'center'
        }}>
          <CardActionArea onClick={setSecurity}>
            { secureLevel == 0 ?
            <GppBadIcon sx={{ fontSize: 48, color: '#007fff', mb: 1 }} /> : (
            secureLevel == 1 ?
            <PrivacyTipIcon sx={{ fontSize: 48, color: '#007fff', mb: 1 }} /> : (
            secureLevel == 2 ? 
            <SecurityIcon sx={{ fontSize: 48, color: '#007fff', mb: 1 }} /> :
            <LocalPoliceIcon sx={{ fontSize: 48, color: '#007fff', mb: 1 }} />)
            )}
          </CardActionArea>
          <Typography variant="h5" sx={{ color: '#fff', fontWeight: 800, mb: 3 }}>
            2FA
          </Typography>

          <Stack spacing={2}>
            {accounts && accounts.map(item => (
              <CardBox
                id={item.id}
                name={item.name}
                tag={item.tag}
                codeKey={item.key}
                setChanged={setChanged}
                setOpen={setOpen}
                setTypeModal={setTypeModal}
                setKeyToExport={setKeyToExport}
                changed={changed}
                securityLevel={secureLevel} ></CardBox>
            ))}
          </Stack>

          <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 1 }}>
            <RefreshIcon sx={{ fontSize: 16, color: 'rgba(255,255,255,0.4)' }} />
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.4)' }}>
              Codes refresh automatically every 30s
            </Typography>
          </Box>
        </Paper>
      </Container>
      <Fab
        color="primary"
        //aria-label="add"
        size='small'
        onClick={() => { setOpen(true); setTypeModal(1); }}
        sx={{ position: 'absolute', top: 50, right: 180 }}
      >
        <AddIcon />
      </Fab>
      <ModalDialog
        title={typeModal == 1 ? 'Add account' : ( typeModal == 2 ? 'Set password' : '')}
        is_open={open}
        setOpen={setOpen}
        content={typeModal == 1 ? <AddAccountlDialog
          accounts={accounts}
          is_open={open}
          setOpen={setOpen}
          setAccounts={setAccounts} /> :
          ( typeModal == 2 ? <PasswordDialog is_open={open} setOpen={setOpen} setSecureLevel={setSecureLevel} /> :
          <QRModalDialog key_url={keyToExport} is_open={open} setOpen={setOpen} />)
        } >
      </ModalDialog>

    </Box>
  );
};

export default TwoFactorPage;