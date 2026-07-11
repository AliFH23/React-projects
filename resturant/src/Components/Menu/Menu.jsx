import {Container, Grid, Typography , CardActionArea ,CardContent , CardMedia, Card} from "@mui/material";
import pizza from "../../assets/pizza.jpg";

function Menu(){
return(<>
<Container>
    <Typography variant="h1">Menu</Typography>
    <Grid 
      container 
      spacing={6} // هون نفسها gap
      sx={{// هون نفسها الستايل 
        padding:5,
        margin:5,
        }}
    >
        <Grid size={4}>
            <Card >
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={pizza}
          alt="Pizza"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Pizza
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            The famous Italian pizza consists of authentic sauce, cheese, and arugula.
            <br />
            3.5 JD
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
        </Grid>
        <Grid size={4}>
            <Card >
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={pizza}
          alt="Pizza"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Pizza
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            The famous Italian pizza consists of authentic sauce, cheese, and arugula.
            <br />
            3.5 JD
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
        </Grid>
        <Grid size={4}>
            <Card >
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={pizza}
          alt="Pizza"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Pizza
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            The famous Italian pizza consists of authentic sauce, cheese, and arugula.
            <br />
            3.5 JD
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
        </Grid>
        <Grid size={4}>
            <Card >
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={pizza}
          alt="Pizza"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Pizza
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            The famous Italian pizza consists of authentic sauce, cheese, and arugula.
            <br />
            3.5 JD
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
        </Grid>
        <Grid size={4}>
            <Card >
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={pizza}
          alt="Pizza"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Pizza
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            The famous Italian pizza consists of authentic sauce, cheese, and arugula.
            <br />
            3.5 JD
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
        </Grid>
        <Grid size={4}>
            <Card >
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={pizza}
          alt="Pizza"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Pizza
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            The famous Italian pizza consists of authentic sauce, cheese, and arugula.
            <br />
            3.5 JD
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
        </Grid>
    </Grid>
</Container>
</>
);
}

export default Menu;
