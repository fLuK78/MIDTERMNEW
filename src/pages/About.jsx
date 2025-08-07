import React from 'react'

const About = () => {
    return (
        <section className='bg-white flex items-center justify-center my-6 py-10'>
            <div className='bg-white border-4 border-yellow-800 rounded-lg shadow-md max-w-lg p-8 text-center'>
                <h2 className='text-black mb-3 text-2xl font-bold'>About us</h2>
                <p className='text-gray-600 text-sm'>
                    We're a website for travelers passionate about fresh seafood from all over Thailand. Explore must-see attractions, restaurants, and seafood recipes.
                </p>
                <p className='text-gray-800 mt-4 font-bold'>Made By Pakawat Suwannakerd</p>
            </div>
        </section>
    )
}

export default About