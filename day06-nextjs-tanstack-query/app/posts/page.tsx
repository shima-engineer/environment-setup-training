"use client";

import { useQuery } from "@tanstack/react-query";
import { PostList } from "../../features/posts/components/PostList";
import type { Post } from "../../features/posts/types";

export default function Home() {
	async function searchProducts(): Promise<Post[]> {
		const response = await fetch("https://jsonplaceholder.typicode.com/posts");
		if (!response.ok) throw new Error("Failed to fetch posts");
		return response.json();
	}

	const {
		data = [],
		error,
		isPending,
		refetch,
	} = useQuery({
		queryKey: ["post-search"],
		queryFn: () => searchProducts(),
		staleTime: 60 * 1000,
	});

	if (error) return <p>Failed to load posts.</p>;
	if (isPending) return <p>Loading posts...</p>;

	return (
		<main className="p-4">
			<div className="flex justify-between items-center mb-4">
				<h1 className="text-2xl font-bold">投稿一覧</h1>
				<button
					type="button"
					className="px-4 py-2 bg-blue-500 text-white rounded cursor-pointer"
					onClick={() => refetch()}
				>
					再取得
				</button>
			</div>
			<PostList data={data} />
		</main>
	);
}
