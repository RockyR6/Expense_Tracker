import { ArrowLeftRight, ChartPie, LayoutDashboardIcon, Wallet, X } from 'lucide-react'
import React from 'react'

const Sidebar = ({activePage, setActivePage, open, close}) => {
    const menuItems = [
            {name: "Dashboard", icon: LayoutDashboardIcon},
            {name: "Transactions", icon: ArrowLeftRight},
            {name: "Analytics", icon: ChartPie}
        ]

  return (
    <>
    {open && (
        <div className='fixed inset-0 z-40 bg-black/40 lg:hidden' onClick={close}/>
    )}
    <aside className={`fixed inset-y-0 left-0 flex w-64 flex-col border-r bg-white p-5 transition-transform lg:static lg:translate-x-0${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className='mb-10 flex items-center gap-3'>
            <div className='rounded-xl bg-emerald-500 p-2.5 text-white'>
                <Wallet size={23}/>
            </div>
            <h1 className='text-xl font-bold text-gray-900'>SpendWise</h1>
            <button onClick={close} className='ml-auto lg:hidden'>
                <X size={20}/>
            </button>
        </div>
        <p className='mb-3 text-xs font-semibold uppercase text-gray-400'>Menu</p>

        <nav className='flex-1 space-y-2'>
            {menuItems.map(({name, icon: Icon}) => (
                <button key={name}
                onClick={() => {
                    setActivePage(name);
                    close()
                }}
                className={`flex w-full items-center cursor-pointer gap-3 rounded-xl px-4 py-3 text-sm font-medium${activePage === name ? "bg-emerald-50 text-emerald-600" : "text-gray-500 hover:bg-gray-50"}`}
                >
                    <Icon size={19}/>
                    {name}
                </button>
            ))}
        </nav>
    </aside>
     {/* <div>
        <div className='flex items-center justify-between gap-4'>
            <Wallet className='bg-green-400 text-amber-50 rounded p-0.5' size={30}/>
            SpendWise
        </div>
        <div>
            <span className='text-gray-400 text-sm'>Menu</span>
            <div className='text-gray-600 '>
            <div className='flex flex-col p-2 hover:bg-green-400 cursor-pointer rounded-lg gap-3'>
            <div className='flex justify-between'><LayoutDashboardIcon/><p className=''>Dashboard </p> </div>
            <div className='flex justify-between'><ArrowLeftRight/><p className=''>Transactions</p></div>
            <div className='flex justify-between'><ChartPie/><p className=''>Analytics</p></div>
            </div>
            </div>
        </div>
     </div>  */}
    </>
  )
}

export default Sidebar
