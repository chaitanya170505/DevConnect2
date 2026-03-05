interface PostCardProps {
  username: string;
  content: string;
}

const PostCard = ({ username, content }: PostCardProps) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md mb-4">
      <h3 className="font-semibold text-lg mb-2">{username}</h3>
      <p className="text-gray-700">{content}</p>
      <div className="flex gap-6 mt-4 text-sm text-gray-500">
        <button className="hover:text-blue-500">Like</button>
        <button className="hover:text-blue-500">Comment</button>
      </div>
    </div>
  );
};

export default PostCard;