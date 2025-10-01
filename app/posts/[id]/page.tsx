import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Image from "next/image";
import CommentList from "@/components/CommentList";
import CommentForm from "@/components/CommentForm";
import Link from "next/link";

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();

  // 投稿の詳細を取得
  const { data: post, error } = await supabase
    .from('posts')
    .select(`
      *,
      profiles!posts_user_id_fkey (
        display_name,
        email
      )
    `)
    .eq('id', id)
    .single();

  if (error || !post) {
    notFound();
  }

  // コメント一覧を取得
  const { data: comments } = await supabase
    .from('comments')
    .select(`
      *,
      profiles!comments_user_id_fkey (
        display_name,
        email
      )
    `)
    .eq('post_id', id)
    .order('created_at', { ascending: true });

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link 
        href="/" 
        className="text-blue-600 hover:text-blue-800 mb-4 inline-block"
      >
        ← タイムラインに戻る
      </Link>
      
      <article className="bg-white rounded-lg shadow-md p-6 mb-8">
        {post.image_url && (
          <div className="relative w-full h-64 mb-4 bg-gray-100 rounded-lg overflow-hidden">
            <Image
              src={post.image_url}
              alt={post.title}
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        )}
        
        <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
        
        {post.description && (
          <p className="text-gray-600 mb-4">{post.description}</p>
        )}
        
        <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
          <span>
            投稿者: {post.profiles?.display_name || post.profiles?.email || '匿名'}
          </span>
          <span>{new Date(post.created_at).toLocaleDateString('ja-JP')}</span>
        </div>
        
        <a
          href={post.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          元記事を読む →
        </a>
      </article>
      
      <section className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-6">
          コメント ({comments?.length || 0})
        </h2>
        
        {user ? (
          <CommentForm postId={id} />
        ) : (
          <div className="mb-6 p-4 bg-gray-50 rounded-lg text-center">
            <p className="text-gray-600 mb-2">
              コメントを投稿するには、ログインが必要です。
            </p>
            <Link
              href="/login"
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              ログインする
            </Link>
          </div>
        )}
        
        <CommentList comments={comments || []} />
      </section>
    </div>
  );
}
