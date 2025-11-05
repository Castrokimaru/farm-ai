
import React , { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter ,RouterProvider} from 'react-router-dom'
import SideBar from './SideBar.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Farms from './pages/Farms.jsx'
import CropsFields from './pages/CropsFields.jsx'
import Livestock from './pages/Livestock.jsx'
import Equipment from './pages/Equipment.jsx'
import LaborResources from './pages/LaborResources.jsx'
import SalesRevenue from './pages/SalesRevenue.jsx'
import IoTDevices from './pages/IotDevices.jsx'
import Irrigation from './pages/Irrigation.jsx'
import Weather from './pages/Weather.jsx'
import ReportsAnalytics from './pages/ReportsAnalytics.jsx'
import Settings from './pages/Settings.jsx' 

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [ 

      {path: "dashboard", element: <Dashboard />},  
      {path: "farms", element: <Farms />},
      {path: "crops-fields", element: <CropsFields />},
      {path: "livestock", element: <Livestock />},
      {path: "equipment", element: <Equipment />},
      {path: "labor-resources", element: <LaborResources />},
      {path: "sales-revenue", element: <SalesRevenue />},
      {path: "iot-devices", element: <IoTDevices />},
      {path: "irrigation", element: <Irrigation />},
      {path: "weather", element: <Weather />},
      {path: "reports-analytics", element: <ReportsAnalytics />},
      {path: "settings", element: <Settings />},
    ],
  },
]);




createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
