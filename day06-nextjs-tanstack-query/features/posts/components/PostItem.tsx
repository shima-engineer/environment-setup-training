import type { Post } from "../types";

const PostItem = ({
	post,
}: {
	post: Post;
}) => {
	return (
		<div className="border p-4 mb-4 rounded-2xl">
			<h2>タイトル：{post.title}</h2>
			<p>内容：{post.body}</p>
		</div>
	);
};

export default PostItem;
