import { useEffect, useState } from "react";
import { generateAnswer } from "../utils/fetch";
import { FaArrowUp } from "react-icons/fa";
import Loader from "./Loader";

const chatHistoryKey = "chatHistory";

const Dashboard = () => {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);

  useEffect(() => {
    const savedHistory = localStorage.getItem(chatHistoryKey);
    if (savedHistory) {
      const parsed = JSON.parse(savedHistory);
      if (Array.isArray(parsed) && parsed.length > 0) {
        setChatHistory(parsed);
      }
    } else {
      setChatHistory([
        {
          sender: "ai",
          message:
            "Hello, I'm Dr. Green 🌱, your AI sustainability expert. How can I assist you today?",
        },
      ]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(chatHistoryKey, JSON.stringify(chatHistory));
  }, [chatHistory]);

  const handleClick = async () => {
    if (!input.trim()) return;
    setLoading(true);

    const newHistory = [...chatHistory, { sender: "user", message: input }];
    setInput("");
    try {
      const result = await generateAnswer(input);
      setChatHistory([
        ...newHistory,
        { sender: "ai", message: result.content },
      ]);
    } catch (error) {
      setChatHistory([
        ...newHistory,
        {
          sender: "ai",
          message: "Sorry, something went wrong.",
          error: error.message,
        },
      ]);
    }
    setLoading(false);
  };

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center relative">
      <div className="z-10 flex flex-col items-center w-full h-screen lg:h-full">
        <h1 className="text-green-900 bg-green-200 lg:mb-2 mt-8 lg:mt-4 text-2xl sm:text-4xl font-bold drop-shadow-lg">
          Eco Mate
        </h1>
        <div className="rounded-md bg-zinc-800 overflow-auto scrollbar-custom scroll-smooth bg-opacity-90 text-white p-6 h-[60%] w-[80%] sm:h-[70%] sm:w-[50%] m-6 sm:m-3 shadow-lg">
          <div className="flex flex-col gap-2">
            {chatHistory.map((msg, idx) => (
              <pre
                key={idx}
                className="text-sm sm:text-md whitespace-pre-wrap break-words text-white"
              >
                <span className="text-green-400 font-semibold">
                  {msg.sender === "ai" ? "Dr. Green" : "You"}
                </span>
                <span> : {msg.message}</span>
              </pre>
            ))}
            {loading && (
              <div className="flex justify-center items-center mt-2">
                <Loader />
              </div>
            )}
          </div>
        </div>
        <div className="flex justify-between items-center sm:w-[50%] rounded-full z-10">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !loading) handleClick();
            }}
            className="text-white text-sm sm:text-md m-3 w-full bg-zinc-800 bg-opacity-90 rounded-full p-3"
            placeholder="Ask Anything..."
          />
          <button
            onClick={handleClick}
            className="text-xl p-3 bg-green-500 hover:bg-green-600 text-white rounded-full ml-2 shadow"
          >
            <FaArrowUp />
          </button>
        </div>
        <div className="mt-2 p-2 z-10">
          <p className="text-amber-950 bg-yellow-200 p-2 rounded-full text-sm sm:text-md font-bold">
            Made with ❤️ for a sustainable future
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
