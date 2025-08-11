import Card from "./Card";

const Features = () => {

    const features = [
        {
            title: "AI Content Generation",
            description:
                "Generate high-quality articles, blogs, and copy in seconds. Our AI understands context and creates engaging content that resonates with your audience."
        },
        {
            title: "Grammar & Style Enhancement",
            description:
                "Automatically fix grammar mistakes and improve sentence structure to make your writing clear, concise, and professional."
        },
        {
            title: "Plagiarism Detection",
            description:
                "Ensure originality with built-in plagiarism checks, giving you confidence that your content is 100% unique."
        },
        {
            title: "SEO Optimization",
            description:
                "Get keyword suggestions, meta descriptions, and content structuring tips to improve search engine rankings."
        },
        {
            title: "Tone Customization",
            description:
                "Adjust your content’s tone to be formal, casual, friendly, or persuasive with a single click."
        },
        {
            title: "Multilingual Support",
            description:
                "Write and translate content in over 25 languages with accurate and context-aware translation."
        },
        {
            title: "Idea Brainstorming",
            description:
                "Overcome writer’s block with AI-generated topic ideas and content outlines tailored to your niche."
        },
        {
            title: "Content Summarization",
            description:
                "Quickly condense long articles or reports into concise summaries without losing key details."
        },
        {
            title: "Real-Time Collaboration",
            description:
                "Work together with your team in real time, making edits and suggestions seamlessly."
        },
        {
            title: "Content Scheduling",
            description:
                "Plan and schedule your AI-generated content for publishing across different platforms automatically."
        }
    ];



    return (
        <section className="py-16 bg-gray-50">
            <div className="max-w-3xl mx-auto text-center px-4">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                    Powerful Features for Better Writing
                </h2>
                <p className="mt-4 text-lg text-gray-700">
                    Everything you need to create amazing content, from initial ideas to published pieces.
                    Our AI-powered platform makes writing effortless and effective.
                </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto px-4 mt-10">

                {features.map((item) => {
                    return (
                        <Card key={item.title} item={item} />
                    );
                })}
            </div>


        </section>
    );
};

export default Features;
