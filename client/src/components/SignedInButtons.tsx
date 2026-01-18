import {Button} from "@/components/ui/button.tsx";
import {Link} from "react-router-dom";


const SignedInButtons = () => {

  return (
      <Link to="/login">
        <Button variant={"secondary"} className={"w-full text-white border-zinc-200 h-11"}
                aria-label="Sign in">
          Sign In
        </Button>
      </Link>
  )
}

export default SignedInButtons;