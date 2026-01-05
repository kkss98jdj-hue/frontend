interface StatCardProps {
  title: string;
  value: string | number;
  icon: string;
  color: string;
  description: string;
}

export default function StatCard({
  title,
  value,
  icon,
  color,
  description,
}: StatCardProps) {
  return (
    <div className="bg-white rounded-xl shadow p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">
            {value}
          </p>
          <p className="text-sm text-gray-500 mt-1">{description}</p>
        </div>
        <div className={`${color} w-12 h-12 rounded-xl flex items-center justify-center`}>
          <span className="text-2xl">{icon}</span>
        </div>
      </div>
    </div>
  );
}