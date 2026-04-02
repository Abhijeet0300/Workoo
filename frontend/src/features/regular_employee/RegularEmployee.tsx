import type React from "react";
import { useEffect, useState } from "react";
import AssignedWork from "./AssignedWork";
import ApplyForLeave from "./ApplyForLeave";
import LogoutComponent from "./LogoutComponent";
import type { EmployeeData } from "../auth/responses/EmployeeData";

type Tab = "assigned_work" | "apply_leave" | "logout";


const RegularEmployee: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>("assigned_work");
    const [token, setToken] = useState("");
    const [data, setData] = useState<EmployeeData | null>();

    useEffect(() => {
        const localToken = localStorage.getItem("token");
        const rawData = localStorage.getItem("data");

        if(rawData) {
            const parsedData = JSON.parse(rawData) as EmployeeData;
            setData(parsedData);
        }
    }, []);

    return (
        <div className="min-h-screen w-full flex bg-slate-50 overflow-hidden relative">
            {/* Ambient glows behind the whole layout */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-200/40 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
                <div className="absolute bottom-0 left-64 w-[400px] h-[400px] bg-blue-300/30 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3" />
            </div>

            {/* Sidebar Navigation */}
            <div className="w-72 bg-white border-r border-blue-100 shadow-xl shadow-blue-200/20 z-10 flex flex-col">
                {/* Logo / Header area */}
                <div className="p-6 border-b border-slate-100 flex items-center gap-3">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-md shadow-blue-300 flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-black! leading-tight">{data?.name}</h2>
                        <p className="text-xs text-slate-500">Regular Employee</p>
                    </div>
                </div>

                {/* Navigation Links */}
                <div className="flex-1 py-6 px-4 space-y-2">
                    <button
                        onClick={() => setActiveTab("assigned_work")}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium ${
                            activeTab === "assigned_work"
                                ? "bg-blue-50 text-blue-700 shadow-sm border border-blue-100"
                                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent"
                        }`}
                    >
                        <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                        </svg>
                        Assigned Work
                    </button>

                    <button
                        onClick={() => setActiveTab("apply_leave")}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium ${
                            activeTab === "apply_leave"
                                ? "bg-blue-50 text-blue-700 shadow-sm border border-blue-100"
                                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent"
                        }`}
                    >
                        <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        Apply for Leave
                    </button>
                </div>
                
                <div className="p-4 border-t border-slate-100">
                    <button
                        onClick={() => setActiveTab("logout")}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium ${
                            activeTab === "logout"
                                ? "bg-red-50 text-red-700 shadow-sm border border-red-100"
                                : "text-slate-600 hover:bg-red-50 hover:text-red-700 border border-transparent"
                        }`}
                    >
                        <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Logout
                    </button>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 overflow-y-auto relative z-10 flex flex-col">
                {activeTab === "assigned_work" && <AssignedWork />}
                {activeTab === "apply_leave" && <ApplyForLeave />}
                {activeTab === "logout" && <LogoutComponent />}
            </div>
        </div>
    );
};

export default RegularEmployee;