import {articleApi} from "./article-api"

export const deleteArticle = (id: string) => articleApi.delete(id).text()
