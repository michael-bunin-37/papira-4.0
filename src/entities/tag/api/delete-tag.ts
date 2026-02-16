import {tagApi} from "./tag-api"

export const deleteTag = (keyword: string) => tagApi.delete(`${keyword}`).text()
