import Google from "next-auth/providers/google";
import { doLogin } from "./actions";
import SocialLogin from "./components/SocialLogin";
import Loginform from "./components/Loginform";


export default function Home() {
  
  return (
    <div className=" flex flex-col min-h-screen items-center justify-center">
      <div className="flex flex-col  w-1/2 justify-center items-center h-1/6 gap-4">
        <h1>Web App</h1>
        <Loginform></Loginform>
        <SocialLogin></SocialLogin>
      </div>
    </div>
  );
  }

