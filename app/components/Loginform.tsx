"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { doLogin } from "../actions";

export default function Loginform() {

    async function handleSubmit(e : any) {
        e.preventDefault();
        const formdata = new FormData(e.target as HTMLFormElement);
        console.log("form data is " + formdata);
       const response = await doLogin(formdata);
       console.log("response is from login page" + response);
    }
    return (<>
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