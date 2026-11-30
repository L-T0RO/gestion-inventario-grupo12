# Frontend — Sistema de Gestión de Inventario (Grupo 12)

Aplicación web cliente desarrollada en **React + Vite** para centralizar, controlar y auditar el stock de mercadería, rubros/categorías, movimientos de ingreso/egreso y alertas de stock mínimo.

---

## Tecnologías utilizadas

- **React 18** (`react`, `react-dom`)
- **React Router DOM v6** (navegación SPA y protección de rutas por perfil)
- **Vite 5** (`@vitejs/plugin-react` para compilación y entorno de desarrollo)
- **ESLint** (`eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

---

## Requisitos previos

- **Node.js** v18 o superior
- **npm** v9 o superior

---

## Instalación y ejecución local

1. Ubicarse dentro de la carpeta `frontend`:
   ```bash
   cd frontend
   ```

2. Instalar las dependencias del proyecto:
   ```bash
   npm install
   ```

3. Configurar las variables de entorno locales copiando `sample.env` hacia `.env` (el archivo `.env` está excluido del repositorio mediante `.gitignore`):
   ```bash
   cp sample.env .env
   ```

4. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   La aplicación quedará disponible en `http://localhost:5173`.

---

## Variables de entorno (`sample.env`)

| Variable | Descripción | Valor por defecto |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | URL base de la API REST del Backend | `http://localhost:3000/api/v1` |
| `VITE_USE_MOCK` | `true` ejecuta el prototipo con datos simulados en `localStorage`; `false` conecta con la API real | `true` |
| `VITE_APP_NAME` | Nombre institucional mostrado en el encabezado del sistema | `Gestión de Inventario - Grupo 12` |

---

## Scripts disponibles

- `npm run dev`: levanta el servidor local de desarrollo con Vite.
- `npm run build`: genera la compilación optimizada para producción en la carpeta `dist/`.
- `npm run preview`: previsualiza localmente la build de producción.
- `npm run lint`: ejecuta ESLint sobre `.js` y `.jsx` con tolerancia cero a advertencias (`--max-warnings 0`).

---

## Usuarios de prueba y control de permisos

El sistema implementa navegación y visibilidad restringida según los tres perfiles definidos en la propuesta técnica:

| Perfil / Rol | Correo electrónico | Contraseña | Alcance en el sistema |
| :--- | :--- | :--- | :--- |
| **Administrador / Gerente** | `admin@inventario.com` | `Admin123!` | Acceso total: Dashboard, Stock/Inventario, Movimientos/Alertas, Categorías y Panel de Usuarios/Permisos. |
| **Operario / Depósito** | `operario@inventario.com` | `Operario123!` | Acceso a Dashboard, consulta/gestión de Stock e Inventario y registro de Movimientos (entradas/salidas). |
| **Vendedor** | `vendedor@inventario.com` | `Vendedor123!` | Acceso a Dashboard y consulta de Stock/Catálogo disponible en tiempo real. |

---

## Estructura del proyecto (`frontend/`)

```text
frontend/
├── index.html                  # Documento HTML raíz
├── package.json                # Dependencias y scripts de Vite / ESLint
├── sample.env                  # Plantilla de variables de entorno
├── vite.config.js              # Configuración de Vite con plugin de React
├── .eslintrc.cjs               # Reglas de estandarización de código (Linter)
└── src/
    ├── main.jsx                # Punto de entrada de la aplicación React
    ├── App.jsx                 # Definición de rutas públicas y protegidas por rol
    ├── index.css               # Estilos globales y clases utilitarias base
    ├── components/
    │   ├── layout/             # Header, Footer y SidebarMenu con filtrado por rol
    │   ├── common/             # Componentes compartidos (DataTable, PaginationBar, SearchFilterBar, ExportReportButton)
    │   ├── productos/          # Listado, formulario ABM y ficha de detalle de productos
    │   ├── categorias/         # Listado, formulario ABM de categorías y panel de usuarios/permisos
    │   └── movimientos/        # Listado, formulario de ingresos/egresos y alertas de stock bajo
    ├── pages/                  # Vistas principales (Login, Register, ForgotPassword, Profile, DashboardHome, Productos, CategoriasAdmin, Movimientos)
    ├── services/               # Cliente HTTP unificado (httpClient.js) y servicios de dominio (auth, productos, categorias, movimientos)
    ├── mocks/                  # Datos simulados para operación independiente del prototipo
    ├── styles/                 # Hojas de estilo específicas por vista y componente
    └── types/                  # Contratos de respuesta HTTP unificada y constantes de entidades
```

---

## Funcionalidades implementadas por módulo

- **Acceso, Perfil y Dashboard (Máximo Martinez Moraes — Legajo `22331`):**
  - Simulación de inicio de sesión con accesos rápidos por perfil, registro de usuarios, recuperación de contraseña y edición de perfil.
  - Panel principal (`DashboardHomePage`) con métricas generales, accesos rápidos según rol y vista previa de alertas de stock bajo.
- **Categorías y Administración (Máximo Martinez Moraes — Legajo `22331`):**
  - Listado paginado, ordenable y filtrable por código, nombre, ubicación y estado (`Activas` / `Inactivas`).
  - Vista de detalle y edición al seleccionar un registro, alta/baja de rubros, exportación de reportes en `PDF` y `XLSX`, y administración de roles/usuarios.
- **Stock e Inventario — Productos (Lucas Rojas — Legajo `22269`):**
  - Catálogo de productos con búsqueda, filtro de stock bajo, ordenamiento, paginado, ficha técnica, ABM y exportación en `PDF` y `XLSX`.
- **Movimientos y Auditoría (Tiago de Rosa Cajarabilla — Legajo `22850`):**
  - Registro de ingresos y egresos con usuario responsable, fecha y hora, historial filtrable, alertas visuales de stock mínimo, componentes comunes de tabla/paginado/búsqueda y exportación de reportes.

---

## Despliegue y conexión con Backend

Para conectar el frontend desplegado con la API en producción (Render):
1. Configurar `VITE_API_BASE_URL` apuntando a la URL pública del backend (ej. `https://<servicio-backend>.onrender.com/api/v1`).
2. Establecer `VITE_USE_MOCK=false`.
3. Verificar que el origen del frontend esté habilitado en la configuración de `CORS` del backend.