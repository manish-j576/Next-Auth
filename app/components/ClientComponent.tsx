"use client";

export default function ClientComponent({session} : {session : any}) {
        console.log("this is the session from client component final");
        console.log(session);
  return (
    <div>
     from client component 
     <h2>Name : {session?.user?.name}</h2>
      <br />
    </div>
  );
}