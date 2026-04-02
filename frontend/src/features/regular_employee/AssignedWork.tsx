import type React from "react";
import { useState } from "react";


const AssignedWork: React.FC = () => {

  const [buttonText, setButtonText] = useState("Check In");
  const [marked, setMarked] = useState(false);
  const [enabled, setEnabled] = useState(true);



  const handleMarkAttendance = () => {

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;

          if(marked) {
            console.log(`Latitude: ${latitude}, Longitude: ${longitude}`);
            alert(
              `Checked out successfully at (${latitude.toFixed(4)}, ${longitude.toFixed(4)})`,
            );
            setEnabled(false);
            return;
          }

          console.log(`Latitude: ${latitude}, Longitude: ${longitude}`);
          alert(`Attendance marked successfully at (${latitude.toFixed(4)}, ${longitude.toFixed(4)})`);
          setButtonText("Check Out");
          setMarked(true);
        },
        (error) => {
          console.error("Error retrieving location:", error);
          alert(`Failed to get location: ${error.message}`);
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  return (
    <div className="w-full h-full p-8 relative">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Assigned Work</h2>
          <p className="text-sm text-slate-500 mt-1">Manage your tasks and attendance.</p>
        </div>
        <button
          onClick={handleMarkAttendance}
          disabled = {!enabled}
          className="py-2.5 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-lg shadow-blue-300/40 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {buttonText}
        </button>
      </div>

      <div className="bg-white border border-blue-100 rounded-2xl shadow-xl shadow-blue-200/40 p-10 flex flex-col items-center justify-center min-h-[400px] text-center">
        <div className="w-16 h-16 mb-4 rounded-full bg-blue-50 flex items-center justify-center text-blue-400">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-slate-800 mb-1">No tasks yet</h3>
        <p className="text-slate-500 text-sm max-w-sm">
          You currently don't have any tasks assigned to you. When your manager assigns work, it will appear here.
        </p>
      </div>
    </div>
  );
};

export default AssignedWork;
