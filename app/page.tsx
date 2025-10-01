import { createClient } from "@/lib/supabase/server";
import PostCard from "@/components/PostCard";
import PostForm from "@/components/PostForm";
import { Post } from "@/types/database";

export const dynamic = 'force-dynamic';

export default async function Home() {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();

  // 投稿一覧を取得（新着順、コメント数付き）
  const { data: posts, error } = await supabase
    .from('posts')
    .select(`
      *,
      profiles (
        display_name,
        email
      ),
      comments (id)
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching posts:', error);
    console.error('Error details:', JSON.stringify(error, null, 2));
  }

  // コメント数を計算
  const postsWithCommentCount: Post[] = posts?.map(post => ({
    ...post,
    comment_count: Array.isArray(post.comments) ? post.comments.length : 0,
    profiles: post.profiles,
  })) || [];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {user && (
        <div className="mb-8">
          <PostForm />
        </div>
      )}
      
      <h1 className="text-3xl font-bold mb-8">タイムライン</h1>
      
      {postsWithCommentCount.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          まだ投稿がありません。最初の記事を共有してみましょう！
        </div>
      ) : (
        <div className="space-y-6">
          {postsWithCommentCount.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
