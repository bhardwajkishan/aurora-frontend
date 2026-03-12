const stats = [
  { title: "Total Projects", value: 24, },
  { title: "Ended Projects", value: 10 },
  { title: "Running Projects", value: 12 },
  { title: "Pending Projects", value: 2 }
];

export default function StatsCards() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-6">

      {stats.map((stat, i) => (

        <div
          key={i}
          className={`p-5 rounded-xl shadow border border-black-600 bg-white `}
        >

          <p className="text-sm font-medium">
            {stat.title}
          </p>

          <h2 className="text-3xl font-bold mt-1">
            {stat.value}
          </h2>

        </div>

      ))}

    </div>
  );
}