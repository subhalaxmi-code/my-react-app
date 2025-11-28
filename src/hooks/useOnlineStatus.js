import { useEffect, useState } from "react";

export default function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return isOnline;
}
// how to call it 
// import React from "react";
// import useOnlineStatus from "./useOnlineStatus";

// export default function App() {
//   const isOnline = useOnlineStatus();

//   return (
//     <div>
//       <h2>Internet Status:</h2>

//       <div>
//         {isOnline ? "🟢 Online" : "🔴 Offline"}
//       </div>
//     </div>
//   );
// }
