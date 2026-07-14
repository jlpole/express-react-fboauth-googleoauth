import { FaFacebook } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";


export default function LoginModal({ isModalOpen, setModalOpen }) {
    if (!isModalOpen    ) return null;

    const handleGoogleLogin = () => {
        window.location.href = "http://localhost:5000/auth/google";
    };

    const handleFacebookLogin = () => {
        window.location.href = "http://localhost:5000/auth/facebook";
    };

    return (
        <div className="fixed top-0 right-0 left-0 z-50 flex justify-center items-center w-full h-full bg-black bg-opacity-50">
            <div className="relative p-4 w-full max-w-md">
                <div className="relative bg-gray-700 rounded-xl shadow-md p-8">

                    {/* Close Button */}
                 <button onClick={() => setModalOpen(false)} 
                        className="absolute top-4 right-4 text-gray-400 hover:bg-gray-100 hover:text-gray-900 rounded w-9 h-9 inline-flex justify-center items-center"
                    >
                        <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18 17.94 6M18 18 6.06 6" />
                        </svg>
                    </button>

                    {/* Content */}
                    <div className="text-center space-y-4">
                        <h3 className="text-2xl font-bold text-white">Sign in to continue</h3>


                        <button
                            onClick={handleGoogleLogin}
                            className="w-full flex items-center justify-center gap-2 border border-gray-300 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
                        >
                            <FcGoogle size={20} />
                            <span className="text-sm font-medium">Continue with Google</span>
                        </button>

                        <button
                            onClick={handleFacebookLogin}
                            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                        >
                            <FaFacebook size={20} />
                            <span className="text-sm font-medium">Continue with Facebook</span>
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}