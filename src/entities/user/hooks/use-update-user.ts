import {useMutation, UseMutationOptions} from "@tanstack/react-query"
import {updateUser} from "@/entities/user/api"
import {TUser} from "@/entities/user/model"

export const useUpdateUser = (
	options?: UseMutationOptions<TUser, Error, Partial<TUser> & Pick<TUser, "uid">>,
) => {
	const {mutate, isPending} = useMutation({
		mutationFn: (data) => updateUser(data),
		...options,
	})

	return {mutate, isPending}
}
