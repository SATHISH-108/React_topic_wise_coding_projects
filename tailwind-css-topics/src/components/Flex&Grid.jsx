import React from 'react'

export default function FlexGrid() {
  return (
    <>
    <div class="flex justify-around mt-5">
    <p class="bg-blue-600  w-[100px] h-[100px] sm:h-[200px] sm:w-[200px] text-3xl rounded-full animate-ping sm:grid-cols-2"></p>
    <p class="bg-blue-600 w-[100px] h-[100px] sm-h-[200px] sm:w-[200px] text-3xl  rounded-full animate-bounce shadow-orange-700 shadow-md sm:grid-cols:2"></p>

</div>
<hr/><hr/>
<div>
<p class="text-3xl text-center animate-spin duration-75 delay-100">↻</p>
</div>

    {/*  <div class="flex gap-2 flex-wrap"> */}
    <div class="grid gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols:5">
        <p class="h-[120px] w-full bg-blue-700"></p>
        <p class="h-[120px] w-full bg-green-700"></p>
        <p class="h-[120px] w-full bg-red-700"></p>
        <p class="h-[120px] w-full bg-yellow-700"></p>
        <p class="h-[120px] w-full bg-gray-700"></p>
    </div>
   <p class="card"></p>
    </>
  )
}
