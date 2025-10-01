import { Comment } from '@/types/database';

interface CommentListProps {
  comments: Comment[];
}

export default function CommentList({ comments }: CommentListProps) {
  if (comments.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        まだコメントがありません。最初のコメントを投稿してみましょう!
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => (
        <div key={comment.id} className="border-b border-gray-200 pb-4 last:border-b-0">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium text-gray-900">
              {comment.profiles?.display_name || comment.profiles?.email || '匿名'}
            </span>
            <span className="text-sm text-gray-500">
              {new Date(comment.created_at).toLocaleString('ja-JP')}
            </span>
          </div>
          <p className="text-gray-700 whitespace-pre-wrap">{comment.content}</p>
        </div>
      ))}
    </div>
  );
}
