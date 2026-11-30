import { Router } from "express";
import authRoutes from "./auth.routes.js";
import categoriasRoutes from "./categorias.routes.js";
import productosRoutes from "./productos.routes.js";
import movimientosRoutes from "./movimientos.routes.js";

const router = Router();

router.get("/health", (req, res) => {
  res.success(
    { status: "UP", timestamp: new Date().toISOString() },
    "API Prototipo Grupo 12 en funcionamiento"
  );
});

router.get("/", (req, res) => {
  res.success(
    { endpoints: ["/health", "/auth", "/categorias", "/productos", "/movimientos"] },
    "API Gestión de Inventario - Grupo 12"
  );
});

router.use("/auth", authRoutes);
router.use("/categorias", categoriasRoutes);
router.use("/productos", productosRoutes);
router.use("/movimientos", movimientosRoutes);

export default router;