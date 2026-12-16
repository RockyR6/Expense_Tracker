import React from 'react'
import {Wallet} from "lucide-react"

const AllTypeMoneyShowCard = () => {
  return (
    <>
      <div className=' m-10 py-5 px-5 bg-white shadow-md rounded-lg dark:bg-gray-800 dark:text-gray-100 dark:shadow-gray-700'>
        <div className='flex justify-between gap-30 dark:*:text-gray-100'>
          <p className='text-mauve-600 text-sm'>Total Money</p>
          <Wallet className='bg-orange-400 rounded-xl p-0.5' size={30}/>
        </div>
        <p className='font-bold pt-2'>₹4444</p>
      </div>
    </>
  )
}

export default AllTypeMoneyShowCard
