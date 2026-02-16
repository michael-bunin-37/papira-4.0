import {useForm} from "react-hook-form"
import {formDefaultValues, formSchema, EditorContextValue, TFormSchema} from "../model"

import {useRouter, useParams, useSearchParams} from "next/navigation"
import {zodResolver} from "@hookform/resolvers/zod"
import {TImageElement, Value} from "platejs"
import {useEffect, useState} from "react"
import {usePlateEditor} from "@/plate-editor/hooks"
import {TPlateEditor} from "@/plate-editor"
import toast from "react-hot-toast"
import {getFileBlob, isBlobUrl, isDataImageUrl} from "@/shared/helpers/file.helpers"
import {v4 as uuidv4} from "uuid"
import {CDN_URL} from "@/shared/сonstants/app.constants"
import {useQueryClient} from "@tanstack/react-query"
import {useGetArticle} from "@/entities/article/hooks/use-get-article"
import {useGetCompanyBySlug} from "@/entities/company/hooks/use-get-company-by-slug"
import {usePutArticleResource} from "@/entities/article/hooks/use-put-article-resource"
import {usePatchArticle} from "@/entities/article/hooks/use-patch-article"
import {PatchArticleParams, PostArticleParams} from "@/entities/article"
import {useSession} from "@/entities/session"
import {useGetArticleResourceData} from "@/entities/article/hooks/use-get-article-resource-data"
import {usePostArticle} from "@/entities/article/hooks/use-post-article"

