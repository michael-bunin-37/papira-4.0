import {Button} from "@/shared/ui/button"
import {useSessionSignInWithOAuth} from "@/entities/session"
import {FcGoogle} from "react-icons/fc"

function AuthWithGoogle() {
	const {mutate: signInWithOAuth, isPending: isSignInWithOAuthPending} = useSessionSignInWithOAuth()

	return (
		<Button
			disabled={isSignInWithOAuthPending}
			onClick={() =>
				signInWithOAuth({
					provider: "google",
					options: {
						redirectTo: window.location.origin,
					},
				})
			}
			variant={"outline"}
			className="w-full">
			<FcGoogle size={16} />
			<span>Вхід з Google</span>
		</Button>
	)
}

export {AuthWithGoogle}
