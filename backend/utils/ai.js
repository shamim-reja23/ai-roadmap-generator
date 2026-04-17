export const generateRoadmap = (goal) => {
    const g = goal.toLowerCase();

    if(g.includes("react")){
        return [
            "Learn HTML and CSS basics",
            "Learn JavaScript fundamentals",
            "Learn JSX",
            "Understand React basics (components, state, props)",
            "Learn about React Hooks",
            "Practice building small projects with React",
            "Explore advanced topics like Redux and Context API"
        ];
    }

    if(g.includes("node")){
        return [
            "Learn JavaScript fundamentals",
            "Understand Node.js basics (event loop, modules)",
            "Learn about Express.js for building web servers",
            "Practice building RESTful APIs with Node.js",
            "Explore databases (MongoDB, PostgreSQL) and how to integrate them with Node.js",
            "Learn about authentication and security in Node.js applications"
        ];
    }

    return [
        "Learn programming fundamentals (variables, loops, functions)",
        "Choose a programming language to focus on (e.g., JavaScript, Python)",
        "Practice coding regularly through exercises and projects",
        "Learn about data structures and algorithms",
        "Explore web development basics (HTML, CSS, JavaScript)",
        "Build small projects to apply your knowledge",
        "Build something real",
        "Join online communities and forums to learn from others and get feedback"
    ];
}