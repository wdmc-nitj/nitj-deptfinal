import React from 'react'

function Heading({name}) {
  return (
    // <div className='absolute font-medium leading-wider tracking-wide truncate -mt-[76px] pt-1 pb-2 px-4 bg-[rgba(0,105,140,1)] text-[#fff] shadow-lg rounded-3xl text-lg sm:text-2xl'>{name}</div>
    <div className='absolute left-1/2 -translate-x-1/2 font-medium leading-wider tracking-wide truncate -mt-[76px] pt-1 pb-2 px-4 bg-[rgba(0,105,140,1)] text-[#fff] shadow-lg rounded-3xl text-lg sm:text-2xl text-center'>
      {name}
    </div>
  )
}

export default Heading
