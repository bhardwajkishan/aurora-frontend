import { useState, useEffect } from "react";

type Props = {
  open: boolean
  onClose: () => void
  onSave: (title:string,color:string,calendar:string)=>void
  onDelete?: ()=>void
  initialTitle?: string
}

export default function EventModal({
  open,
  onClose,
  onSave,
  onDelete,
  initialTitle=""
}:Props){

  const [title,setTitle]=useState(initialTitle)
  const [color,setColor]=useState("#4ECDC4")
  const [calendar,setCalendar]=useState("Work")

  useEffect(()=>{
    setTitle(initialTitle)
  },[initialTitle])

  if(!open) return null

  return(

    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white p-6 rounded-xl w-[350px]">

        <h2 className="text-lg font-semibold mb-4">
          Event
        </h2>

        {/* Event Title */}
        <input
          className="border w-full p-2 rounded mb-3"
          placeholder="Event title"
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
        />

        {/* Calendar Type */}
        <select
          className="border w-full p-2 rounded mb-3"
          value={calendar}
          onChange={(e)=>setCalendar(e.target.value)}
        >
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Family">Family</option>
        </select>

        {/* Color Picker */}
        <input
          type="color"
          value={color}
          onChange={(e)=>setColor(e.target.value)}
          className="mb-4"
        />

        <div className="flex justify-between">

          {onDelete && (
            <button
              className="text-red-500"
              onClick={onDelete}
            >
              Delete
            </button>
          )}

          <div className="flex gap-3">

            <button onClick={onClose}>
              Cancel
            </button>

            <button
              className="bg-green-600 text-white px-4 py-2 rounded"
              onClick={()=>{
                onSave(title,color,calendar)
                onClose()
              }}
            >
              Save
            </button>

          </div>

        </div>

      </div>

    </div>

  )

}