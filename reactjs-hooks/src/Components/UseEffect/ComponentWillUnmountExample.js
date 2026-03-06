//Syntax
// useEffect(() => {
//    // Side effect logic

//    return () => {
//       // Cleanup logic (runs on unmount)
//    };
// }, []);

// Example 1: setInterval Cleanup
// import React, { useEffect } from "react";

// const Timer = () => {
//   useEffect(() => {
//     const interval = setInterval(() => {
//       console.log("Timer running...");
//     }, 1000);

//     return () => {
//       clearInterval(interval);
//       console.log("Timer cleared");
//     };
//   }, []);

//   return <h2>Timer Component</h2>;
// };

// export default Timer;
// //2. Removing Event Listener (Real-World Example)
// import React, { useEffect } from "react";

// const ResizeTracker = () => {
//   useEffect(() => {
//     const handleResize = () => {
//       console.log("Window resized");
//     };

//     window.addEventListener("resize", handleResize);

//     return () => {
//       window.removeEventListener("resize", handleResize);
//       console.log("Listener removed");
//     };
//   }, []);

//   return <h1>Resize Tracker</h1>;
// };

// export default ResizeTracker;
// //3.Example 3: API Call Cancellation (Professional Level) Very important for interview.
// import React, { useEffect, useState } from "react";

// const Users = () => {
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     const controller = new AbortController(); // used to cancel the fetch request

//     fetch("https://jsonplaceholder.typicode.com/users", {
//       signal: controller.signal, //
//     })
//       .then((res) => res.json())
//       .then((data) => setUsers(data))
//       .catch((err) => {
//         if (err.name !== "AbortError") {
//           console.error(err);
//         }
//       });

//     return () => {
//       controller.abort();
//       console.log("API cancelled");
//     };
//   }, []);

//   return <div>Total Users: {users.length}</div>;
// };

// export default Users;

//Final Example
import React, { useEffect, useState } from "react";
import axios from "axios";
const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchUsers = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();
        setUsers(data);
        setError(null);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();

    return () => {
      controller.abort(); // cancel API request on unmount
      console.log("API request cancelled");
    };
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return <div>Total Users: {users.length}</div>;
};

export default Users;
