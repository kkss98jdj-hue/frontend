import { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string;
  icon: ReactNode;
  change: string;
  color: "green" | "blue" | "purple" | "amber" | "red";
}

const colorClasses = {
  green: {
    bg: "bg-green-50",
    iconBg: "bg-green-100",
    iconText: "text-green-600",
    changeText: "text-green-700",
  },
  blue: {
    bg: "bg-blue-50",
    iconBg: "bg-blue-100",
    iconText: "text-blue-600",
    changeText: "text-blue-700",
  },
  purple: {
    bg: "bg-purple-50",
    iconBg: "bg-purple-100",
    iconText: "text-purple-600",
    changeText: "text-purple-700",
  },
  amber: {
    bg: "bg-amber-50",
    iconBg: "bg-amber-100",
    iconText: "text-amber-600",
    changeText: "text-amber-700",
  },
  red: {
    bg: "bg-red-50",
    iconBg: "bg-red-100",
    iconText: "text-red-600",
    changeText: "text-red-700",
  },
};

export default function StatCard({ 
  title, 
  value, 
  icon, 
  change,
  color 
}: StatCardProps) {
  const colors = colorClasses[color];

  return (
    <div className={`${colors.bg} overflow-hidden rounded-lg shadow`}>
      <div className="p-5">
        <div className="flex items-center">
          <div className={`flex-shrink-0 p-3 rounded-lg ${colors.iconBg}`}>
            <div className={colors.iconText}>{icon}</div>
          </div>
          <div className="ml-5 w-0 flex-1">
            <dl>
              <dt className="text-sm font-medium text-gray-500 truncate">
                {title}
              </dt>
              <dd className="flex items-baseline">
                <div className="text-2xl font-semibold text-gray-900">
                  {value}
                </div>
              </dd>
            </dl>
          </div>
        </div>
      </div>
      <div className={`${colors.bg} px-5 py-3`}>
        <div className="text-sm">
          <span className={colors.changeText}>{change}</span>
        </div>
      </div>
    </div>
  );
}