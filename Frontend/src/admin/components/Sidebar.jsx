import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  LayoutDashboard,
  Package,
  PackagePlus,
  ShoppingCart,
  Users,
  Warehouse,
  LogOut,
  ShoppingBag,
} from "lucide-react";

const Sidebar = () => {
  const menuItems = [
    { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
    { name: "Products", path: "/admin/products", icon: Package },
    { name: "Add Products", path: "/admin/addproducts", icon: PackagePlus },
    { name: "Orders", path: "/admin/orders", icon: ShoppingCart },
    { name: "Customers", path: "/admin/customers", icon: Users },
    { name: "Inventory", path: "/admin/inventory", icon: Warehouse },
  ];

  const navigate = useNavigate();

  const onClickHandler = async () => {
    try {
      const URL = "http://localhost:8000/api/v1/user/logout-user";

      await axios.get(URL, {
        withCredentials: true,
      });
      alert("Logout Successfully");
      navigate("/");
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <aside className="fixed top-0 left-0 z-40 w-64 h-screen bg-[#0D0D0D] border-r border-white/10 flex flex-col overflow-hidden">
      {/* Logo */}
      <div className="h-20 shrink-0 flex items-center gap-3 px-6 border-b border-white/10">
        <ShoppingBag size={27} className="text-[#D4AF62]" />

        <h1 className="text-2xl font-bold text-white">
          Shop<span className="text-[#D4AF62]">ORA</span>
        </h1>
      </div>

      {/* Admin Profile */}
      <div className="shrink-0 px-5 py-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-[#D4AF62]/20 flex items-center justify-center">
            <Users className="text-[#D4AF62]" size={22} />
          </div>

          <div>
            <h3 className="text-white font-semibold text-sm">Admin Panel</h3>
            <p className="text-gray-500 text-xs">Administrator</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 overflow-y-auto">
        <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest px-3 mb-4">
          Main Menu
        </p>

        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/admin"}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-[#D4AF62] text-black shadow-lg shadow-[#D4AF62]/10"
                      : "text-gray-400 hover:bg-white/5 hover:text-[#D4AF62]"
                  }`
                }
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Logout */}
      <div className="shrink-0 p-4 border-t border-white/10">
        <button
          type="button"
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all duration-300"
          onClick={onClickHandler}
        >
          <LogOut size={19} />
          Logout
        </button>

        <p className="text-gray-600 text-xs text-center mt-4">
          © 2026 ShopORA Admin
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
