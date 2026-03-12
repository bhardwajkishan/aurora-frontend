import { useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Calendar,
  ListTodo,
  BarChart3,
  Users,
  LogIn
} from "lucide-react";

export default function Sidebar() {

  const navigate = useNavigate();
  const location = useLocation();

  const menu = [
    { path: "/", label: "Dashboard", icon: LayoutDashboard },
    { path: "/tasks", label: "Tasks", icon: ListTodo },
    { path: "/calendar", label: "Calendar", icon: Calendar },
    { path: "/analytics", label: "Analytics", icon: BarChart3 },
    { path: "/team", label: "Team", icon: Users },
    { path: "/signin", label: "Signin", icon: LogIn }
  ];

  return (
    <div className="w-60 bg-gray-50 dark:bg-gray-800 border-r p-5 transition-colors duration-300">

      <h2 className="text-green-700 dark:text-green-400 font-semibold mb-6 text-lg">
        Aurora
      </h2>

      <ul className="space-y-2">

        {menu.map((item) => {

          const Icon = item.icon;

          return (
            <li
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex items-center gap-3 p-2.5 rounded-lg cursor-pointer transition
              ${location.pathname === item.path
                ? "bg-green-600 text-white"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              <Icon size={18} />
              {item.label}
            </li>
          );
        })}

      </ul>

    </div>
  );
}