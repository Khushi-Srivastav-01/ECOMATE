import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-0">
      <div className="bg-zinc-900 lg:p-6 bg-opacity-80 rounded-xl shadow-lg p-6 sm:p-10 max-w-sm sm:max-w-xl lg:min-w-[40rem] w-full flex flex-col items-center mx-4">
        <h1 className="text-2xl sm:text-4xl lg:text-4xl font-bold text-green-300 mb-4 sm:mb-6 text-center drop-shadow-lg">
          Welcome to Eco Mate 🌱
        </h1>
        <p className="text-sm sm:text-lg lg:text-md lg:mt-2 text-green-100 mb-6 sm:mb-8 text-center leading-relaxed">
          Eco Mate is your AI-powered sustainability companion. Ask anything
          about environmental science, green living, renewable energy, or how to
          make a positive impact. Dr. Green, your expert AI, is here to guide
          you on your journey to a more sustainable future.
        </p>
        <button
          onClick={() => navigate("/dashboard")}
          className="mt-2 sm:mt-4 px-6 sm:px-8 cursor-pointer py-2 sm:py-3 bg-green-500 hover:bg-green-600 text-white text-base sm:text-lg font-semibold rounded-full shadow transition-all duration-200 w-full sm:w-auto"
        >
          Get Started
        </button>
      </div>
      <footer className="mt-6 sm:mt-10 text-green-200 text-center text-xs sm:text-sm px-4 italic">
        "Sustainability is not a choice, it's a responsibility. Let's build a
        greener tomorrow, together."
      </footer>
      <div className="mt-8 lg:min-w-[40rem] relative flex justify-center items-center z-10">
        <p className="text-amber-950 bg-yellow-100 p-2 rounded-full text-sm sm:text-md font-bold">
          Made with ❤️ by Khushi
        </p>
      </div>
    </div>
  );
};

export default HomePage;
