import type React from 'react';
import { memo, useEffect, useState } from 'react';

const CommentList: React.FC<{ postId: number }> = ({ postId }) => {
  interface IComment {
    id: number;
    body: string;
    email: string;
  }

  const [comments, setComments] = useState<IComment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`)
      .then((res) => res.json())
      .then((data) => {
        setComments(data);
        setLoading(false);
      });
  }, [postId]);

  if (loading) return <div>Загрузка комментариев ...</div>;

  return (
    <div>
      <ul>
        {comments.map((comment) => (
          <li key={comment.id} style={{ marginBottom: '15px' }}>
            <strong>{comment.email}:</strong>
            {comment.body}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default memo(CommentList);
