
"use server";
import { error } from "console";
import { signOut } from "../lib/auth";
import { getUser } from "../lib/users";
import { signIn } from "@/app/lib/auth";
import { AuthError } from "next-auth";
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


export async function doLogin(formData: FormData) {
  try {
    if (formData.get("email")=="" || formData.get("password") == undefined){
        return {error : "Enter a value"}
    }
      // we check the user first in the server action before making a nextAuth  signIn request
      const user = await getUser(formData?.get("email") as string);
              if (!user) {
              return {error : "User not found"}
              }
    

              //make the signin request here to nextAuth 
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirect: false,
    });

    // return success if the login succeed to the FE 
    return { success: true };
  } catch (err) {

    // if any error is returned from the next auth file
    if (err instanceof AuthError) {
      return { error: "Invalid email or password" };
    }

    return { error: "Something went wrong. Please try again." };
  }
}