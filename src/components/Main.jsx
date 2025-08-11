import React from 'react'
import Button from './Button'

const Main = () => {
    return (
        <main className="relative w-full h-screen">
            {/* Background Image */}
            <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1754732494172-5c1d2db8230c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0fHx8ZW58MHx8fHx8')] bg-cover bg-center"></div>

            {/* White Overlay */}
            <div className="absolute inset-0 bg-white opacity-70"></div>

            {/* Text Content */}
            <div className="absolute inset-0 flex items-center mt-10">
                <div className="max-w-3xl px-8 md:px-16">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                        Write Smarter with
                    </h2>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-blue-900 leading-tight">
                        AI-Powered Content
                    </h2>
                    <p className="my-4 text-lg text-gray-700">
                        Transform your writing process with IntelliWrite's advanced AI technology.
                        Create compelling content, overcome writer's block, and boost your productivity by 10x.
                    </p>
                    <div className="flex gap-3">
                        <Button>Wright for free</Button>
                        <Button>Watch Demo</Button>
                    </div>
                </div>


            </div>
        </main>
    )
}

export default Main