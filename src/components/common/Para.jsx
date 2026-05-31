import React from 'react'

const Para = ({para, vari}) => {
    const variants = {
        pri: "text-[16px] text-lavender-gray mt-2",
        sec: "text-[14px] text-dark-gray"
    }
  return (
    <p className={`font-normal leading-[160%] ${variants[vari]}`}>{para}</p>
  )
}

export default Para