import React from 'react'

const Heading = ({heading, vari}) => {
    const variants = {
        pri: "md:text-4xl sm:text-3xl text-[20px] max-sm:pl-[10px] text-black-head max-w-129 w-full max-w-max ",
        sec: "w-full text-[40px] text-white-head",
        dan: "text-[28px] text-black-head my-[30px]"
    }
  return (
    <h2 className={`font-semibold leading-[130%] ${variants[vari]}`}>{heading}</h2>
  )
}

export default Heading