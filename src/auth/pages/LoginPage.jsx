import  Grid from "@mui/material/Grid";
import  TextField  from "@mui/material/TextField";
import  Typography  from "@mui/material/Typography";
import Button  from '@mui/material/Button';



export const LoginPage = () => {
  return (
    <Grid 
     container //para que tome todo el ancho de la pantalla
     spacing={0} // para que no haya espacio entre los hijos
     direction="column" //es como el flexbox
     alignItems="center"
     justifyContent="center"
    sx={{minHeight: '100vh', backgroundColor: 'primary.main', p:4}}>

      <Grid 
        className='box-shadow'
        size={{xs:12, sm:3, lg:3}}
        sx={{ backgroundColor: 'white', padding: 3, borderRadius:2}}
      >
          <Typography
            variant="h5"
            sx={{mb:1}}  
          >
            Login
          </Typography>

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
                        Google
                      </Button>
                    </Grid>

                </Grid>
              </Grid>
          </form>
      </Grid>
    </Grid>
  )
}


