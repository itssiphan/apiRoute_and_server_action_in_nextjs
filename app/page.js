// *****Server Action***** //
"use client"
import submitAction from "@/actions/form.js"
import { useRef } from "react"

export default function App() {
  let ref = useRef()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md border border-gray-200">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Contact Form
          </h1>
          <p className="text-gray-600">
            Please fill in your details below
          </p>
        </div>

        <form ref={ref} action={(e)=> {submitAction(e); ref.current.reset()}}>
          <div className="mb-6">
            <label 
              htmlFor="name" 
              className="block text-gray-700 font-medium mb-2"
            >
              Name
            </label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              placeholder="Enter your name"
              className="w-full text-black px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
              required
            />
          </div>
          
          <div className="mb-8">
            <label 
              htmlFor="address" 
              className="block text-gray-700 font-medium mb-2"
            >
              Address
            </label>
            <input 
              type="text" 
              id="address" 
              name="address" 
              placeholder="Enter your address"
              className="w-full text-black px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
              required
            />
          </div>
          
          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-lg cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

// *****Api Route***** //
'use client'
export default function App() {

  const handleClick = async () => {
    let sendData = await fetch("/api", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({name: "siphan", age: 19})
    })
    let data = await sendData.json()
    console.log("data: ", data)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full border border-gray-200">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Send Your Request
          </h1>
          <p className="text-gray-600">
            Click the button below to send your request
          </p>
        </div>

        <div className="text-center">
          <button 
            onClick={handleClick}
            className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold py-4 px-8 rounded-2xl cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 text-lg w-full"
          >
            <i className="fas fa-paper-plane mr-2"></i>
            Send Request
          </button>
        </div>
      </div>
    </div>
  );
}