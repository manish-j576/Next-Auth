import { doSocialLogin } from "../actions";

export default function SocialLogin() {
    return (
      <form action={doSocialLogin} className="flex flex-col gap-2">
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
    );}