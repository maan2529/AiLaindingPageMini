import React from 'react'

const Card = ({ item }) => {
    return (
        <div className="max-w-sm mx-auto bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 p-6">
            <h3 className="text-xl font-semibold text-gray-900">
                {item.title}
            </h3>
            <p className="mt-3 text-gray-600">
                {item.description}
            </p>
        </div>
    )
}

export default Card