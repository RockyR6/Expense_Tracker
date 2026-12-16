<aside
  className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-gray-200 bg-white p-5 transition-transform dark:border-gray-800 dark:bg-gray-900 lg:static lg:translate-x-0 ${
    open ? "translate-x-0" : "-translate-x-full"
  }`}
>
  <div className="mb-10 flex items-center gap-3">
    <div className="rounded-xl bg-emerald-500 p-2.5 text-white">
      <Wallet size={23} />
    </div>
    <h1 className="text-xl font-bold text-gray-900 dark:text-white">
      SpendWise
    </h1>
    <button onClick={close} className="ml-auto dark:text-gray-300 lg:hidden">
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
          close?.();
        }}
        className={`flex w-full items-center cursor-pointer gap-3 rounded-xl px-4 py-3 text-sm font-medium ${
          activePage === name
            ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400"
            : "text-gray-500 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800"
        }`}
      >
        <Icon size={19} />
        {name}
      </button>
    ))}
  </nav>
</aside>
