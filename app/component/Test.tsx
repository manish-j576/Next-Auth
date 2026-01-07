"use client";

import { useSession } from "next-auth/react";

export default function Test() {
    const session = useSession();
    console.log("this is the session");
    console.log(session);
    async function handleSend() {  

        console.log("insde handle send");
        const respoosnse = await axios.post("/api/auth/chat", {});
        console.log("this is the respoosnse");
        console.log(respoosnse);
    }
    return (
    <div>
      <h1>This is a test component</h1>
      <button onClick={handleSend}>Send Req</button>
    </div>
  );
}