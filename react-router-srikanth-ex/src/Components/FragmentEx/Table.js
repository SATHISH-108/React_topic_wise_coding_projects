// tr means Table row
import React from "react";
import Column from "./Column";
export default function Table() {
  return (
    // <div>
    //   <h1>Table</h1>
    //   {/* <tr> cannot appear as a child of <table>.  */}
    //   <table>
    //     <tr>
    //       <Column />
    //     </tr>
    //   </table>
    // </div>

    <div>
      <h1>Table</h1>
      <table>
        <tbody>
          <tr>
            <Column />
          </tr>
        </tbody>
      </table>
    </div>
  );
}
