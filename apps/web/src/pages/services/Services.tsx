import { useQuery } from '@tanstack/react-query';
import { servicesAPI } from '../../services/api';

export default function Services() {
  const { data: servicesData, isLoading } = useQuery({
    queryKey: ['services'],
    queryFn: () => servicesAPI.getAll()
  });

  const services = servicesData?.data || [];

  const categories = [
    { id: 'pdf', name: 'PDF Tools', color: 'bg-red-100' },
    { id: 'image', name: 'Image Tools', color: 'bg-yellow-100' },
    { id: 'ai', name: 'AI Services', color: 'bg-blue-100' },
    { id: 'utility', name: 'Utilities', color: 'bg-green-100' }
  ];

  if (isLoading) {
    return <div className="p-6">Loading services...</div>;
  }

  return (
    <div className="py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Our Services</h1>
        <p className="text-gray-600 mt-2">Choose from our wide range of tools and services</p>
      </div>

      {categories.map((category) => {
        const categoryServices = services.filter((s: any) => s.category === category.id);
        if (categoryServices.length === 0) return null;

        return (
          <div key={category.id} className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{category.name}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categoryServices.map((service: any) => (
                <div
                  key={service.id}
                  className={`${category.color} rounded-lg p-6 border-2 border-gray-200 hover:border-blue-500 transition cursor-pointer`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{service.name}</h3>
                      {service.isPremium && (
                        <span className="inline-block bg-yellow-400 text-yellow-900 text-xs px-2 py-1 rounded mt-2">
                          Premium
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-gray-700 text-sm mb-4">
                    High-quality {service.name.toLowerCase()} service for your needs
                  </p>

                  <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition font-medium">
                    Use Service
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
