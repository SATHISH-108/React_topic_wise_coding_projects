import React from 'react'

export default function CircleAnimation() {
  return (
    <>
    <div class="flex justify-around mt-5">
        <p class="bg-blue-600 h-[200px] w-[200px] text-3xl rounded-full animate-ping"></p>
        <p class="bg-blue-600 h-[200px] w-[200px] text-3xl  rounded-full animate-bounce shadow-orange-700 shadow-md"></p>
    
    </div>
    <hr/><hr/>
    <div>
    <p class="text-3xl text-center animate-spin duration-75 delay-100">↻</p>
</div>

</>
  )
}
