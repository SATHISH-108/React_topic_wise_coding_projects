import React from 'react'

export default function GroupElementsPeerElements() {
  return (
    <>
      {/* Group Element */}
        <div class="group bg-orange-700 h-[200px] w-[250px] flex flex-col  justify-center items-center gap-2">
    <p class="h-[50px] w-[100px] bg-blue-700 group-hover:bg-green-700"></p>
    <p class="h-[50px] w-[100px] bg-gray-700 group-hover:bg-red-700"></p>
</div>
{/* Peer Element */}
<p class="peer-hover:bg-yellow-700">I am peer out of sbling</p>
</>
  )
}
