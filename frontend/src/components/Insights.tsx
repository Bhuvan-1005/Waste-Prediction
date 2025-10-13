import { Recycle, BarChart3, Leaf } from "lucide-react";

export default function Insights() {
  const insights = [
    {
      icon: Recycle,
      title: "Waste Reduction Strategies",
      description:
        "High population density, GDP, and industrial activity are key factors that increase waste generation. Understanding these helps in planning better waste management.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: BarChart3,
      title: "Data-Driven Planning",
      description:
        "Regular waste generation monitoring and predictive analytics enable better resource allocation and infrastructure planning.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Leaf,
      title: "Sustainable Practices",
      description:
        "Implementing recycling programs, waste-to-energy solutions, and circular economy principles can significantly reduce environmental impact.",
      color: "from-teal-500 to-green-500",
    },
  ];

  return (
    <section
      id="insights"
      className="py-20 bg-gradient-to-br from-white via-gray-50 to-green-50 relative overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-32 bg-green-200 rounded-full mix-blend-multiply filter blur-2xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-bounce"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 px-6 py-3 rounded-full text-sm font-semibold mb-4 shadow-lg">
            <BarChart3 className="w-4 h-4" />
            <span>Data-Driven Insights</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Understanding Waste Generation
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Learn more about waste management and optimization strategies
            powered by AI
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {insights.map((insight, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-white to-gray-50 p-8 rounded-3xl shadow-lg hover:shadow-2xl transform hover:-translate-y-3 transition-all duration-500 border border-gray-100 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-100 to-emerald-100 rounded-bl-full opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-blue-100 to-cyan-100 rounded-tr-full opacity-30 group-hover:opacity-60 transition-opacity duration-300"></div>

              <div className="relative">
                <div
                  className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${insight.color} mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  <insight.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-700 transition-colors duration-300">
                  {insight.title}
                </h3>

                <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                  {insight.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
