import React from "react";
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  CardActionArea,
} from "@mui/material";
import "bootstrap/dist/css/bootstrap.min.css";

const TeamPage = () => {
  // Static IPL Teams data with logos + official IPL URLs
  const teams = [
    {
      name: "Mumbai Indians",
      logo: "https://assets.designhill.com/design-blog/wp-content/uploads/2025/03/4-4.jpg",
      url: "https://www.iplt20.com/teams/mumbai-indians",
    },
    {
      name: "Sunrisers Hyderabad",
      logo: "https://assets.designhill.com/design-blog/wp-content/uploads/2025/03/8-4.jpg",
      url: "https://www.iplt20.com/teams/sunrisers-hyderabad",
    },
    {
      name: "Kolkata Knight Riders",
      logo: "https://assets.designhill.com/design-blog/wp-content/uploads/2025/03/3-4.jpg",
      url: "https://www.iplt20.com/teams/kolkata-knight-riders",
    },
    {
      name: "Chennai Super Kings",
      logo: "https://whiteandblack.in/wp-content/uploads/2021/04/Chennai-Super-Kings-logo-design-IPL-300x300.jpg",
      url: "https://www.iplt20.com/teams/chennai-super-kings",
    },
    {
      name: "Rajasthan Royals",
      logo: "https://i.pinimg.com/564x/e2/94/64/e2946441d760920aca4a458c2e873ed9.jpg",
      url: "https://www.iplt20.com/teams/rajasthan-royals",
    },
    {
      name: "Royal Challengers Bengaluru",
      logo: "https://assets.designhill.com/design-blog/wp-content/uploads/2025/03/Untitled-4.jpg",
      url: "https://www.iplt20.com/teams/royal-challengers-bangalore",
    },
  ];

  
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0a0f2c 40%, #1b1f3a)",
        color: "#fff",
        py: 6,
      }}
    >
      <Container>
        <Typography
          variant="h4"
          align="center"
          gutterBottom
          sx={{
            fontWeight: "bold",
            letterSpacing: "1px",
            textTransform: "uppercase",
            mb: 5,
            color: "#fdd835",
          }}
        >
          IPL Teams
        </Typography>

        <Grid container spacing={4} justifyContent="center">
          {teams.map((team, index) => (
            <Grid item key={index} xs={12} sm={6} md={4} lg={3}>
              <Card
                className="shadow-lg"
                sx={{
                  borderRadius: "20px",
                  overflow: "hidden",
                  transition: "transform 0.3s, box-shadow 0.3s",
                  background: "rgba(255,255,255,0.08)",
                  backdropFilter: "blur(6px)",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: "0 12px 30px rgba(0,0,0,0.4)",
                  },
                }}
              >
                {/* Clickable Area */}
                <CardActionArea
                  component="a"
                  href={team.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <CardMedia
                    component="img"
                    height="180"
                    image={team.logo}
                    alt={team.name}
                    sx={{
                      objectFit: "contain",
                      backgroundColor: "#fff",
                      padding: "10px",
                    }}
                  />
                  <CardContent>
                    <Typography
                      variant="h6"
                      align="center"
                      sx={{
                        fontWeight: "600",
                        color: "#fff",
                        textShadow: "1px 1px 3px rgba(0,0,0,0.4)",
                      }}
                    >
                      {team.name}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default TeamPage;
