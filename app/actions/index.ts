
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

    const response = await signIn("credentials" , {
        email: formdata.get("email"),
        password: formdata.get("password"),
        redirect : false,
        
    });

    return response;
}