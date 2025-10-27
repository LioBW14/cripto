import * as React from "react";
import { Box, Drawer, IconButton, Typography, Stack, TextField } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";

const drawerWidth = 260;

export default function Dashboard({ sortOrder, setSortOrder, limit, setLimit }) {
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = () => {
    setOpen((prev) => !prev);
  };

  const drawer = (
    <Box sx={{ width: drawerWidth, p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Filtros
      </Typography>
      <Stack spacing={2}>
        <Stack spacing={1} direction="row" alignItems="center">
          {/* Controles de orden asc/desc */}
          <Typography variant="subtitle2">Ordenar:</Typography>
          <IconButton
            color={sortOrder === "desc" ? "primary" : "default"}
            onClick={() => setSortOrder("desc")}
            aria-label="Orden descendente"
          >
            <ArrowDownwardIcon fontSize="small" />
          </IconButton>
          <IconButton
            color={sortOrder === "asc" ? "primary" : "default"}
            onClick={() => setSortOrder("asc")}
            aria-label="Orden ascendente"
          >
            <ArrowUpwardIcon fontSize="small" />
          </IconButton>
        </Stack>

        {/* Control de limite */}
        <Stack spacing={1}>
          <Typography variant="subtitle2">Mostrar cantidad</Typography>
          <TextField
            type="number"
            size="small"
            label="Cantidad"
            value={limit}
            onChange={(event) => {
              const { value } = event.target;
              const parsed = value === "" ? 0 : Math.max(0, Number(value));
              setLimit(parsed);
            }}
            inputProps={{ min: 0 }}
            sx={{ width: 140 }}
            helperText="0 = mostrar todo"
          />
        </Stack>
      </Stack>

      {/* Puedes agregar mas filtros o enlaces aqui */}
    </Box>
  );

  return (
    <>
      {/* Boton para abrir/cerrar Drawer */}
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
        aria-label={open ? "Cerrar filtros" : "Abrir filtros"}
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




