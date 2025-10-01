import Link from 'next/link';
import Image from 'next/image';
import { Post } from '@/types/database';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <Link href={`/posts/${post.id}`}>
      <article className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 cursor-pointer">
        <div className="flex gap-4">
          {post.image_url && (
            <div className="relative w-48 h-32 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
              <Image
                src={post.image_url}
                alt={post.title}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          )}
          <div className="flex-1">
            <h2 className="text-xl font-bold mb-2 hover:text-blue-600 transition-colors">
              {post.title}
            </h2>
            {post.description && (
              <p className="text-gray-600 mb-3 line-clamp-2">
                {post.description}
              </p>
            )}
            <div className="flex items-center justify-between text-sm text-gray-500">
              <span>
                投稿者: {post.profiles?.display_name || post.profiles?.email || '匿名'}
              </span>
              <div className="flex items-center gap-4">
                <span>{new Date(post.created_at).toLocaleDateString('ja-JP')}</span>
                <span>💬 {post.comment_count || 0}</span>
              </div>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
