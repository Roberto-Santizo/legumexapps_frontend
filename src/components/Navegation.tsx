import {
  HomeIcon,
  UserCog,
  User,
  UserCheck,
  BookCheck,
  BookXIcon,
  ListCheck,
  Map,
  Warehouse,
  FileSpreadsheet,
  Truck,
  Users,
  AlarmClockPlus,
  BookOpenCheck,
  ChartBarIncreasing,
  ChartLine,
  ChartNoAxesCombined,
  FileUser, Box, ClipboardPaste,
  ChartPie,
  Apple,
  Book,
  AppleIcon
} from "lucide-react";
import { usePermissions } from "@/hooks/usePermissions";
import NavLinkComponent from "./utilities-components/NavLinkComponent";
import { PRODUCCION_HABILITADA } from "@/config/features";

export default function Navegation() {
  const { hasPermission } = usePermissions();

  return (
    <div className="space-y-1.5">
      <NavLinkComponent url="/dashboard" text="Dashboard">
        <HomeIcon />
      </NavLinkComponent>

      {hasPermission("admin") && (
        <>
          <NavLinkComponent url="/usuarios" text="Usuarios">
            <User />
          </NavLinkComponent>

          <NavLinkComponent url="/roles" text="Roles">
            <UserCog />
          </NavLinkComponent>

          <NavLinkComponent url="/permisos" text="Permisos">
            <UserCheck />
          </NavLinkComponent>
        </>
      )}

      {hasPermission("see plan semanal finca") && (
        <>
          <NavLinkComponent url="/planes-semanales" text="Planes Semanales Finca">
            <BookCheck />
          </NavLinkComponent>

          <NavLinkComponent url="/planificador-fincas" text="Plan de Siembras">
            <ChartPie />
          </NavLinkComponent>
        </>
      )}

      {hasPermission('create lote checklist') && (
        <NavLinkComponent url="/lotes" text="Lotes">
          <Map />
        </NavLinkComponent>
      )}

      {hasPermission("administrate fincas") && (
        <>
          <NavLinkComponent url="/maestro-tareas-fincas" text="Maestro de Tareas">
            <Book />
          </NavLinkComponent>

          <NavLinkComponent url="/cultivos" text="Cultivos">
            <AppleIcon />
          </NavLinkComponent>

          <NavLinkComponent url="/tareas" text="Tareas Generales">
            <ListCheck />
          </NavLinkComponent>

          <NavLinkComponent url="/cdps" text="Control Plantación">
            <BookXIcon />
          </NavLinkComponent>

          <NavLinkComponent url="/insumos" text="Insumos">
            <Warehouse />
          </NavLinkComponent>
        </>
      )}



      {hasPermission("see boleta rmp") && (
        <NavLinkComponent url="/rmp" text="Boleta Materia Prima">
          <FileSpreadsheet />
        </NavLinkComponent>
      )}

      {hasPermission("see boleta transport") && (
        <NavLinkComponent
          url="/transporte-boleta"
          text="Inspección de Transporte"
        >
          <Truck />
        </NavLinkComponent>
      )}

      {hasPermission("administrate products") && (
        <NavLinkComponent url="/productos" text="Productos y Variedades">
          <ChartBarIncreasing />
        </NavLinkComponent>
      )}

      {hasPermission("create producers") && (
        <NavLinkComponent url="/productores" text="Productores">
          <User />
        </NavLinkComponent>
      )}

      {hasPermission('create productor cdp') && (
        <NavLinkComponent url="/productor-cdps" text="CDPS Productores">
          <BookXIcon />
        </NavLinkComponent>
      )}

      {hasPermission('create finca') && (
        <NavLinkComponent url="/fincas" text="Fincas">
          <HomeIcon />
        </NavLinkComponent>
      )}

      {hasPermission("create carriers") && (
        <NavLinkComponent url="/transportistas" text="Transportistas">
          <Users />
        </NavLinkComponent>
      )}

      {PRODUCCION_HABILITADA && hasPermission("see plans production") && (
        <NavLinkComponent
          url="/planes-produccion"
          text="Plan Semanal Producción"
        >
          <BookOpenCheck />
        </NavLinkComponent>
      )}

      {PRODUCCION_HABILITADA && hasPermission('see draft planification') && (
        <NavLinkComponent url="/planificador-produccion" text="Planificador Producción">
          <ChartPie />
        </NavLinkComponent>
      )}

      {PRODUCCION_HABILITADA && hasPermission("administrate production performances") && (
        <>
          <NavLinkComponent url="/lineas-skus" text="Lineas & SKUS">
            <ChartLine />
          </NavLinkComponent>

          <NavLinkComponent url="/lineas" text="Lineas">
            <Users />
          </NavLinkComponent>

          <NavLinkComponent url="/tiempos-muertos" text="Tiempos Muertos">
            <AlarmClockPlus />
          </NavLinkComponent>
        </>
      )}

      {PRODUCCION_HABILITADA && hasPermission('see skus') && (
        <NavLinkComponent url="/skus" text="Sku's">
          <ChartBarIncreasing />
        </NavLinkComponent>

      )}

      {PRODUCCION_HABILITADA && hasPermission("see daily production graphics") && (
        <NavLinkComponent url="/graficas-diarias" text="Gráficas Diarias">
          <ChartNoAxesCombined />
        </NavLinkComponent>
      )}

      {hasPermission('create mp transactions') && (
        <>
          <NavLinkComponent url="/material-empaque" text="Items Material Empaque">
            <Box />
          </NavLinkComponent>

          <NavLinkComponent url="/material-empaque-transacciones" text="Transacciones Material Empaque">
            <ClipboardPaste />
          </NavLinkComponent>
        </>
      )}

      {hasPermission("permission employee") && (
        <NavLinkComponent url="/permisos-empleados" text="Permisos Empleados">
          <FileUser />
        </NavLinkComponent>
      )}

      {PRODUCCION_HABILITADA && hasPermission('see raw material items') && (
        <NavLinkComponent url="/materia-prima" text="Materia Prima">
          <Apple />
        </NavLinkComponent>
      )}
    </div>
  );
}
