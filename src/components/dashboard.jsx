import * as React from "react";
import {
  Box,
  CssBaseline,
  Drawer,
  IconButton,
  Typography,
  Stack,
  FormControl,
  Select,
  MenuItem,
  TextField,
  Divider,
  List,
  ListItem,
  ListItemText,
  AppBar,
  Toolbar,
  Container,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Link } from "react-router-dom";

const drawerWidth = 260;

export default function Dashboard({ 
  sortOrder, 
  setSortOrder, 
  limit, 
  setLimit 
}) {
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = () => {
    setOpen(!open);
  };

  const drawer = (
    <Box sx={{ width: drawerWidth, p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Filtros
      </Typography>
      <Stack spacing={2}>
        {/* Controles de orden asc/desc */}
        <Stack spacing={1} direction="row">
          <Typography variant="subtitle2">Ordenar:</Typography>
          <IconButton
            color={sortOrder === "desc" ? "primary" : "default"}
            onClick={() => setSortOrder("desc")}
          >
            ↓
          </IconButton>
          <IconButton
            color={sortOrder === "asc" ? "primary" : "default"}
            onClick={() => setSortOrder("asc")}
          >
            ↑
          </IconButton>
        </Stack>

        {/* Control de límite */}
        <Stack spacing={1}>
          <Typography variant="subtitle2">Mostrar cantidad</Typography>
          <TextField
            type="number"
            size="small"
            label="Cantidad"
            value={limit}
            onChange={(e) => {
              const v =
                e.target.value === ""
                  ? 0
                  : Math.max(0, Number(e.target.value));
              setLimit(v);
            }}
            inputProps={{ min: 0 }}
            sx={{ width: 140 }}
            helperText="0 = mostrar todo"
          />
        </Stack>
      </Stack>

      {/* Puedes agregar más filtros o enlaces aquí */}
    </Box>
  );

  return (
    <>
      {/* Botón para abrir/cerrar Drawer */}
      <IconButton
        onClick={toggleDrawer}
        sx={{
          position: "fixed",
          right: 16,
          top: 80,
          zIndex: 1200,
          bgcolor: "background.paper",
          boxShadow: 1,
          "&:hover": {
            bgcolor: "background.paper",
          },
        }}
      >
        <MenuIcon />
      </IconButton>

      {/* Drawer lateral derecho */}
      <Drawer
        anchor="right"
        open={open}
        onClose={toggleDrawer}
        sx={{
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            marginTop: "64px",
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
}
