import type { BlogPost } from '../types';
import { Card, CardContent, Typography, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { useNavigate } from 'react-router-dom';

interface Props {
  post: BlogPost;
  onDelete: () => void;
}

export default function BlogPostCard({ post, onDelete }: Props) {
  const navigate = useNavigate();

  return (
    <Card sx={{ my: 2 }}>
      <CardContent>
        <Typography variant="h6">{post.title}</Typography>
        <Typography variant="body2">{post.body}</Typography>
        <Typography variant="caption">
          By {post.author} on {new Date(post.date).toLocaleDateString()}
        </Typography>
        <IconButton onClick={onDelete}>
          <DeleteIcon />
        </IconButton>
        <IconButton onClick={() => navigate(`/edit/${post._id}`)}>
          <EditIcon />
        </IconButton>
      </CardContent>
    </Card>
  );
}