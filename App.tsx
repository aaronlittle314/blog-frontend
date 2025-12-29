import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import type { BlogPost } from './types';
import BlogPostCard from './components/BlogPostCard';
import {
  Button,
  Container,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';

function App() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const navigate = useNavigate();

  const fetchPosts = async () => {
    const res = await axios.get('http://localhost:3000/posts');
    setPosts(res.data);
  };

  const deletePost = async (id: string) => {
    await axios.delete(`http://localhost:3000/posts/${id}`);
    fetchPosts();
  };

  const confirmDelete = (id: string) => {
    setDeleteId(id);
    setOpenDialog(true);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <Container>
      <Typography variant="h4" sx={{ mt: 3 }}>Blog Posts</Typography>
      <Button variant="contained" sx={{ my: 2 }} onClick={() => navigate('/create')}>Create New</Button>
      {posts.length === 0 
        ? <Typography>No blog posts</Typography>
        : posts.map(post => (
            <BlogPostCard key={post._id} post={post} onDelete={() => confirmDelete(post._id)} />
          ))
      }

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Confirm Deletion</DialogTitle>
        <DialogContent>Are you sure you want to delete this blog post?</DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button
            onClick={async () => {
              if (deleteId) await deletePost(deleteId);
              setOpenDialog(false);
            }}
            color="error"
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

export default App;