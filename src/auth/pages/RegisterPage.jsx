import  Grid from "@mui/material/Grid";
import  TextField  from "@mui/material/TextField";
import  Typography  from "@mui/material/Typography";
import Button  from '@mui/material/Button';
import GoogleIcon from '@mui/icons-material/Google';
import Link from '@mui/material/Link';
import { Link as RouterLink } from "react-router";
import { AuthLayout } from "../layout/AuthLayout";




export const RegisterPage = () => {
  return (
    
        <AuthLayout title="Crear cuenta">
          <form action="">
              <Grid 
                container 
                direction="column" //a veces da problema para que un textfield se coloque debajo de otro , por eso se coloca esta prop que es como el flexbox
              >
                <Grid  size={{xs:12}} sx={{mt:2}}>
                  <TextField
                    label="Nombre completo"
                    type="text"
                    placeholder="Nombre completo"
                    autoComplete="name"
                    fullWidth
                  />
                </Grid>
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
                    <Grid  size={{xs:12}}>
                      <Button variant="contained" fullWidth>
                        Crear cuenta
                      </Button>
                    </Grid>
                    

                </Grid>
                    <Grid container direction="row" justifyContent="flex-end" >
                      <Typography sx={{mr:1}}>¿Ya tienes cuenta?</Typography>
                        <Link component={RouterLink} to="/auth/login" sx={{cursor:'pointer'}} >
                          Iniciar sesión
                        </Link>
                    </Grid>

                
              </Grid>
          </form>
          </AuthLayout>
     
  )
}


