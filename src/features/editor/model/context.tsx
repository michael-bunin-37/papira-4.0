import {createContext, ReactNode} from "react"
import {EditorContextValue} from "./types"

export const EditorContext = createContext<EditorContextValue | null>(
	null,
)

// function EditorProvider({children}: EditorProviderProps) {
// 	// // State
// 	// const {session} = useSessionStore()
// 	// const params = useParams()
// 	// const router = useRouter()
// 	// const searchParams = useSearchParams()
// 	// const feedPostId = searchParams.get("feedPostId")
// 	// const publisherSlug = params.slug as string
// 	// const editor = useSlateEditor()
// 	// const {handleSubmit: onSubmit, ...form} = useForm<TFormSchema>({
// 	// 	resolver: zodResolver(formSchema),
// 	// 	defaultValues: formDefaultValues,
// 	// })
// 	// const isEditMode = Boolean(feedPostId)
// 	// // Queries
// 	// const {data: feedPost, isFetching: isFeedPostFetching} = useGetFeedPost(
// 	// 	{id: feedPostId!},
// 	// 	{enabled: isEditMode},
// 	// )
// 	// const {data: publisher, isFetching: isPublisherFetching} = useGetPublisherBySlug(publisherSlug, {
// 	// 	enabled: Boolean(publisherSlug),
// 	// })
// 	// const {data: feedPostResourceData, isFetching: isFeedPostResourceDataFetching} =
// 	// 	useGetFeedPostResourceData({id: feedPostId!}, {enabled: isEditMode && Boolean(session)})
// 	// // Mutations
// 	// const {mutateAsync: createFeedPost, isPending: isCreateFeedPostPending} = useCreateFeedPost()
// 	// const {
// 	// 	mutateAsync: createFeedPostResourcePoster,
// 	// 	isPending: isCreateFeedPostResourcePosterPending,
// 	// } = useCreateFeedPostResourcePoster()
// 	// const {mutateAsync: createFeedPostResourceData, isPending: isCreateFeedPostResourceDataPending} =
// 	// 	useCreateFeedPostResourceData()
// 	// const {mutateAsync: patchFeedPost, isPending: isPatchFeedPostPending} = usePatchFeedPost()
// 	// const {mutateAsync: putFeedPostResource, isPending: isPutFeedPostResourcePending} =
// 	// 	usePutFeedPostResource()
// 	// // Computed Values
// 	// const isMutationsPending =
// 	// 	isCreateFeedPostPending ||
// 	// 	isCreateFeedPostResourcePosterPending ||
// 	// 	isCreateFeedPostResourceDataPending ||
// 	// 	isPatchFeedPostPending ||
// 	// 	isPutFeedPostResourcePending
// 	// const isQueriesFetching =
// 	// 	isFeedPostFetching || isPublisherFetching || isFeedPostResourceDataFetching
// 	// // Helper functions
// 	// const _validate = (data: TFormSchema) => {
// 	// 	let message: string | null = null
// 	// 	let isValid: boolean = true
// 	// 	const dataValidation = validateData({editor, data})
// 	// 	if (!dataValidation.isValid) {
// 	// 		message = dataValidation.message
// 	// 		isValid = false
// 	// 	}
// 	// 	if (!publisher) {
// 	// 		message = "Publisher not found"
// 	// 		isValid = false
// 	// 	}
// 	// 	return {
// 	// 		message,
// 	// 		isValid,
// 	// 	}
// 	// }
// 	// const _collectBlobUrls = () => {
// 	// 	const resourceBase64Urls: Array<{URI: string; optimisticId: string}> = []
// 	// 	editor.children.forEach((child) => {
// 	// 		const element = child as Element
// 	// 		const hasChildren = element.children && element.children.length > 0
// 	// 		if (hasChildren) {
// 	// 			element.children.forEach((child) => {
// 	// 				const childElement = child as Element
// 	// 				if (
// 	// 					childElement.type === "image" &&
// 	// 					(isBlobUrl(childElement.url) || isDataImageUrl(childElement.url))
// 	// 				) {
// 	// 					resourceBase64Urls.push({URI: childElement.url, optimisticId: uuidv4()})
// 	// 				}
// 	// 			})
// 	// 		} else if (
// 	// 			element.type === "image" &&
// 	// 			(isBlobUrl(element.url) || isDataImageUrl(element.url))
// 	// 		) {
// 	// 			resourceBase64Urls.push({URI: element.url, optimisticId: uuidv4()})
// 	// 		}
// 	// 	})
// 	// 	return resourceBase64Urls
// 	// }
// 	// const _uploadResources = async (
// 	// 	resourceBase64Urls: Array<{URI: string; optimisticId: string}>,
// 	// 	articleId: string,
// 	// ) => {
// 	// 	if (resourceBase64Urls.length === 0) return []
// 	// 	return await toast.promise(
// 	// 		Promise.all(
// 	// 			resourceBase64Urls.map(({URI, optimisticId}) =>
// 	// 				getFileBlob(URI).then((blob) => {
// 	// 					const file = new File([blob], optimisticId, {type: blob.type})
// 	// 					return putFeedPostResource({
// 	// 						articleId,
// 	// 						resourceType: "RESOURCE",
// 	// 						resourcesId: optimisticId,
// 	// 						file,
// 	// 					})
// 	// 				}),
// 	// 			),
// 	// 		),
// 	// 		{
// 	// 			loading: "Завантаження ресурсів...",
// 	// 			success: "Ресурси завантажені",
// 	// 			error: "Помилка при завантаженні ресурсів",
// 	// 		},
// 	// 		{duration: Infinity},
// 	// 	)
// 	// }
// 	// const _uploadPoster = async (poster: File, articleId: string) => {
// 	// 	const posterOptimisticId = uuidv4()
// 	// 	return await toast.promise(
// 	// 		putFeedPostResource({
// 	// 			articleId,
// 	// 			resourceType: "POSTER",
// 	// 			resourcesId: posterOptimisticId,
// 	// 			file: new File([poster], posterOptimisticId, {type: poster.type}),
// 	// 		}),
// 	// 		{
// 	// 			loading: "Завантаження обкладинки...",
// 	// 			success: "Обкладинка завантажена",
// 	// 			error: "Помилка під час завантаження обкладинки",
// 	// 		},
// 	// 		{duration: Infinity},
// 	// 	)
// 	// }
// 	// const _updateContentWithResourcePaths = (
// 	// 	resourceBase64Urls: Array<{URI: string; optimisticId: string}>,
// 	// 	resourcePaths: string[],
// 	// ) => {
// 	// 	return editor.children.map((child) => {
// 	// 		const element = child as Element
// 	// 		const hasChildren = element.children && element.children.length > 0
// 	// 		if (hasChildren) {
// 	// 			return {
// 	// 				...element,
// 	// 				children: element.children.map((child) => {
// 	// 					const childElement = child as Element
// 	// 					if (
// 	// 						childElement.type === "image" &&
// 	// 						(isBlobUrl(childElement.url) || isDataImageUrl(childElement.url))
// 	// 					) {
// 	// 						const index = resourceBase64Urls.findIndex(({URI}) => URI === childElement.url)
// 	// 						if (index !== -1 && resourcePaths[index]) {
// 	// 							return {...childElement, url: resourcePaths[index]}
// 	// 						}
// 	// 					}
// 	// 					return childElement
// 	// 				}),
// 	// 			}
// 	// 		} else if (
// 	// 			element.type === "image" &&
// 	// 			(isBlobUrl(element.url) || isDataImageUrl(element.url))
// 	// 		) {
// 	// 			const index = resourceBase64Urls.findIndex(({URI}) => URI === element.url)
// 	// 			if (index !== -1 && resourcePaths[index]) {
// 	// 				return {...element, url: resourcePaths[index]}
// 	// 			}
// 	// 		}
// 	// 		return element
// 	// 	})
// 	// }
// 	// const _uploadContentData = async (content: any, articleId: string) => {
// 	// 	return await toast.promise(
// 	// 		putFeedPostResource({
// 	// 			articleId,
// 	// 			resourceType: "DATA",
// 	// 			resourcesId: uuidv4(),
// 	// 			file: new File([JSON.stringify(content)], uuidv4(), {type: "application/json"}),
// 	// 		}),
// 	// 		{
// 	// 			loading: "Завантаження контенту...",
// 	// 			success: "Контент завантажений",
// 	// 			error: "Помилка під час завантаження контенту",
// 	// 		},
// 	// 		{duration: Infinity},
// 	// 	)
// 	// }
// 	// // Handlers
// 	// const handleSubmit = onSubmit((data) => {
// 	// 	// Validate
// 	// 	const validation = _validate(data)
// 	// 	if (!validation.isValid) return toast.error(validation.message)
// 	// 	if (isEditMode) handleEdit(data)
// 	// 	else handlePublish(data)
// 	// })
// 	// const handlePublish = async (data: TFormSchema) => {
// 	// 	try {
// 	// 		const optimisticArticleId = uuidv4()
// 	// 		const resourceBase64Urls = _collectBlobUrls()
// 	// 		// Upload resources
// 	// 		const resourcePaths = await _uploadResources(resourceBase64Urls, optimisticArticleId)
// 	// 		// Upload poster
// 	// 		console.debug("Постер даних:", data.poster)
// 	// 		const posterPath = await _uploadPoster(data.poster as File, optimisticArticleId)
// 	// 		// Update content with new resource paths
// 	// 		const content = _updateContentWithResourcePaths(resourceBase64Urls, resourcePaths)
// 	// 		// Upload content data
// 	// 		await _uploadContentData(content, optimisticArticleId)
// 	// 		const payload: PostFeedPostParams = {
// 	// 			companyId: publisher!.id,
// 	// 			contentPreview: data.contentPreview.trim(),
// 	// 			posterPath,
// 	// 			hashTags: [],
// 	// 			id: optimisticArticleId,
// 	// 			title: data.title,
// 	// 			tags: data.tags,
// 	// 			isPaid: false,
// 	// 			isPinned: false,
// 	// 		}
// 	// 		await createFeedPost(payload)
// 	// 		toast.success("Публікацію успішно опубліковано", {duration: Infinity})
// 	// 		router.push(`/feed-post/${optimisticArticleId}`)
// 	// 	} catch (error) {
// 	// 		toast.error((error as Error).message)
// 	// 	}
// 	// }
// 	// const handleEdit = async (data: TFormSchema) => {
// 	// 	try {
// 	// 		const resourceBase64Urls = _collectBlobUrls()
// 	// 		// Upload new resources if any
// 	// 		const resourcePaths = await _uploadResources(resourceBase64Urls, feedPostId!)
// 	// 		// Update poster if it's a new file
// 	// 		let posterPath: string | undefined
// 	// 		if (data.poster instanceof File) {
// 	// 			posterPath = await _uploadPoster(data.poster, feedPostId!)
// 	// 		}
// 	// 		// Update content with new resource paths
// 	// 		const content = _updateContentWithResourcePaths(resourceBase64Urls, resourcePaths)
// 	// 		// Upload updated content
// 	// 		await _uploadContentData(content, feedPostId!)
// 	// 		// Update feed post metadata
// 	// 		const payload: PatchFeedPostParams = {
// 	// 			title: data.title,
// 	// 			contentPreview: data.contentPreview.trim(),
// 	// 			tags: data.tags,
// 	// 			isPaid: data.isPaid,
// 	// 			...(posterPath && {posterPath}),
// 	// 		}
// 	// 		await patchFeedPost({id: feedPostId!, data: payload})
// 	// 		toast.success("Публікацію успішно оновлено", {duration: Infinity})
// 	// 		router.push(`/feed-post/${feedPostId}`)
// 	// 	} catch (error) {
// 	// 		toast.error((error as Error).message)
// 	// 	}
// 	// }
// 	// // Effects
// 	// useEffect(() => {
// 	// 	if (feedPost) {
// 	// 		form.reset({
// 	// 			title: feedPost.title,
// 	// 			contentPreview: feedPost.contentPreview,
// 	// 			tags: feedPost.tags,
// 	// 			isPaid: feedPost.isPaid || false,
// 	// 			poster: `${CDN_URL}/${feedPost.posterId}`,
// 	// 		})
// 	// 	}
// 	// }, [feedPost])
// 	// useEffect(() => {
// 	// 	if (feedPostResourceData) {
// 	// 		try {
// 	// 			const json = JSON.parse(feedPostResourceData) as Array<Element>
// 	// 			editor.removeNodes({
// 	// 				at: {
// 	// 					anchor: {path: [0, 0], offset: 0},
// 	// 					focus: {path: [editor.children.length - 1, 0], offset: 0},
// 	// 				},
// 	// 			})
// 	// 			editor.insertNodes(json)
// 	// 		} catch (error) {
// 	// 			Transforms.delete(editor, {
// 	// 				at: {anchor: Editor.start(editor, []), focus: Editor.end(editor, [])},
// 	// 			})
// 	// 			;(async () => {
// 	// 				const html = await marked.parse(feedPostResourceData)
// 	// 				const dataTransfer = new DataTransfer()
// 	// 				dataTransfer.setData("text/html", html)
// 	// 				editor.insertData(dataTransfer)
// 	// 			})()
// 	// 		}
// 	// 	}
// 	// }, [feedPostResourceData])
// 	// // Value
// 	// const value: EditorContextValue = {
// 	// 	...form,
// 	// 	editor,
// 	// 	handleSubmit,
// 	// 	isEditMode,
// 	// 	isMutationsPending,
// 	// 	isQueriesFetching,
// 	// }
// 	// return (
// 	// 	<EditorContext.Provider value={value}>
// 	// 		{children}
// 	// 	</EditorContext.Provider>
// 	// )
