import type React from 'react';
import { memo } from 'react';
import { useGetCommentsQuery } from '../../../entities/api/commentsApi';

const CommentList: React.FC<{ postId: number }> = ({ postId }) => {
  const { data: commentsData, isLoading } = useGetCommentsQuery({ id: postId });

  if (isLoading) return <div>Загрузка комментариев ...</div>;

  return (
    <div>
      <ul>
        {commentsData?.map((comment) => (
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
