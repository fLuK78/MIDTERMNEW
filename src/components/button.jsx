import React from 'react'

const Button = (props) => {
  return (
    <>
        <a href="" className='px-8 py-4 bg-auto text-black font-semibold rounded-full hover:bg-amber-400 transition'>
            {props.nameButton}
        </a>
    </>
  )
}

export default Button