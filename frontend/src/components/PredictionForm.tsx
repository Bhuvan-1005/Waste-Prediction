import { useState } from "react";
import { Loader2, AlertCircle, CheckCircle2, Activity } from "lucide-react";
import toast from "react-hot-toast";

interface FormData {
  population: string;
  gdp: string;
  urbanization: string;
  industrialActivity: string;
}

interface PredictionResult {
  risk: "low" | "medium" | "high";
  message: string;
  probabilities: {
    low: number;
    medium: number;
    high: number;
  };
  predicted_class: number;
}

export default function PredictionForm() {
  const [formData, setFormData] = useState<FormData>({
    population: "",
    gdp: "",
    urbanization: "",
    industrialActivity: "",
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);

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
        population: parseFloat(formData.population),
        gdp: parseFloat(formData.gdp),
        urbanization: parseFloat(formData.urbanization),
        industrialActivity: parseFloat(formData.industrialActivity),
      };

      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestData),
      });

      if (!response.ok) {
        throw new Error("Failed to get prediction");
      }

      const prediction: PredictionResult = await response.json();
      setResult(prediction);
      toast.success("Prediction completed!");
    } catch (error) {
      console.error("Prediction error:", error);
      toast.error("Failed to get prediction. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low":
        return "text-green-600 bg-green-50 border-green-200";
      case "medium":
        return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "high":
        return "text-red-600 bg-red-50 border-red-200";
      default:
        return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case "low":
        return <CheckCircle2 className="w-6 h-6 text-green-600" />;
      case "medium":
        return <AlertCircle className="w-6 h-6 text-yellow-600" />;
      case "high":
        return <AlertCircle className="w-6 h-6 text-red-600" />;
      default:
        return <Activity className="w-6 h-6 text-gray-600" />;
    }
  };

  return (
    <div
      id="prediction"
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative"
    >
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100 hover:shadow-3xl transition-shadow duration-300">
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 px-6 py-3 rounded-full text-sm font-semibold mb-4 shadow-lg">
            <Activity className="w-4 h-4" />
            <span>AI-Powered Analysis</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Waste Generation Prediction
          </h2>
          <p className="text-gray-600 text-lg">
            Enter the details below to predict waste generation levels with
            advanced AI
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="population"
                className="flex items-center text-sm font-bold text-gray-800 mb-2"
              >
                <span className="text-green-600 mr-2">●</span>
                Population (in millions)
              </label>
              <input
                type="number"
                id="population"
                name="population"
                value={formData.population}
                onChange={handleChange}
                step="0.01"
                min="0"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 bg-white hover:border-green-300 shadow-sm hover:shadow-md"
                placeholder="e.g., 10.5"
              />
            </div>

            <div>
              <label
                htmlFor="gdp"
                className="flex items-center text-sm font-bold text-gray-800 mb-2"
              >
                <span className="text-blue-600 mr-2">●</span>
                GDP per capita (in USD)
              </label>
              <input
                type="number"
                id="gdp"
                name="gdp"
                value={formData.gdp}
                onChange={handleChange}
                step="0.01"
                min="0"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white hover:border-blue-300 shadow-sm hover:shadow-md"
                placeholder="e.g., 50000"
              />
            </div>

            <div>
              <label
                htmlFor="urbanization"
                className="flex items-center text-sm font-bold text-gray-800 mb-2"
              >
                <span className="text-purple-600 mr-2">●</span>
                Urbanization Rate (%)
              </label>
              <input
                type="number"
                id="urbanization"
                name="urbanization"
                value={formData.urbanization}
                onChange={handleChange}
                step="0.01"
                min="0"
                max="100"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-white hover:border-purple-300 shadow-sm hover:shadow-md"
                placeholder="e.g., 75.5"
              />
            </div>

            <div>
              <label
                htmlFor="industrialActivity"
                className="flex items-center text-sm font-bold text-gray-800 mb-2"
              >
                <span className="text-orange-600 mr-2">●</span>
                Industrial Activity Index (0-100)
              </label>
              <input
                type="number"
                id="industrialActivity"
                name="industrialActivity"
                value={formData.industrialActivity}
                onChange={handleChange}
                step="0.01"
                min="0"
                max="100"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 bg-white hover:border-orange-300 shadow-sm hover:shadow-md"
                placeholder="e.g., 60.0"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full relative bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 px-8 rounded-xl font-semibold text-lg hover:shadow-2xl hover:scale-105 transform transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-green-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center justify-center space-x-2">
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Predicting...</span>
                </>
              ) : (
                <>
                  <span>Predict Waste Generation</span>
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                </>
              )}
            </div>
            <div className="absolute inset-0 rounded-xl bg-white/20 scale-0 group-hover:scale-100 transition-transform duration-300"></div>
          </button>
        </form>

        {result && (
          <div className="mt-8 p-8 rounded-3xl border-2 border-gray-200 bg-gradient-to-br from-white to-gray-50 shadow-xl animate-fade-in-up">
            <div className="flex items-center space-x-4 mb-6">
              <div className="p-3 bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl shadow-lg">
                {getRiskIcon(result.risk)}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Prediction Result
                </h3>
                <p className="text-sm text-gray-500">AI-Powered Analysis</p>
              </div>
            </div>

            <div
              className={`p-6 rounded-2xl border-2 mb-6 shadow-lg transform hover:scale-105 transition-transform duration-300 ${getRiskColor(
                result.risk
              )}`}
            >
              <p className="text-lg font-semibold">{result.message}</p>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-gray-800 text-lg flex items-center">
                <span className="mr-2">📊</span>
                Confidence Distribution
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border-2 border-green-200 hover:shadow-lg transition-shadow duration-300">
                  <div className="text-3xl font-extrabold text-green-600 mb-1">
                    {(result.probabilities.low * 100).toFixed(1)}%
                  </div>
                  <div className="text-sm font-semibold text-gray-700">
                    Low Waste
                  </div>
                  <div className="mt-2 w-full bg-green-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${result.probabilities.low * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl border-2 border-yellow-200 hover:shadow-lg transition-shadow duration-300">
                  <div className="text-3xl font-extrabold text-yellow-600 mb-1">
                    {(result.probabilities.medium * 100).toFixed(1)}%
                  </div>
                  <div className="text-sm font-semibold text-gray-700">
                    Medium Waste
                  </div>
                  <div className="mt-2 w-full bg-yellow-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-yellow-500 to-orange-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${result.probabilities.medium * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl border-2 border-red-200 hover:shadow-lg transition-shadow duration-300">
                  <div className="text-3xl font-extrabold text-red-600 mb-1">
                    {(result.probabilities.high * 100).toFixed(1)}%
                  </div>
                  <div className="text-sm font-semibold text-gray-700">
                    High Waste
                  </div>
                  <div className="mt-2 w-full bg-red-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-red-500 to-pink-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${result.probabilities.high * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
