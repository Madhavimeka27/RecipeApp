import React, { useState } from "react";
import {Container,Card,CardMedia,CardContent,Typography,Button,Collapse,Box,Rating,} from "@mui/material";

function Home() {
  const [openIndex, setOpenIndex] = useState(null);
  const [ratings, setRatings] = useState([4, 5]);

  const recipes = [
    {
      name: "Veg Pizza 🍕",
      image: "/veg pizza.jpg",
      description:
        "Delicious homemade pizza loaded with vegetables and cheese.",
      steps: [
        "Preheat oven to 200°C.",
        "Spread pizza sauce.",
        "Add vegetables & cheese.",
        "Bake 15-20 mins.",
        "Serve hot.",
      ],
    },
    {
      name: "White Sauce Pasta 🍝",
      image: "/White-Sauce-Pasta-1.jpg",
      description: "Creamy white sauce pasta with herbs and cheese.",
      steps: [
        "Boil pasta.",
        "Prepare white sauce.",
        "Mix pasta & sauce.",
        "Add herbs & cheese.",
        "Serve warm.",
      ],
    },
  ];

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleRatingChange = (index, newValue) => {
    const newRatings = [...ratings];
    newRatings[index] = newValue;
    setRatings(newRatings);
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Typography variant="h5" align="center" fontWeight="bold" gutterBottom>
        🍽️ My Recipes
      </Typography>

      {recipes.map((recipe, index) => (
        <Card
          key={index}
          sx={{
            mb: 4,
            borderRadius: 3,
            boxShadow: 4,
          }}
        >
          <CardMedia
            component="img"
            height="180"
            image={recipe.image}
            alt={recipe.name}
          />

          <CardContent>
            <Typography variant="h6" fontWeight="bold">
              {recipe.name}
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              {recipe.description}
            </Typography>

            <Box sx={{ mt: 2 }}>
              <Rating
                value={ratings[index]}
                onChange={(event, newValue) =>
                  handleRatingChange(index, newValue)
                }
              />
            </Box>

            <Box sx={{ mt: 2 }}>
              <Button
                variant="contained"
                fullWidth
                onClick={() => handleToggle(index)}
              >
                {openIndex === index
                  ? "Hide Instructions"
                  : "Show Instructions"}
              </Button>
            </Box>

            <Collapse in={openIndex === index}>
              <Box sx={{ mt: 2 }}>
                {recipe.steps.map((step, i) => (
                  <Typography key={i} variant="body2">
                    {i + 1}. {step}
                  </Typography>
                ))}
              </Box>
            </Collapse>
          </CardContent>
        </Card>
      ))}
    </Container>
  );
}

export default Home;
