import Image from "next/image";
import { auth } from "../lib/auth";
import { redirect } from "next/navigation";
import { doLogout } from "../actions";

export default async function Home() {
    const session = await auth()
    console.log("this is the session from /home page");
    console.log(session);

    if (!session?.user) redirect("/")
  return (
    <div className="flex flex-col min-h-screen items-center justify-center">
      <div>
        Hi there from the Home Component
      </div>
      <div>
        Name : {session?.user?.name}
      </div>
      <div>
        <Image src={session?.user?.image} alt="user image" width={100} height={100} />

      </div>
      <form action={doLogout}>
        <button className="bg-blue-200 p-2 border-0 rounded hover:bg-blue-400" type="submit">
            logout
        </button>
      </form>
    </div>
  );
}