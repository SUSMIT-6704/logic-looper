import { useNavigate } from "react-router-dom"

export default function Login() {

  const navigate = useNavigate()

  function continueAsGuest() {

    localStorage.setItem("userId", "guest-user")

    navigate("/dashboard")

  }

  return (

    <div className="flex items-center justify-center h-screen bg-gray-100">

      <div className="bg-white p-8 rounded-lg shadow-md w-80 text-center">

        <h1 className="text-2xl font-bold mb-6">
          Logic Looper
        </h1>

        <button
          onClick={continueAsGuest}
          className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Continue as Guest
        </button>

      </div>

    </div>

  )

}