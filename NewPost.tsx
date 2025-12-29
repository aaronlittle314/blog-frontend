import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { TextField, Button, Container, Typography } from '@mui/material';

export default function NewPost() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [author, setAuthor] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async () => {
    await axios.post('http://localhost:3000/posts', { title, body, author });
    navigate('/');
  };

  return (
    <Container>
      <Typography variant="h5">Create New Post</Typography>
      <TextField label="Title" fullWidth sx={{ mt: 2 }} value={title} onChange={e => setTitle(e.target.value)} />
      <TextField label="Body" fullWidth multiline rows={4} sx={{ mt: 2 }} value={body} onChange={e => setBody(e.target.value)} />
      <TextField label="Author" fullWidth sx={{ mt: 2 }} value={author} onChange={e => setAuthor(e.target.value)} />
      <Button variant="contained" sx={{ mt: 2 }} onClick={handleSubmit}>Submit</Button>
    </Container>
  );
}