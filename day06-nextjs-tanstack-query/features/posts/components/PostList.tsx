import PostItem from './PostItem'
import type { Posts } from '../types'


export function PostList({data}: {data: Posts[]}) {

  return (
    <div>
      {data.map((post) => (
        <PostItem key={post.id} post={post} />
      ))}
    </div>
  )
}

export default PostList