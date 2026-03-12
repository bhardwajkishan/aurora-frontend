export default function AnalyticsSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">

      {/* Analytics Chart */}
      <div className="
        lg:col-span-2
        bg-white dark:bg-white-800
        p-5
        rounded-xl
        shadow
        transition-colors duration-300
      ">

        <p className="mb-4 font-medium text-white-800 dark:text-white-200">
          Project Analytics
        </p>

        <div className="flex items-end justify-around h-32">

          <div className="w-8 h-20 bg-white-300 dark:bg-white-600 rounded"></div>
          <div className="w-8 h-32 bg-green-400 rounded"></div>
          <div className="w-8 h-24 bg-green-600 rounded"></div>
          <div className="w-8 h-40 bg-green-800 rounded"></div>
          <div className="w-8 h-28 bg-white-300 dark:bg-gray-600 rounded"></div>

        </div>

      </div>

      {/* Reminder Card */}
      <div className="
        bg-white dark:bg-pink-800
        p-5
        rounded-xl
        shadow
        transition-colors duration-300
      ">

        <p className="mb-3 font-medium text-white-800 dark:text-black-300">
          Reminders
        </p>

        <h4 className="font-semibold text-white-900 dark:text-black-300">
          Meeting with Arc Company
        </h4>

        <p className="text-sm text-black dark:text-black-300">
          02:00 pm - 04:00 pm
        </p>

        <button
          className="
            mt-4
            bg-green-600
            hover:bg-green-700
            text-white
            px-5
            py-2
            rounded-xl
            w-full
            transition
          "
        >
          Start Meeting
        </button>

      </div>

    </div>
  );
}