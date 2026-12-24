import type { Post } from "../types";
import PostItem from "./PostItem";

export function PostList({ data }: { data: Post[] }) {
	return (
		<div>
			{data.map((post) => (
				<PostItem key={post.id} post={post} />
			))}
		</div>
	);
}

export default PostList;
