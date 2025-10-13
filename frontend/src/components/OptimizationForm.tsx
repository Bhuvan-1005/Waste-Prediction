import { useState } from "react";
import {
  Loader2,
  Lightbulb,
  TrendingDown,
  Clock,
  DollarSign,
  CheckCircle2,
} from "lucide-react";
import toast from "react-hot-toast";

interface FormData {
  currentWasteLevel: string;
  budget: string;
  recyclingRate: string;
  populationDensity: string;
  infrastructureScore: string;
}

interface OptimizationResult {
  recommended_strategy: number;
  strategy_name: string;
  description: string;
  actions: string[];
  expected_reduction: string;
  timeframe: string;
  cost_efficiency: string;
  confidence: number;
  strategy_probabilities: {
    [key: string]: number;
  };
}

export default function OptimizationForm() {
  const [formData, setFormData] = useState<FormData>({
    currentWasteLevel: "",
    budget: "",
    recyclingRate: "",
    populationDensity: "",
    infrastructureScore: "",
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<OptimizationResult | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = (): boolean => {
    const values = Object.values(formData);

    if (values.some((val) => val === "")) {
      toast.error("Please fill all fields");
      return false;
    }

    const numericValues = values.map((val) => parseFloat(val));
    if (numericValues.some((val) => isNaN(val) || val < 0)) {
      toast.error("Please enter valid positive numbers");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    setResult(null);

    try {
      const requestData = {
        currentWasteLevel: parseFloat(formData.currentWasteLevel),
        budget: parseFloat(formData.budget),
        recyclingRate: parseFloat(formData.recyclingRate),
        populationDensity: parseFloat(formData.populationDensity),
        infrastructureScore: parseFloat(formData.infrastructureScore),
      };

      const response = await fetch("http://127.0.0.1:8000/optimize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestData),
      });

      if (!response.ok) {
        throw new Error("Failed to get optimization recommendation");
      }

      const optimization: OptimizationResult = await response.json();
      setResult(optimization);
      toast.success("Optimization strategy generated!");
    } catch (error) {
      console.error("Optimization error:", error);
      toast.error("Failed to get optimization. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getStrategyColor = (strategyNum: number) => {
    const colors = [
      "from-green-500 to-emerald-500",
      "from-blue-500 to-cyan-500",
      "from-purple-500 to-pink-500",
      "from-orange-500 to-red-500",
      "from-yellow-500 to-amber-500",
      "from-indigo-500 to-violet-500",
    ];
    return colors[strategyNum] || colors[0];
  };

  return (
    <div
      id="optimization"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative"
    >
      <div className="glass rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100 hover:shadow-3xl transition-shadow duration-300">
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 px-6 py-3 rounded-full text-sm font-semibold mb-4 shadow-lg">
            <Lightbulb className="w-4 h-4" />
            <span>AI-Powered Optimization</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Waste Management Optimization
          </h2>
          <p className="text-gray-600 text-lg">
            Get personalized strategies to optimize your waste management system
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="currentWasteLevel"
                className="flex items-center text-sm font-bold text-gray-800 mb-2"
              >
                <span className="text-red-600 mr-2">●</span>
                Current Waste Level (0-100)
              </label>
              <input
                type="number"
                id="currentWasteLevel"
                name="currentWasteLevel"
                value={formData.currentWasteLevel}
                onChange={handleChange}
                step="0.1"
                min="0"
                max="100"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-200 bg-white hover:border-red-300 shadow-sm hover:shadow-md"
                placeholder="e.g., 75.0"
              />
              <p className="text-xs text-gray-500 mt-1">
                Index of current waste generation
              </p>
            </div>

            <div>
              <label
                htmlFor="budget"
                className="flex items-center text-sm font-bold text-gray-800 mb-2"
              >
                <span className="text-green-600 mr-2">●</span>
                Available Budget (USD)
              </label>
              <input
                type="number"
                id="budget"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                step="1000"
                min="0"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 bg-white hover:border-green-300 shadow-sm hover:shadow-md"
                placeholder="e.g., 5000000"
              />
              <p className="text-xs text-gray-500 mt-1">
                Budget for waste management improvements
              </p>
            </div>

            <div>
              <label
                htmlFor="recyclingRate"
                className="flex items-center text-sm font-bold text-gray-800 mb-2"
              >
                <span className="text-teal-600 mr-2">●</span>
                Current Recycling Rate (%)
              </label>
              <input
                type="number"
                id="recyclingRate"
                name="recyclingRate"
                value={formData.recyclingRate}
                onChange={handleChange}
                step="0.1"
                min="0"
                max="100"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all duration-200 bg-white hover:border-teal-300 shadow-sm hover:shadow-md"
                placeholder="e.g., 25.0"
              />
              <p className="text-xs text-gray-500 mt-1">
                Current percentage of waste being recycled
              </p>
            </div>

            <div>
              <label
                htmlFor="populationDensity"
                className="flex items-center text-sm font-bold text-gray-800 mb-2"
              >
                <span className="text-blue-600 mr-2">●</span>
                Population Density (people/km²)
              </label>
              <input
                type="number"
                id="populationDensity"
                name="populationDensity"
                value={formData.populationDensity}
                onChange={handleChange}
                step="1"
                min="0"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white hover:border-blue-300 shadow-sm hover:shadow-md"
                placeholder="e.g., 2500"
              />
              <p className="text-xs text-gray-500 mt-1">
                People per square kilometer
              </p>
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="infrastructureScore"
                className="flex items-center text-sm font-bold text-gray-800 mb-2"
              >
                <span className="text-purple-600 mr-2">●</span>
                Infrastructure Quality Score (0-100)
              </label>
              <input
                type="number"
                id="infrastructureScore"
                name="infrastructureScore"
                value={formData.infrastructureScore}
                onChange={handleChange}
                step="0.1"
                min="0"
                max="100"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-white hover:border-purple-300 shadow-sm hover:shadow-md"
                placeholder="e.g., 60.0"
              />
              <p className="text-xs text-gray-500 mt-1">
                Quality of current waste management infrastructure
              </p>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full relative bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-8 rounded-xl font-semibold text-lg hover:shadow-2xl hover:scale-105 transform transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center justify-center space-x-2">
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Generating Strategy...</span>
                </>
              ) : (
                <>
                  <Lightbulb className="w-5 h-5" />
                  <span>Get Optimization Strategy</span>
                </>
              )}
            </div>
          </button>
        </form>

        {result && (
          <div className="mt-10 space-y-6 animate-fade-in-up">
            {/* Strategy Header */}
            <div
              className={`p-8 rounded-3xl bg-gradient-to-r ${getStrategyColor(
                result.recommended_strategy
              )} text-white shadow-2xl transform hover:scale-105 transition-all duration-300`}
            >
              <div className="flex items-center space-x-4 mb-4">
                <Lightbulb className="w-12 h-12" />
                <div>
                  <h3 className="text-3xl font-bold">{result.strategy_name}</h3>
                  <p className="text-white/90 mt-2">{result.description}</p>
                </div>
              </div>
              <div className="flex items-center space-x-6 mt-6 text-sm">
                <div className="flex items-center space-x-2">
                  <TrendingDown className="w-5 h-5" />
                  <span>Reduction: {result.expected_reduction}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>{result.timeframe}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <DollarSign className="w-5 h-5" />
                  <span>{result.cost_efficiency}</span>
                </div>
              </div>
            </div>

            {/* Action Items */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-100">
              <h4 className="font-bold text-xl text-gray-900 mb-4 flex items-center">
                <span className="mr-2">✓</span>
                Recommended Actions
              </h4>
              <div className="grid gap-3">
                {result.actions.map((action, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-3 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200 hover:shadow-md transition-shadow duration-200"
                  >
                    <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-800 font-medium">{action}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Confidence Score */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 shadow-lg border-2 border-blue-200">
              <h4 className="font-bold text-lg text-gray-900 mb-4">
                Strategy Confidence
              </h4>
              <div className="flex items-center space-x-4">
                <div className="flex-1">
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div
                      className="bg-gradient-to-r from-blue-600 to-purple-600 h-4 rounded-full transition-all duration-500"
                      style={{ width: `${result.confidence * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="text-3xl font-extrabold text-blue-600">
                  {(result.confidence * 100).toFixed(1)}%
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
