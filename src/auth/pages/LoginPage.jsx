import  Grid from "@mui/material/Grid";
import  TextField  from "@mui/material/TextField";
import  Typography  from "@mui/material/Typography";
import Button  from '@mui/material/Button';
import GoogleIcon from '@mui/icons-material/Google';
import Link from '@mui/material/Link';
import { Link as RouterLink } from "react-router";
import { AuthLayout } from "../layout/AuthLayout";




export const LoginPage = () => {
  return (
    
        <AuthLayout title="Login">
          <form action="">
              <Grid 
                container 
                direction="column" //a veces da problema para que un textfield se coloque debajo de otro , por eso se coloca esta prop que es como el flexbox
              >
                <Grid  size={{xs:12}} sx={{mt:2}}>
                  <TextField
                    label="Correo"
                    type="email"
                    placeholder="correo@gmail.com"
                    autoComplete="username"
                    fullWidth
                  />
                </Grid>

                <Grid  size={{xs:12}} sx={{mt:2}}>
                  <TextField
                    label="Contraseña"
                    type="password"
                    placeholder="Contraseña"
                    autoComplete="current-password"
                    fullWidth
                  />
                </Grid>

                <Grid 
                 container
                 spacing={2}
                 sx={{my: 2}}
                 //direction="column"
                >
                    <Grid  size={{xs:12, sm:6}}>
                      <Button variant="contained" fullWidth>
                        Login
                      </Button>
                    </Grid>
                    <Grid  size={{xs:12, sm:6}}>
                      <Button variant="contained" fullWidth>
                        <GoogleIcon/>   
                        <Typography sx={{ml:1}}>Google</Typography>
                      </Button>
                    </Grid>

                </Grid>
                    <Grid container direction="row" justifyContent="flex-end" >
                        <Link component={RouterLink} to="/auth/register" sx={{cursor:'pointer'}} >
                          Crear una cuenta
                        </Link>
                    </Grid>

                
              </Grid>
          </form>
          </AuthLayout>
     
  )
}


