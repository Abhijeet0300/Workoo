import type React from "react";
import { useNavigate } from "react-router-dom";
import { PageNavigation } from "../../common/utils/PageNavigation";

const LogoutComponent: React.FC = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("data");
        navigate(PageNavigation.LOGIN);
    };

    return (
        <div className="w-full h-full p-8 flex flex-col relative pt-20">
            <div className="max-w-md mx-auto w-full">
                <div className="bg-white border border-blue-100 rounded-2xl shadow-2xl shadow-blue-200/40 p-10 text-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-50 text-red-500 mb-6 shadow-inner">
                        <svg className="w-10 h-10 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800 mb-3 tracking-tight">Ready to sign out?</h2>
                    <p className="text-slate-500 text-sm mb-8 leading-relaxed">
                        You are about to log out of your session. You will need to enter your credentials again to access the portal.
                    </p>
                    
                    <button 
                        onClick={handleLogout}
                        className="w-full py-3.5 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-sm shadow-xl shadow-red-200 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 flex items-center justify-center gap-2 mb-3"
                    >
                        Sign Out Now
                    </button>
                    
                    <p className="text-xs text-slate-400 mt-6">
                        Secure session management for Employee Portal
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LogoutComponent;
