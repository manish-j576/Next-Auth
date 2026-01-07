import { auth } from "../lib/auth";
import ClientComponent from "./ClientComponent"

export default async function ServerComponent() {
    const session = await auth()
    console.log("this is the session from /server Component page");
    console.log(session);
  return <ClientComponent session={session} />;
}