import type { CommentsResponse, Post, PostsResponse } from '../types/post.types'
import { publicApi } from './axios.config'

export async function getPosts(params: { limit: number; skip: number }) {
  const response = await publicApi.get<PostsResponse>('/posts', {
    params: { limit: params.limit, skip: params.skip },
  })
  return response.data
}

export async function getPostById(id: number) {
  const response = await publicApi.get<Post>(`/posts/${id}`)
  return response.data
}

export async function getPostComments(postId: number) {
  const response = await publicApi.get<CommentsResponse>(`/posts/${postId}/comments`)
  return response.data
}

export async function getPostTags() {
  const response = await publicApi.get<string[]>('/posts/tags')
  return response.data
}

export async function getPostsByTag(params: { tag: string; limit: number; skip: number }) {
  const response = await publicApi.get<PostsResponse>(`/posts/tag/${encodeURIComponent(params.tag)}`, {
    params: { limit: params.limit, skip: params.skip },
  })
  return response.data
}


