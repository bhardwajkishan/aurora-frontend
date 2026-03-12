import { useState } from "react";
import { Plus, Trash2, X } from "lucide-react";

export default function Team() {

const [ceo,setCeo] = useState({
name:"Emma Rodgers",
role:"Chief Executive Officer",
image:""
})

const [board,setBoard] = useState([
{ id:1,name:"John Weasley",role:"Board Member",image:""},
{ id:2,name:"Mary Barra",role:"Board Member",image:""},
{ id:3,name:"Mark Parker",role:"Board Member",image:""},
{ id:4,name:"Sonia Lee",role:"Board Member",image:""},
])

const [management,setManagement] = useState([
{ id:5,name:"Jeff Smith",role:"Chief Financial Officer",image:""},
{ id:6,name:"Maria Brown",role:"Chief Information Officer",image:""},
{ id:7,name:"John Bolton",role:"VP Legal",image:""},
{ id:8,name:"Matt Hart",role:"VP HR",image:""},
{ id:9,name:"Chris Martin",role:"VP Marketing",image:""},
])


/* IMAGE UPLOAD */

const uploadImage=(setFunc:any,id:number,file:File)=>{

const reader=new FileReader()

reader.onload=()=>{
setFunc((prev:any)=>
prev.map((m:any)=>
m.id===id ? {...m,image:reader.result}:m
)
)
}

reader.readAsDataURL(file)

}


/* REMOVE IMAGE */

const removeImage=(setFunc:any,id:number)=>{
setFunc((prev:any)=>
prev.map((m:any)=>
m.id===id ? {...m,image:""}:m
)
)
}


/* UPDATE TEXT */

const updateMember=(setFunc:any,id:number,field:string,value:string)=>{
setFunc((prev:any)=>
prev.map((m:any)=>
m.id===id ? {...m,[field]:value}:m
)
)
}


/* ADD MANAGEMENT MEMBER */

const addManagement=()=>{
setManagement([
...management,
{
id:Date.now(),
name:"New Member",
role:"Role",
image:""
}
])
}


/* DELETE MEMBER */

const deleteMember=(setFunc:any,id:number)=>{
setFunc((prev:any)=>prev.filter((m:any)=>m.id!==id))
}



return(

<div className="p-10">

<h1 className="text-3xl font-bold mb-12">
Company Organizational Structure
</h1>


<div className="flex gap-16">


{/* CEO SIDEBAR */}

<div className="bg-pink-400 text-white p-6 rounded-xl w-[260px]">

<img
src={ceo.image || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
className="w-28 h-28 rounded-full mx-auto mb-4"
/>

<input
type="file"
accept="image/*"
onChange={(e:any)=>{
const file=e.target.files[0]
if(!file)return

const reader=new FileReader()
reader.onload=()=>setCeo({...ceo,image:reader.result as string})
reader.readAsDataURL(file)
}}
className="text-xs mb-4"
/>

<input
value={ceo.name}
onChange={(e)=>setCeo({...ceo,name:e.target.value})}
className="text-black p-2 rounded w-full mb-2"
/>

<input
value={ceo.role}
onChange={(e)=>setCeo({...ceo,role:e.target.value})}
className="text-black p-2 rounded w-full"
/>

</div>



<div className="flex-1">


{/* BOARD TITLE */}

<div className="text-center mb-8">

<div className="bg-blue-500 text-white inline-block px-8 py-2 rounded-full">
Board of Directors
</div>

</div>


{/* CONNECTOR LINE */}

<div className="h-[2px] bg-gray-300 mb-8"></div>



{/* BOARD MEMBERS */}

<div className="grid grid-cols-4 gap-6 mb-14">

{board.map(member=>(

<div key={member.id} className="text-center">

<img
src={member.image || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
className="w-20 h-20 rounded-full mx-auto mb-2"
/>

<input
type="file"
accept="image/*"
onChange={(e:any)=>{
const file=e.target.files[0]
if(file)uploadImage(setBoard,member.id,file)
}}
className="text-xs mb-1"
/>

{member.image &&(
<button
onClick={()=>removeImage(setBoard,member.id)}
className="text-red-500 text-xs mb-1"
>
Remove Photo
</button>
)}

<input
value={member.name}
onChange={(e)=>updateMember(setBoard,member.id,"name",e.target.value)}
className="border p-1 w-full text-center mb-1"
/>

<input
value={member.role}
onChange={(e)=>updateMember(setBoard,member.id,"role",e.target.value)}
className="border p-1 w-full text-center"
/>

<button
onClick={()=>deleteMember(setBoard,member.id)}
className="text-red-500 text-xs mt-1"
>
<Trash2 size={14}/>
</button>

</div>

))}

</div>



{/* MANAGEMENT TITLE */}

<div className="text-center mb-6">

<div className="bg-blue-500 text-white inline-block px-8 py-2 rounded-full">
Management
</div>

</div>



{/* CONNECTOR LINE */}

<div className="h-[2px] bg-gray-300 mb-8"></div>



{/* MANAGEMENT MEMBERS */}

<div className="grid grid-cols-5 gap-6">

{management.map(member=>(

<div
key={member.id}
className="bg-white shadow p-4 rounded-lg text-center"
>

<img
src={member.image || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
className="w-16 h-16 rounded-full mx-auto mb-2"
/>

<input
type="file"
accept="image/*"
onChange={(e:any)=>{
const file=e.target.files[0]
if(file)uploadImage(setManagement,member.id,file)
}}
className="text-xs mb-1"
/>

{member.image &&(
<button
onClick={()=>removeImage(setManagement,member.id)}
className="text-red-500 text-xs mb-1"
>
Remove Photo
</button>
)}

<input
value={member.name}
onChange={(e)=>updateMember(setManagement,member.id,"name",e.target.value)}
className="border p-1 w-full text-center mb-1"
/>

<input
value={member.role}
onChange={(e)=>updateMember(setManagement,member.id,"role",e.target.value)}
className="border p-1 w-full text-center"
/>

<button
onClick={()=>deleteMember(setManagement,member.id)}
className="text-red-500 text-xs mt-1"
>
<Trash2 size={14}/>
</button>

</div>

))}

</div>



<button
onClick={addManagement}
className="mt-8 bg-green-600 text-white px-4 py-2 rounded"
>
<Plus size={16}/> Add Management Member
</button>


</div>

</div>

</div>

)

}