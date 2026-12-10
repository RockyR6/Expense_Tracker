import { useState } from "react";
import {
  Wallet,
  LayoutDashboard,
  ArrowLeftRight,
  ChartPie,
  Settings,
  Plus,
  Menu,
  X,
  TrendingUp,
  TrendingDown,
  Coffee,
  ShoppingBag,
  Car,
  Utensils,
} from "lucide-react";

const initialTransactions = [
  {
    id: 1,
    title: "Grocery Shopping",
    category: "Food",
    date: "2026-12-06",
    amount: 2450,
    type: "expense",
    icon: "food",
  },
  {
    id: 2,
    title: "Monthly Salary",
    category: "Salary",
    date: "2026-12-05",
    amount: 45000,
    type: "income",
    icon: "salary",
  },
  {
    id: 3,
    title: "Netflix Subscription",
    category: "Entertainment",
    date: "2026-12-04",
    amount: 499,
    type: "expense",
    icon: "shopping",
  },
  {
    id: 4,
    title: "Petrol",
    category: "Transport",
    date: "2026-12-03",
    amount: 1500,
    type: "expense",
    icon: "car",
  },
];

const formatMoney = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

// Sidebar
function Sidebar({ activePage, setActivePage, open, close }) {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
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
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-gray-200 bg-white p-5 transition-transform lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-10 flex items-center gap-3">
          <div className="rounded-xl bg-emerald-500 p-2.5 text-white">
            <Wallet size={23} />
          </div>
          <h1 className="text-xl font-bold text-gray-900">SpendWise</h1>

          <button onClick={close} className="ml-auto lg:hidden">
            <X size={20} />
          </button>
        </div>

        <p className="mb-3 text-xs font-semibold uppercase text-gray-400">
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
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${
                activePage === name
                  ? "bg-emerald-50 text-emerald-600"
                  : "text-gray-500 hover:bg-gray-50"
              }`}
            >
              <Icon size={19} />
              {name}
            </button>
          ))}
        </nav>

        <button
          onClick={() => setActivePage("Settings")}
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-500 hover:bg-gray-50"
        >
          <Settings size={19} />
          Settings
        </button>
      </aside>
    </>
  );
}

// Header
function Header({ onAdd, onMenu, activePage }) {
  return (
    <header className="flex items-center justify-between border-b border-gray-200 bg-white px-5 py-5 sm:px-8">
      <div className="flex items-center gap-3">
        <button onClick={onMenu} className="lg:hidden">
          <Menu size={22} />
        </button>

        <div>
          <h2 className="text-xl font-bold text-gray-900">{activePage}</h2>
          <p className="text-sm text-gray-400">Manage your personal finances</p>
        </div>
      </div>

      <button
        onClick={onAdd}
        className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
      >
        <Plus size={18} />
        <span className="hidden sm:inline">Add Transaction</span>
        <span className="sm:hidden">Add</span>
      </button>
    </header>
  );
}

// Summary cards
function SummaryCards({ transactions }) {
  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const expenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const cards = [
    {
      title: "Total Balance",
      amount: formatMoney(income - expenses),
      icon: Wallet,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Total Income",
      amount: formatMoney(income),
      icon: TrendingUp,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Total Expenses",
      amount: formatMoney(expenses),
      icon: TrendingDown,
      color: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {cards.map(({ title, amount, icon: Icon, color }) => (
        <div
          key={title}
          className="rounded-2xl border border-gray-200 bg-white p-5"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">{title}</p>
            <div className={`rounded-xl p-3 ${color}`}>
              <Icon size={20} />
            </div>
          </div>

          <h3 className="mt-5 text-2xl font-bold text-gray-900">{amount}</h3>
        </div>
      ))}
    </div>
  );
}

// Recent transactions
function RecentTransactions({ transactions }) {
  const icons = {
    food: Utensils,
    salary: Wallet,
    shopping: ShoppingBag,
    car: Car,
  };

  return (
    <section className="mt-6 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-900">Recent Transactions</h3>
        <p className="mt-1 text-sm text-gray-400">
          Your latest income and expenses
        </p>
      </div>

      <div className="space-y-5">
        {transactions.length === 0 ? (
          <p className="py-8 text-center text-sm text-gray-400">
            No transactions yet. Add your first transaction!
          </p>
        ) : (
          transactions.slice(0, 5).map((item) => {
            const Icon = icons[item.icon] || Coffee;

            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="rounded-xl bg-gray-100 p-3 text-gray-600">
                    <Icon size={19} />
                  </div>

                  <div className="min-w-0">
                    <h4 className="truncate text-sm font-semibold text-gray-800">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs text-gray-400">
                      {item.category} · {item.date}
                    </p>
                  </div>
                </div>

                <p
                  className={`shrink-0 text-sm font-semibold ${
                    item.type === "income"
                      ? "text-emerald-600"
                      : "text-gray-800"
                  }`}
                >
                  {item.type === "income" ? "+" : "-"}
                  {formatMoney(item.amount)}
                </p>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}

// Add transaction modal
function AddTransactionModal({ open, onClose, onAdd }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [type, setType] = useState("expense");

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || Number(amount) <= 0) return;

    onAdd({
      id: Date.now(),
      title: title.trim(),
      amount: Number(amount),
      category,
      type,
      date: new Date().toISOString().slice(0, 10),
      icon:
        category === "Food"
          ? "food"
          : category === "Transport"
            ? "car"
            : category === "Shopping"
              ? "shopping"
              : "salary",
    });

    setTitle("");
    setAmount("");
    setCategory("Food");
    setType("expense");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900">Add Transaction</h3>
          <button onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-2 rounded-xl bg-gray-100 p-1">
            {["expense", "income"].map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setType(value)}
                className={`rounded-lg py-2 text-sm font-semibold capitalize ${
                  type === value
                    ? "bg-white text-emerald-600 shadow-sm"
                    : "text-gray-500"
                }`}
              >
                {value}
              </button>
            ))}
          </div>

          <input
            required
            placeholder="Transaction title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
          />

          <input
            required
            type="number"
            min="1"
            placeholder="Amount (₹)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
          >
            {[
              "Food",
              "Shopping",
              "Transport",
              "Housing",
              "Entertainment",
              "Salary",
              "Other",
            ].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <button
            type="submit"
            className="w-full rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Save Transaction
          </button>
        </form>
      </div>
    </div>
  );
}

// Main App
export default function App() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [activePage, setActivePage] = useState("Dashboard");
  const [modalOpen, setModalOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleAddTransaction = (transaction) => {
    setTransactions((prev) => [transaction, ...prev]);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        open={sidebarOpen}
        close={() => setSidebarOpen(false)}
      />

      <div className="min-w-0 flex-1">
        <Header
          activePage={activePage}
          onAdd={() => setModalOpen(true)}
          onMenu={() => setSidebarOpen(true)}
        />

        <main className="mx-auto max-w-7xl p-5 sm:p-8">
          {activePage === "Dashboard" ? (
            <>
              <div className="mb-6">
                <h2 className="text-lg font-bold text-gray-900">Overview</h2>
                <p className="mt-1 text-sm text-gray-400">
                  Here's your financial summary.
                </p>
              </div>

              <SummaryCards transactions={transactions} />

              <RecentTransactions transactions={transactions} />
            </>
          ) : activePage === "Transactions" ? (
            <RecentTransactions transactions={transactions} />
          ) : (
            <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
              <h3 className="font-semibold text-gray-800">{activePage}</h3>
              <p className="mt-2 text-sm text-gray-400">Coming soon!</p>
            </div>
          )}
        </main>
      </div>

      <AddTransactionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={handleAddTransaction}
      />
    </div>
  );
}
