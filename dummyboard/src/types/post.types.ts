export interface PostReactions {
  likes: number
  dislikes: number
}

export interface Post {
  id: number
  title: string
  body: string
  userId: number
  tags: string[]
  reactions: number | PostReactions
  views?: number
}

export interface PostsResponse {
  posts: Post[]
  total: number
  skip: number
  limit: number
}

export interface CommentUser {
  id: number
  username?: string
  fullName?: string
}

export interface Comment {
  id: number
  body: string
  postId: number
  user: CommentUser
}

export interface CommentsResponse {
  comments: Comment[]
  total: number
  skip: number
  limit: number
}


