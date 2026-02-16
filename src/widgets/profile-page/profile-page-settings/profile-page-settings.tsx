import {ProfileSettingsUpdate} from "@/features/profile/profile-settings-update"
import {cn} from "@/shared/helpers/common.helpers"

type Props = {
	className?: string
}

function ProfilePageSettings({className}: Props) {
	return (
		<div className={cn("space-y-6", className)}>
			<p className="font-medium text-gray-900">Налаштування</p>
			<ProfileSettingsUpdate />
		</div>
	)
}

export {ProfilePageSettings}
