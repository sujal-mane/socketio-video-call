import React from 'react'

// export default function Authenticate() {
//   return (
//     <div>
//  <p> Authenticate
//  </p>
//     </div>
//   )
// }
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { AuthContext } from '../contexts/AuthContext';


// TODO remove, this demo shouldn't need to reset the theme.

const defaultTheme = createTheme();

export default function Authenticate() {
    const [username, setUsername] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [name, setName] = React.useState('');
    const [form ,setForm]=React.useState(0);
    const [error, setError] = React.useState('');
    const [message , setMessage] = React.useState('');

    const {handleRegister , handleLogin} =React.useContext(AuthContext);
  let handleAuth = async (event)=>{
    event.preventDefault();
    try{
      setError('');
      if(form===0){
        const result = await handleLogin(username, password);
        setMessage(result || 'Login successful');
        return;
      }
      if(form===1){
        const result= await handleRegister(name ,username,password);
        setMessage(result);

        setUsername('');
        setOpen(true);
        setError('');
        setForm(0);
        setPassword('');
        return;
      }


    }catch(e){
      let message = e?.response?.data?.message || 'Something went wrong';
      setError(message);

    }
  }

  return (
    <ThemeProvider theme={defaultTheme}>
      <Grid container component="main" sx={{ height: '100vh' }}>
        <CssBaseline />
        <Grid
          xs={12} sm={4} md={7} 
          sx={{
            backgroundImage:
              'url("/static/images/templates/templates-images/sign-in-side-bg.png")',
            backgroundColor: (t) =>
              t.palette.mode === 'light' ? t.palette.grey[50] : t.palette.grey[900],
            backgroundSize: 'cover',
            backgroundPosition: 'left',
          }}
        />
        <Grid xs={12} sm={8} md={5} component={Paper} elevation={6} square>
          <Box
            sx={{
              my: 8,
              mx: 4,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
              <LockOutlinedIcon />
            </Avatar>


            <div> 
              <Button variant={form ===0 ? "contained" : ""} onClick={() =>{setForm(0)}}> Sign In</Button> 
              <Button variant={form ===1 ? "contained" : ""} onClick={() =>{setForm(1)}}> Sign Up</Button> 
            
            </div>
            <Box component="form" noValidate sx={{ mt: 1 }} onSubmit={handleAuth}>
              {form===1 ?<TextField
                margin="normal"
                required
                fullWidth
                id="username"
                label="Full Name"
                name="username"
                value={name}
                autoComplete="username"
                autoFocus
                onChange={(e)=>setName(e.target.value)}
              />  : <></>}
              
              <TextField
                margin="normal"
                required
                fullWidth
                id="username"
                label="Username"
                name="username"
                value={username}
                autoComplete="username"
                autoFocus
                onChange={(e)=>setUsername(e.target.value)}
              />
              <TextField
                margin="normal"
                required
                fullWidth
                name="password"
                label="Password"
                value={password}
                type="password"
                id="password"
                autoComplete="current-password"
                onChange={(e)=>setPassword(e.target.value)}
              />
              <p style={{color :"red"}}> {error}</p>
             
              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{ mt: 3, mb: 2 }}
              >
                {setForm === 0 ? 'Sign In' : 'Sign Up'}
              </Button>
              {message ? <p style={{ color: 'green' }}>{message}</p> : null}
              
              
            </Box>
          </Box>
        </Grid>
      </Grid>
    </ThemeProvider>
  );
}