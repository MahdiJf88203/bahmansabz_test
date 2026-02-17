import { useQuery } from '@tanstack/react-query'
import { getPostComments, getPostTags, getPosts, getPostsByTag } from '../api/posts.api'

export const postKeys = {
  all: ['posts'] as const,
  list: (params: { page: number; limit: number }) => [...postKeys.all, 'list', params] as const,
  tags: () => [...postKeys.all, 'tags'] as const,
  byTag: (params: { tag: string; page: number; limit: number }) => [...postKeys.all, 'tag', params] as const,
  comments: (postId: number) => [...postKeys.all, 'comments', postId] as const,
}

export function usePosts(params: { page: number; limit: number }) {
  return useQuery({
    queryKey: postKeys.list(params),
    queryFn: () => getPosts({ limit: params.limit, skip: (params.page - 1) * params.limit }),
  })
}

export function usePostTags() {
  return useQuery({
    queryKey: postKeys.tags(),
    queryFn: () => getPostTags(),
  })
}

export function usePostsByTag(params: { tag: string; page: number; limit: number }) {
  return useQuery({
    queryKey: postKeys.byTag(params),
    queryFn: () =>
      getPostsByTag({ tag: params.tag, limit: params.limit, skip: (params.page - 1) * params.limit }),
    enabled: params.tag.trim().length > 0,
  })
}

export function usePostComments(postId: number, enabled = true) {
  return useQuery({
    queryKey: postKeys.comments(postId),
    queryFn: () => getPostComments(postId),
    enabled: enabled && Number.isFinite(postId) && postId > 0,
  })
}


