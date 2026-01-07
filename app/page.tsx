import Google from "next-auth/providers/google";
import { doLogin } from "./actions";


export default function Home() {
  
  return (
    <div className=" flex flex-col min-h-screen items-center justify-center">
      <div className="flex flex-col  w-1/2 justify-center items-center h-1/6 gap-4">
        <h1>Web App</h1>
        <form action={doLogin} className="flex flex-col gap-2">
          <button
            className="bg-blue-200 p-2 border-0 rounded hover:bg-blue-400 "
            type="submit"
            name="action"
            value="google"
          >
            Login with Google
          </button>
          <button
            className="bg-green-200 p-2 border-0 rounded hover:bg-green-400 "
            type="submit"
            name="action"
            value="github"
          >
            Login with Github
          </button>
        </form>
      </div>
    </div>
  );
  }

