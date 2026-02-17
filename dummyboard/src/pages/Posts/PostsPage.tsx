import { Alert, Box, Button, Table, Text } from '@chakra-ui/react'
import { useCallback, useMemo, useState } from 'react'
import { PageWrapper } from '../../components/layout/PageWrapper'
import { Badge } from '../../components/common/Badge'
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton'
import { usePostComments, usePostTags, usePosts, usePostsByTag } from '../../hooks/usePosts'
import type { Post } from '../../types/post.types'
import { truncate } from '../../utils/formatters'

function getReactions(post: Post) {
  if (typeof post.reactions === 'number') {
    return { likes: post.reactions, dislikes: 0 }
  }
  return post.reactions
}

function CommentsInline({ postId, enabled }: { postId: number; enabled: boolean }) {
  const query = usePostComments(postId, enabled)

  if (!enabled) return null
  if (query.isLoading) return <Text className="text-sm text-text-secondary">Loading comments…</Text>
  if (query.isError) return <Text className="text-sm text-text-secondary">Failed to load comments.</Text>

  const comments = query.data?.comments ?? []
  if (!comments.length) return <Text className="text-sm text-text-secondary">No comments.</Text>

  return (
    <Box className="mt-2 flex flex-col gap-2">
      {comments.slice(0, 6).map((c) => (
        <Box key={c.id} className="rounded-xl border border-[rgba(255,255,255,0.06)] bg-bg-tertiary px-3 py-2">
          <Text className="text-xs font-mono text-text-muted">User #{c.user.id}</Text>
          <Text className="mt-1 text-sm text-text-primary">{c.body}</Text>
        </Box>
      ))}
    </Box>
  )
}

export function PostsPage() {
  const [page, setPage] = useState(1)
  const limit = 10

  const [tag, setTag] = useState('')
  const [expanded, setExpanded] = useState<Record<number, boolean>>({})

  const tagsQuery = usePostTags()
  const listQuery = usePosts({ page, limit })
  const byTagQuery = usePostsByTag({ tag, page, limit })
  const activeQuery = tag.trim().length ? byTagQuery : listQuery

  const posts = activeQuery.data?.posts ?? []
  const total = activeQuery.data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / limit))

  const toggleExpand = useCallback((postId: number) => {
    setExpanded((prev) => ({ ...prev, [postId]: !prev[postId] }))
  }, [])

  const rightSlot = (
    <Box className="flex flex-col gap-2">
      <Text className="text-xs font-semibold uppercase tracking-wider text-text-muted">Tags</Text>
      <Box className="flex max-w-[720px] flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setPage(1)
            setTag('')
          }}
          className={[
            'rounded-full px-3 py-1 text-xs font-semibold transition duration-200 ease-soft',
            tag === ''
              ? 'bg-[rgba(79,142,247,0.14)] text-text-primary'
              : 'bg-bg-tertiary text-text-secondary hover:text-text-primary',
          ].join(' ')}
        >
          All
        </button>
        {(tagsQuery.data ?? []).slice(0, 24).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => {
              setPage(1)
              setTag(t)
            }}
            className={[
              'rounded-full px-3 py-1 text-xs font-semibold transition duration-200 ease-soft',
              tag === t
                ? 'bg-[rgba(139,92,246,0.14)] text-text-primary'
                : 'bg-bg-tertiary text-text-secondary hover:text-text-primary',
            ].join(' ')}
          >
            {t}
          </button>
        ))}
      </Box>
    </Box>
  )

  const canPrev = page > 1
  const canNext = page < totalPages

  const header = useMemo(
    () => (
      <Table.Header className="bg-bg-secondary/40">
        <Table.Row>
          <Table.ColumnHeader className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            Title
          </Table.ColumnHeader>
          <Table.ColumnHeader className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            Reactions
          </Table.ColumnHeader>
          <Table.ColumnHeader className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            Views
          </Table.ColumnHeader>
          <Table.ColumnHeader className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            Tags
          </Table.ColumnHeader>
          <Table.ColumnHeader className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            Actions
          </Table.ColumnHeader>
        </Table.Row>
      </Table.Header>
    ),
    [],
  )

  return (
    <PageWrapper title="Posts" description="Posts with tags and inline comments." rightSlot={rightSlot}>
      {activeQuery.isLoading ? (
        <LoadingSkeleton variant="table" />
      ) : activeQuery.isError ? (
        <Alert.Root className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)] p-4 shadow-glass backdrop-blur">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title className="text-text-primary">Failed to load posts</Alert.Title>
            <Alert.Description className="text-text-secondary">Please retry.</Alert.Description>
          </Alert.Content>
          <Button size="sm" variant="outline" className="ml-auto" onClick={() => activeQuery.refetch()}>
            Retry
          </Button>
        </Alert.Root>
      ) : (
        <Box className="overflow-hidden rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)] shadow-glass backdrop-blur">
          <Box className="overflow-x-auto">
            <Table.Root size="sm">
              {header}
              <Table.Body>
                {posts.map((post) => {
                  const reactions = getReactions(post)
                  const isOpen = !!expanded[post.id]
                  return (
                    <>
                      <Table.Row key={post.id} className="hover:bg-bg-tertiary/70">
                        <Table.Cell className="text-sm text-text-primary">
                          {truncate(post.title, 48)}
                        </Table.Cell>
                        <Table.Cell className="text-sm text-text-secondary">
                          <span className="font-mono">👍 {reactions.likes}</span>{' '}
                          <span className="font-mono">👎 {reactions.dislikes}</span>
                        </Table.Cell>
                        <Table.Cell className="text-sm text-text-secondary">
                          <span className="font-mono">{post.views ?? '—'}</span>
                        </Table.Cell>
                        <Table.Cell className="text-sm text-text-secondary">
                          <Box className="flex flex-wrap gap-2">
                            {post.tags.slice(0, 3).map((t) => (
                              <Badge key={t} label={t} tone="neutral" />
                            ))}
                          </Box>
                        </Table.Cell>
                        <Table.Cell>
                          <Button size="sm" variant="outline" onClick={() => toggleExpand(post.id)}>
                            {isOpen ? 'Hide' : 'Comments'}
                          </Button>
                        </Table.Cell>
                      </Table.Row>
                      {isOpen ? (
                        <Table.Row key={`${post.id}-comments`}>
                          <Table.Cell colSpan={5} className="bg-bg-secondary/20">
                            <Text className="text-sm font-semibold text-text-primary">
                              Comments
                            </Text>
                            <CommentsInline postId={post.id} enabled={isOpen} />
                          </Table.Cell>
                        </Table.Row>
                      ) : null}
                    </>
                  )
                })}
              </Table.Body>
            </Table.Root>
          </Box>

          <Box className="flex items-center justify-between border-t border-[rgba(255,255,255,0.06)] px-4 py-3">
            <Box className="text-xs text-text-muted">
              Page <span className="text-text-secondary">{page}</span> of{' '}
              <span className="text-text-secondary">{totalPages}</span>
            </Box>
            <Box className="flex gap-2">
              <Button size="sm" variant="outline" disabled={!canPrev} onClick={() => setPage((p) => Math.max(1, p - 1))}>
                Prev
              </Button>
              <Button size="sm" variant="outline" disabled={!canNext} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>
                Next
              </Button>
            </Box>
          </Box>
        </Box>
      )}
    </PageWrapper>
  )
}

export default PostsPage


