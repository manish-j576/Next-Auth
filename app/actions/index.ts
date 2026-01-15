
"use server";
import { signOut } from "../lib/auth";
import { signIn } from "../lib/auth";
export async function doSocialLogin(formdata : any) {
    console.log("login");
    const action = formdata.get("action");
    console.log("action is " + action);
    await signIn(action , {redirectTo: "/home"});
}

export async function doLogout() {
    await signOut({redirectTo: "/"});
    console.log("logout");
}
export async function doLogin(formdata : any) {
    try{
          console.log("Step 4: Request reach login server action with form data below");
          console.log(formdata)
          
          console.log("Step 5: Signin Request send to the nextAuth");
        const response = await signIn("credentials" , {
            email: formdata.get("email"),
            password: formdata.get("password"),
            redirect : false,
            
        });

        console.log("this is resposne from login server action")
        console.log(response)
        if(response.error){
            console.log(response.error)
            return {error : response.error}
        }
        return response;
    }catch(error){
        console.log(error)
    }
}