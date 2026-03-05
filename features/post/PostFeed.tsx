import PostCard from "@/components/post/PostCard";

const PostFeed = () => {
  const dummyPosts = [
    { id: 1, username: "Chaitanya", content: "Building a full stack app 🚀" },
    { id: 2, username: "Rahul", content: "Spring Boot + Next.js 🔥" },
  ];

  return (
    <div className="flex-1 p-8">
      {dummyPosts.map((post) => (
        <PostCard
          key={post.id}
          username={post.username}
          content={post.content}
        />
      ))}
    </div>
  );
};

export default PostFeed;