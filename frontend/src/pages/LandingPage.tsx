import { useNavigate } from "react-router-dom";
import {
  Recycle,
  ArrowRight,
  Shield,
  Zap,
  Brain,
  TrendingUp,
  CheckCircle,
} from "lucide-react";

export default function LandingPage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Analysis",
      description:
        "Advanced machine learning algorithms analyze economic and demographic data for accurate waste predictions",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Zap,
      title: "Instant Results",
      description:
        "Get your waste generation assessment in seconds with our optimized prediction system",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Shield,
      title: "Data-Driven Insights",
      description:
        "Evidence-based predictions to help plan waste management infrastructure and policies",
      color: "from-blue-500 to-cyan-500",
    },
  ];

  const benefits = [
    "Proactive waste management planning",
    "Resource allocation optimization",
    "Environmental impact assessment",
    "Infrastructure planning support",
    "Free and easy to use",
    "No registration required",
  ];

  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-green-50 via-white to-emerald-50">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
          <div className="absolute top-20 right-20 w-32 h-32 bg-green-300 rounded-full mix-blend-multiply filter blur-2xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-20 left-20 w-24 h-24 bg-emerald-300 rounded-full mix-blend-multiply filter blur-xl opacity-25 animate-bounce"></div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-green-50/20 to-transparent animate-pulse"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in-up">
              <div className="inline-flex items-center space-x-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
                <Recycle className="w-4 h-4" />
                <span>Next-Gen Environmental Technology</span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                Predict Waste
                <span className="block bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent animate-gradient relative">
                  Generation Levels
                  <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full animate-pulse"></div>
                </span>
                in Seconds
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed">
                Harness the power of artificial intelligence to assess waste
                generation. Get instant, data-driven insights based on economic
                and demographic metrics.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate("/prediction")}
                  className="group relative inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl hover:scale-105 transform transition-all duration-300 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-green-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative">Start Assessment</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300 relative" />
                  <div className="absolute inset-0 rounded-full bg-white/20 scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                </button>

                <button
                  onClick={() => {
                    const element = document.getElementById("features");
                    element?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group inline-flex items-center justify-center space-x-2 bg-white text-gray-700 px-8 py-4 rounded-full text-lg font-semibold border-2 border-gray-200 hover:border-green-600 hover:text-green-600 transition-all duration-300 hover:shadow-lg hover:scale-105 transform"
                >
                  <span>Learn More</span>
                  <div className="w-2 h-2 bg-green-600 rounded-full ml-2 group-hover:animate-bounce"></div>
                </button>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 pt-4">
                <div className="text-center bg-white/50 backdrop-blur-sm rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <div className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                    85.2%
                  </div>
                  <div className="text-sm text-gray-600 font-medium">
                    Model Accuracy
                  </div>
                </div>
                <div className="hidden sm:block h-12 w-px bg-gradient-to-b from-green-300 to-emerald-300 rounded-full"></div>
                <div className="text-center bg-white/50 backdrop-blur-sm rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                    5K+
                  </div>
                  <div className="text-sm text-gray-600 font-medium">
                    Assessments
                  </div>
                </div>
                <div className="hidden sm:block h-12 w-px bg-gradient-to-b from-blue-300 to-cyan-300 rounded-full"></div>
                <div className="text-center bg-white/50 backdrop-blur-sm rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <div className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                    &lt;100ms
                  </div>
                  <div className="text-sm text-gray-600 font-medium">
                    Response Time
                  </div>
                </div>
              </div>
            </div>

            <div className="relative animate-fade-in-up animation-delay-300">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-3xl transform rotate-3 opacity-20 group-hover:rotate-6 transition-transform duration-300"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-400 rounded-3xl transform -rotate-2 opacity-10 group-hover:-rotate-3 transition-transform duration-300"></div>
                <div className="relative bg-white rounded-3xl shadow-2xl p-8 space-y-6 hover:shadow-3xl transition-shadow duration-300 border border-gray-100">
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <Recycle className="w-8 h-8 text-white animate-pulse" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 font-medium">
                        Waste Generation Status
                      </div>
                      <div className="text-2xl font-bold text-gray-900">
                        Analysis Active
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                          <CheckCircle className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">
                            Population
                          </div>
                          <div className="text-sm text-gray-600">
                            10M People
                          </div>
                        </div>
                      </div>
                      <div className="text-green-600 font-bold">Low Impact</div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-200">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                          <TrendingUp className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">
                            GDP per Capita
                          </div>
                          <div className="text-sm text-gray-600">$45,000</div>
                        </div>
                      </div>
                      <div className="text-blue-600 font-bold">Medium</div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Overall Waste Level</span>
                      <span className="text-green-600 font-semibold">
                        Low Generation
                      </span>
                    </div>
                    <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full w-1/4 animate-pulse"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Why Choose Our Platform?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Cutting-edge technology meets environmental science to deliver
              accurate, instant waste generation predictions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-gray-50 to-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transform hover:-translate-y-3 transition-all duration-500 border border-gray-100 animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-100 to-emerald-100 rounded-bl-full opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative">
                  <div
                    className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.color} mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                  >
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {feature.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-gray-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in-up">
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">
                Comprehensive Environmental Benefits
              </h2>
              <p className="text-xl text-gray-600">
                Our platform provides more than just predictions. Get actionable
                insights to optimize waste management.
              </p>

              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 animate-fade-in-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-gray-800 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative animate-fade-in-up animation-delay-300">
              <div className="aspect-square bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 rounded-3xl shadow-2xl flex items-center justify-center p-12">
                <div className="text-center text-white space-y-6">
                  <Recycle className="w-24 h-24 mx-auto animate-pulse" />
                  <h3 className="text-3xl font-bold">Start Your Analysis</h3>
                  <p className="text-lg opacity-90">
                    Plan sustainable waste management today
                  </p>
                  <button
                    onClick={() => navigate("/prediction")}
                    className="bg-white text-green-600 px-8 py-4 rounded-full font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                  >
                    Begin Assessment
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
