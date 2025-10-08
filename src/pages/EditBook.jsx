import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import BookForm from '../components/BookForm.jsx';

export default function EditBook({ books, setBooks }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const bookToEdit = books.find((b) => b.id === Number(id));
  const [formData, setFormData] = useState(bookToEdit || {});

  useEffect(() => {
    if (!bookToEdit) navigate('/books');
  }, [bookToEdit, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedBooks = books.map((b) => (b.id === Number(id) ? formData : b));
    setBooks(updatedBooks);
    navigate('/books');
  };

  return (
    <div className="container">
      <h2 className="mb-3">✏️ Edit Book</h2>
      <BookForm formData={formData} setFormData={setFormData} handleSubmit={handleSubmit} />
    </div>
  );
}
