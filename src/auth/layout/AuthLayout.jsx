import Grid from "@mui/material/Grid"
import Typography from "@mui/material/Typography"


export const AuthLayout = ({children, title}) => {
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
        size={{xs:12, sm:4, lg:4}}
        sx={{ backgroundColor: 'white', padding: 3, borderRadius:2, width: {sm:450}}}
      >
          <Typography
            variant="h5"
            sx={{mb:1}}  
          >
            {title}
          </Typography>

            {children}
        </Grid>
    </Grid>
  )
}


