import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#477C70",
    },
    secondary: {
      main: "#A5BFAE",
    },
    background: {
      default: "#F8FAF9",
      paper: "#FFFFFF",
    },
  },

  typography: {
    fontFamily: "Arial, sans-serif",
    h1: {
      fontWeight: 700,
    },
    h2: {
      fontWeight: 600,
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 10,
  },
});

export default theme;