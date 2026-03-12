import { Calendar, dateFnsLocalizer } from "react-big-calendar"
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop"

import "react-big-calendar/lib/css/react-big-calendar.css"
import "react-big-calendar/lib/addons/dragAndDrop/styles.css"

import format from "date-fns/format"
import parse from "date-fns/parse"
import startOfWeek from "date-fns/startOfWeek"
import getDay from "date-fns/getDay"
import enUS from "date-fns/locale/en-US"

import { useState, useEffect } from "react"

import EventModal from "./EventModal"
import MiniCalendar from "./MiniCalendar"

const locales = { "en-US": enUS }

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales
})

const DnDCalendar = withDragAndDrop(Calendar)

type Event = {
  id:number
  title:string
  start:Date
  end:Date
  color:string
  calendar:string
}

export default function WeekCalendar(){

 const [events,setEvents]=useState<Event[]>(()=>{

  const saved = localStorage.getItem("calendarEvents")

  if(!saved) return []

  const parsed = JSON.parse(saved)

  return parsed.map((event:any)=>({
    ...event,
    start: new Date(event.start),
    end: new Date(event.end)
  }))

})

  const [date,setDate]=useState(new Date())

  const [openModal,setOpenModal]=useState(false)
  const [slot,setSlot]=useState<any>(null)
  const [editingEvent,setEditingEvent]=useState<Event|null>(null)

  const [search,setSearch]=useState("")
  const [view,setView]=useState("week")

  useEffect(()=>{
    localStorage.setItem("calendarEvents",JSON.stringify(events))
  },[events])

  const handleSelectSlot=(slotInfo:any)=>{
    setSlot(slotInfo)
    setEditingEvent(null)
    setOpenModal(true)
  }

  const handleEventClick=(event:Event)=>{
    setEditingEvent(event)
    setOpenModal(true)
  }

  const saveEvent=(title:string,color:string,calendar:string)=>{

    const newEvent:Event={
      id:Date.now(),
      title,
      start:slot.start,
      end:slot.end,
      color,
      calendar
    }

    setEvents([...events,newEvent])
  }

  const saveEditedEvent=(title:string,color:string,calendar:string)=>{

    setEvents(events.map(e=>
      e.id===editingEvent?.id
        ?{...e,title,color,calendar}
        :e
    ))

    setEditingEvent(null)
  }

  const deleteEvent=()=>{
    setEvents(events.filter(e=>e.id!==editingEvent?.id))
    setEditingEvent(null)
  }

  const moveEvent=({event,start,end}:any)=>{

    setEvents(prev=>
      prev.map(e=>
        e.id===event.id
          ?{...e,start,end}
          :e
      )
    )

  }

  const eventStyleGetter=(event:Event)=>{

    return{
      style:{
        backgroundColor:event.color,
        borderRadius:"6px",
        border:"none",
        color:"white"
      }
    }

  }

  const filteredEvents=
    events.filter(e=>
      e.title.toLowerCase().includes(search.toLowerCase())
    )

  return(

  <div className="flex gap-6">

    {/* Sidebar */}
    <div className="w-[260px]">
      <MiniCalendar date={date} setDate={setDate}/>
    </div>

    <div className="flex-1">

      {/* Top Controls */}

      <div className="flex items-center gap-3 mb-4">

        <input
          placeholder="Search events..."
          className="border px-3 py-2 rounded"
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
        />

        <button
          className={view==="month" ? "bg-green-600 text-white px-3 py-1 rounded" : "px-3 py-1"}
          onClick={()=>setView("month")}
        >
          Month
        </button>

        <button
          className={view==="week" ? "bg-green-600 text-white px-3 py-1 rounded" : "px-3 py-1"}
          onClick={()=>setView("week")}
        >
          Week
        </button>

        <button
          className={view==="day" ? "bg-green-600 text-white px-3 py-1 rounded" : "px-3 py-1"}
          onClick={()=>setView("day")}
        >
          Day
        </button>

      </div>

      {/* Calendar */}

      <div className="h-[80vh] bg-white rounded-xl p-4">

        <DnDCalendar
          localizer={localizer}
          events={filteredEvents}
          date={date}
          view={view}
          onView={(v)=>setView(v)}
          selectable
          resizable
          startAccessor="start"
          endAccessor="end"
          onSelectSlot={handleSelectSlot}
          onSelectEvent={handleEventClick}
          onEventDrop={moveEvent}
          onEventResize={moveEvent}
          eventPropGetter={eventStyleGetter}
          style={{height:"100%"}}
        />

      </div>

    </div>

    <EventModal
      open={openModal}
      onClose={()=>setOpenModal(false)}
      onSave={editingEvent ? saveEditedEvent : saveEvent}
      onDelete={editingEvent ? deleteEvent : undefined}
      initialTitle={editingEvent?.title}
    />

  </div>

  )

}