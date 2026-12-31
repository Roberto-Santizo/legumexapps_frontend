import { useRole } from "@/hooks/useRole";
import Spinner from "./utilities-components/Spinner";
import GeneralDashboard from "./dashboards/GeneralDashboards";
import AgricolaDashboard from "./dashboards/AgricolaDashboard";
import PersonalCalidadDashboard from "./dashboards/PersonalCalidadDashboard";
import CalidadDashboard from "./dashboards/CalidadDashboard";
import CostosDashboard from "./dashboards/CostosDashboard";
import RecursosDashboard from "./dashboards/RecursosDashboard";
import ProductionDashboard from "./dashboards/ProductionDashboard";
import AgroDashboard from "./dashboards/AgroDashboard";
import { PRODUCCION_HABILITADA } from "@/config/features";

export default function Dashboard() {
  const productionDashboard = PRODUCCION_HABILITADA
    ? <ProductionDashboard />
    : <h1 className="text-center text-xl xl:text-left xl:text-5xl font-bold mb-10">Dashboard</h1>;

  const dashboards = {
    'admin': (<GeneralDashboard />),
    'adminagricola': (<AgricolaDashboard />),
    'alameda': (<AgricolaDashboard />),
    'tehuya': (<AgricolaDashboard />),
    'linda': (<AgricolaDashboard />),
    'auxagricola': (<AgricolaDashboard />),
    'pcalidad': (<PersonalCalidadDashboard />),
    'auxcalidad': (<CalidadDashboard />),
    'admincalidad': (<CalidadDashboard />),
    'pprod': productionDashboard,
    'pcostos': (<CostosDashboard />),
    'auxrrhh': (<RecursosDashboard />),
    'logistics': productionDashboard,
    'gerencia': productionDashboard,
    'adminprod': productionDashboard,
    'audiproceso': productionDashboard,
    'costosuser': productionDashboard,
    'exportuser': productionDashboard,
    'agricola': (<AgroDashboard />),
  };

  const { data: role, isLoading } = useRole();
  if (isLoading) return <Spinner />;
  return (
    <>
      {dashboards[role as keyof typeof dashboards]}
    </>
  );
}