export const useEditor = (): EditorContextValue => {
	// Auth
	const session = useSession()

	// Navigation
	const params = useParams()
	const router = useRouter()
	const searchParams = useSearchParams()
	const queryClient = useQueryClient()

	// Params
	const articleId = searchParams.get("articleId")
	const companyId = "3d83927f-704e-4f2f-b92e-84d56665b91e"

	// Computed Values
	const isEditMode = Boolean(articleId)

	// Form
	const {handleSubmit: onSubmit, ...form} = useForm<TFormSchema>({
		resolver: zodResolver(formSchema),
		defaultValues: formDefaultValues,
	})

	// Plate Editor
	const plateEditor = usePlateEditor()

	// Queries
	const {
		data: article,
		isPending: isArticlePending,
		isFetching: isArticleFetching,
	} = useGetArticle({id: articleId!}, {enabled: isEditMode})

	const {
		data: articleResourceData,
		isPending: isArticleResourceDataPending,
		isFetching: isArticleResourceDataFetching,
	} = useGetArticleResourceData({id: articleId!}, {enabled: isEditMode && Boolean(session)})

	// Mutations
	const {
		mutateAsync: createArticle,
		isPending: isCreateArticlePending,
		isSuccess: isCreateArticleSuccess,
		error: createArticleError,
	} = usePostArticle()

	const {
		mutateAsync: patchArticle,
		isPending: isPatchArticlePending,
		isSuccess: isPatchArticleSuccess,
		error: patchArticleError,
	} = usePatchArticle()

	const {
		mutateAsync: putArticleResource,
		isPending: isPutArticleResourcePending,
		isSuccess: isPutArticleResourceSuccess,
		error: putArticleResourceError,
	} = usePutArticleResource()

	// Computed Values
	const isQueriesFetching = isArticleFetching || isArticleResourceDataFetching

	const isMutationsPending =
		isCreateArticlePending || isPatchArticlePending || isPutArticleResourcePending

	// Handlers
	// Handlers
	const handleSubmit = onSubmit(async (data) => {
		try {
			const optimisticArticleId = articleId || uuidv4()

			// Upload images
			const imageURLs = await toast.promise(
				Promise.all(
					plateEditor.children
						.filter(
							(node) =>
								node.type === "img" &&
								(isBlobUrl((node as TImageElement).url) ||
									isDataImageUrl((node as TImageElement).url)),
						)
						.map(async (node) => {
							const resourceId = uuidv4()
							const element = node as TImageElement
							const blob = await getFileBlob(element.url as string)
							const file = new File([blob], resourceId, {type: blob.type})
							const resourcePath = await putArticleResource({
								articleId: optimisticArticleId,
								resourcesId: resourceId,
								resourceType: "RESOURCE",
								file,
							})

							return {url: `${CDN_URL}/${resourcePath}`, nodeId: element.id}
						}),
				),
				{
					loading: "Завантаження зображень...",
					success: "Зображення завантажені успішно",
					error: (error) => `Помилка завантаження зображень: ${error.message}`,
				},
			)

			// Upload poster
			let posterPath = typeof data.poster === "string" ? data.poster : null
			let optimisticPosterId = uuidv4()
			if (data.poster instanceof File) {
				const resourceId = optimisticPosterId
				const file = new File([data.poster], resourceId, {type: data.poster.type})
				posterPath = await toast.promise(
					putArticleResource({
						articleId: optimisticArticleId,
						resourcesId: optimisticPosterId,
						resourceType: "POSTER",
						file,
					}),
					{
						loading: "Завантаження обкладинки...",
						success: "Обкладинка завантажена успішно",
						error: (error) => `Помилка завантаження обкладинки: ${error.message}`,
					},
				)
			}

			// Update editor value
			const editorValue = plateEditor.children.map((node) => {
				if (imageURLs.length > 0 && node.type === "img") {
					const element = node as TImageElement
					const imageURL = imageURLs.find((image) => image.nodeId === element.id)
					if (imageURL) return {...node, url: imageURL.url} as TImageElement
					else return node
				}
				return node
			})

			const optimisticContentDataId = uuidv4()
			const contentData = plateEditor.api.markdown.serialize({value: editorValue})

			await toast.promise(
				putArticleResource({
					articleId: optimisticArticleId,
					resourcesId: optimisticContentDataId,
					resourceType: "DATA",
					file: new File([contentData], optimisticContentDataId, {
						type: "text/markdown",
					}),
				}),
				{
					loading: "Завантаження контенту...",
					success: "Контент завантажений успішно",
					error: (error) => `Помилка завантаження контенту: ${error.message}`,
				},
			)

			if (!isEditMode) {
				const payload: PostArticleParams = {
					companyId,
					contentPreview: data.contentPreview.trim(),
					posterPath: posterPath!,
					hashTags: [],
					id: optimisticArticleId,
					title: data.title,
					tags: data.tags,
					isPaid: false,
					isPinned: false,
				}

				await createArticle(payload)
				queryClient.invalidateQueries()
				toast.success("Публікацію успішно опубліковано", {duration: Infinity})
			} else {
				const payload: PatchArticleParams = {
					title: data.title,
					contentPreview: data.contentPreview.trim(),
					tags: data.tags,
					isPaid: data.isPaid,
					posterPath: posterPath!,
				}

				await patchArticle({id: articleId!, data: payload})
				queryClient.invalidateQueries()
				toast.success("Публікацію успішно оновлено", {duration: Infinity})
			}

			router.push(`/article/${optimisticArticleId}`)
		} catch (error) {
			toast.error((error as Error).message)
		}
	})

	const handleEditorValueChange = (options: {editor: TPlateEditor; value: Value}) => {
		console.log(options)
	}

	const handleSetEditorValue = (value: Value) => {
		plateEditor.tf.init({
			value,
			autoSelect: "end",
		})
	}

	// Effects
	useEffect(() => {
		if (isEditMode && articleResourceData) {
			try {
				function normalizeTypesBeforeSerialize(
					nodes: any,
					knownTypes = [
						"p",
						"h1",
						"h2",
						"h3",
						"h4",
						"h5",
						"blockquote",
						"ul",
						"ol",
						"li",
						"img",
						"bold",
						"italic",
						"underline",
						"strikethrough",
						"code",
						"link",
						"image",
						"video",
						"audio",
						"table",
						"thead",
						"tbody",
						"tr",
						"td",
						"th",
					],
				) {
					// @ts-ignore
					return nodes.map((node) => {
						if (node.type && !knownTypes.includes(node.type)) {
							return {...node, type: "p"}
						}
						if (node.children) {
							node.children = normalizeTypesBeforeSerialize(node.children, knownTypes)
						}
						return node
					})
				}

				plateEditor.tf.init({
					value: normalizeTypesBeforeSerialize(JSON.parse(articleResourceData)),
					autoSelect: "end",
				})
			} catch (error) {
				try {
					plateEditor.tf.init({
						value: plateEditor.api.markdown.deserialize(articleResourceData),
						autoSelect: "end",
					})
				} catch (error) {}
			}
		}
	}, [isEditMode, articleResourceData, plateEditor])

	useEffect(() => {
		if (isEditMode && article) {
			form.reset({
				title: article.title,
				contentPreview: article.contentPreview,
				tags: article.tags,
				isPaid: article.isPaid || false,
				...(article.posterPath && {poster: `${article.posterPath}`}),
			})
		}
	}, [isEditMode, article])

	return {
		// Values
		...form,
		plateEditor,

		isEditMode,
		isQueriesFetching,
		isMutationsPending,

		submitError:
			createArticleError || createArticleError || patchArticleError || putArticleResourceError,

		// Handlers
		handleSubmit,
		handleEditorValueChange,
		handleSetEditorValue,
	}
}
