import React from "react";
import Carousel from "../../Carousel/Carousel";

const Reviews = () => {
    return (
        <section className="py-16 bg-blue-50">
            {/* Heading Section */}
            <div className="max-w-4xl mx-auto text-center px-4">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                    Loved by Content Creators Worldwide
                </h2>
                <p className="mt-4 text-lg text-gray-700">
                    Join thousands of satisfied users who have transformed their writing
                    process with IntelliWrite.
                </p>
            </div>

            {/* Carousel Section */}
            <div className="flex justify-center items-center w-full h-full mt-10">
                <Carousel />

            </div>
        </section >
    );
};

export default Reviews;
