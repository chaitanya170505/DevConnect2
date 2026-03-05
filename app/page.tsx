import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import PostFeed from "@/features/post/PostFeed";

export default function HomePage() {
  return (
    <div>
      <Navbar />

      <div className="flex">
        <Sidebar />
        <PostFeed />
      </div>
    </div>
  );
}