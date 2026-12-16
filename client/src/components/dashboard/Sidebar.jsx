import {
  ArrowLeftRight,
  ChartPie,
  LayoutDashboardIcon,
  Wallet,
  X,
} from "lucide-react";
import React from "react";

const Sidebar = ({ activePage, setActivePage, open, close }) => {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboardIcon },
    { name: "Transactions", icon: ArrowLeftRight },
    { name: "Analytics", icon: ChartPie },
  ];

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={close}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 flex w-64 flex-col border-r bg-white p-5 transition-transform lg:static lg:translate-x-0 dark:border-gray-800 dark:bg-gray-900 ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="mb-10 flex items-center gap-3">
          <div className="rounded-xl bg-emerald-500 p-2.5 text-white">
            <Wallet size={23} />
          </div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            SpendWise
          </h1>
          <button
            onClick={close}
            className="ml-auto dark:text-gray-300 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>
        <p className="mb-3 text-xs font-semibold uppercase text-gray-400 dark:text-gray-500">
          Menu
        </p>

        <nav className="flex-1 space-y-2">
          {menuItems.map(({ name, icon: Icon }) => (
            <button
              key={name}
              onClick={() => {
                setActivePage(name);
                close();
              }}
              className={`flex w-full items-center cursor-pointer gap-3 rounded-xl px-4 py-3 text-sm font-medium ${activePage === name ? "bg-emerald-50 text-emerald-600" : "text-gray-500 hover:bg-gray-50"}`}
            >
              <Icon size={19} />
              {name}
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
