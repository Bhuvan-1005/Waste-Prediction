import { Recycle, Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id: string) => {
    if (window.location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const element = document.getElementById(id);
      element?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleHomeClick = () => {
    navigate("/");
    setTimeout(() => scrollToTop(), 100);
  };

  const handlePredictionClick = () => {
    navigate("/prediction");
    setTimeout(() => scrollToTop(), 100);
  };

  const handleOptimizationClick = () => {
    navigate("/optimization");
    setTimeout(() => scrollToTop(), 100);
  };

  return (
    <nav className="fixed top-0 w-full glass shadow-lg z-50 animate-slide-down border-b border-green-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <button
            onClick={handleHomeClick}
            className="flex items-center space-x-3 group"
          >
            <div className="relative">
              <Recycle className="w-10 h-10 text-green-600 group-hover:rotate-180 group-hover:scale-110 transition-all duration-500" />
              <div className="absolute inset-0 bg-green-400 rounded-full blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
            </div>
            <span className="text-2xl font-bold gradient-text">
              Waste Predictor
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-1">
            <button
              onClick={handleHomeClick}
              className="px-5 py-2 text-gray-700 hover:text-green-600 transition-all duration-300 font-semibold relative group rounded-lg hover:bg-green-50"
            >
              Home
              <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full group-hover:w-3/4 transition-all duration-300"></span>
            </button>
            <button
              onClick={handlePredictionClick}
              className="px-5 py-2 text-gray-700 hover:text-green-600 transition-all duration-300 font-semibold relative group rounded-lg hover:bg-green-50"
            >
              Prediction
              <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full group-hover:w-3/4 transition-all duration-300"></span>
            </button>
            <button
              onClick={handleOptimizationClick}
              className="px-5 py-2 text-gray-700 hover:text-blue-600 transition-all duration-300 font-semibold relative group rounded-lg hover:bg-blue-50"
            >
              Optimization
              <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full group-hover:w-3/4 transition-all duration-300"></span>
            </button>
            <button
              onClick={() => scrollToSection("features")}
              className="px-5 py-2 text-gray-700 hover:text-green-600 transition-all duration-300 font-semibold relative group rounded-lg hover:bg-green-50"
            >
              Features
              <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full group-hover:w-3/4 transition-all duration-300"></span>
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-green-600 hover:bg-gray-100 transition-colors duration-200"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white/95 backdrop-blur-sm">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button
                onClick={() => {
                  handleHomeClick();
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-gray-50 rounded-md transition-colors duration-200 font-medium"
              >
                Home
              </button>
              <button
                onClick={() => {
                  handlePredictionClick();
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-gray-50 rounded-md transition-colors duration-200 font-medium"
              >
                Prediction
              </button>
              <button
                onClick={() => {
                  handleOptimizationClick();
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors duration-200 font-medium"
              >
                Optimization
              </button>
              <button
                onClick={() => {
                  scrollToSection("features");
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-gray-50 rounded-md transition-colors duration-200 font-medium"
              >
                Features
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
