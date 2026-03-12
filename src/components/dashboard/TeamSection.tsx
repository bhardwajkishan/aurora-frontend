export default function TeamSection() {

  return (
    <div className="md:col-span-2 bg-white p-5 rounded-xl shadow border border-black-600">

      <p className="mb-4 font-medium">
        Team Collaboration
      </p>

      <div className="space-y-3 text-sm">

        <div className="flex justify-between border border-gray-400 rounded-lg p-2">
          <span className="font-bold text-black">Alexandra</span>
          <span className="bg-green-100 px-2 py-1 rounded">
            Completed
          </span>
        </div>

        <div className="flex justify-between border border-gray-400 rounded-lg p-2">
          <span className="font-bold text-black">Aniket</span>
          <span className="bg-yellow-100 px-2 py-1 rounded">
            In Progress
          </span>
        </div>

        <div className="flex justify-between border border-gray-400 rounded-2g p-2">
          <span className="font-bold text-black">Aniket gurujiii</span>
          <span className="bg-gray-100 px-2 py-1 rounded">
            Pending
          </span>
        </div>

      </div>

    </div>
  );
}