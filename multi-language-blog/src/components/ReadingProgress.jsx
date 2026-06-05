import React, { useEffect, useState } from "react";

const ReadingProgress = () => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const total =
                document.documentElement.scrollHeight -
                document.documentElement.clientHeight;

            const current = window.scrollY;
            setProgress((current / total) * 100);
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div
            style={{
                width: `${progress}%`,
                height: "5px",
                background: "green",
                position: "fixed",
                top: 0,
                left: 0,
                zIndex: 999
            }}
        />
    );
};

export default ReadingProgress;