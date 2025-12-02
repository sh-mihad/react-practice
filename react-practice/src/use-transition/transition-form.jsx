import { useState, useTransition } from "react";
import { UpdateName } from "../utils";

export default function FormForTransition() {
  const [name, setName] = useState("")
  const [error, setError] = useState(null);
  const [isPending, startTransition] = useTransition()
  const handleSubmit = () => {
    startTransition(async () => {
      setError(null)
      try {
        const res = await UpdateName(name)
        console.log(res)
      } catch (error) {
        setError(error)
      } finally {
        console.log("finally you want redirect");
      }


    })
  }
  console.log(error);
  return (
    <div className="max-w-sm mx-auto mt-6 p-6 bg-gray-900 rounded-xl shadow-lg border border-gray-700">
      <label className="block mb-2 text-sm font-medium text-gray-300">Name</label>

      <input
        className="w-full px-4 py-2 mb-4 rounded-lg bg-gray-800 border border-gray-600 text-white 
               focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 
               placeholder-gray-400 transition-all"
        placeholder="Enter name..."
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <button
        onClick={handleSubmit}
        disabled={isPending}
        className={`w-full py-2 rounded-lg font-semibold transition-all 
                ${isPending ? "bg-gray-500 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-600"} 
                text-white`}
      >
        {isPending ? "Updating..." : "Update"}
      </button>

      {error && <p className="mt-4 text-red-400 text-sm">{error}</p>}
    </div>

  )
}
