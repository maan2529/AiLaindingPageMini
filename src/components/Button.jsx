import React from 'react'

const Button = ({ children }) => {
    return (
        <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-md transition-all duration-200">
            {children}
        </button>
    )
}

export default Button