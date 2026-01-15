"use client";
import { useState } from "react";
import { doLogin } from "../actions";
import { useRouter } from "next/navigation";

export default function Loginform() {
  const router = useRouter()
  const [error , setError] = useState("")  
        async function handleSubmit(e : any) {

          console.log("Step 1: Handle submit pressed")
        e.preventDefault();
        try{
          const formdata = new FormData(e.target as HTMLFormElement);
          console.log("Step 2 : form data fetched ");
          console.log(formdata)
          console.log("Step 3: Send the request to the server action");
          const response = await doLogin(formdata); 

          if(response?.error){
            console.log("control reach here 2");
                console.log(response.error);
          }else{
            console.log("control reach here 1")
            router.push("/home")
          }
        }catch(err){
          console.log("Unexpected error during login", err);
          setError("Something went wrong. Please try again.");
        }
    }
    return (<>
    { error && <h2 className="text-xl text-red-600">{error}</h2>}
      <form onSubmit={handleSubmit}  className="flex flex-col gap-2">
        <input
          className="bg-gray-200 p-2 border-0 rounded"
          type="email"
          name="email"
          placeholder="Email"
          />
        <input
          className="bg-gray-200 p-2 border-0 rounded"
          type="password"
          name="password"
          placeholder="Password"
        />
        <button
          className="bg-blue-200 p-2 border-0 rounded hover:bg-blue-400 "
          type="submit"
          >
          Login
        </button>
        </form>
            </>
        )
        
        
        }