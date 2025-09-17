import React from 'react';
import './styles.css';
import TodoApp from './ToDoApp';
import ColorPicker from './ColorPicker';
import CartApp from './CartApp';
import PostApp from './PostApp';
import QuizApp from './QuizApp';

function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Bài thực hành ReactJS</h1>

      <section>
        <h2>Bài 1: To-do List</h2>
        <TodoApp />
      </section>

      <section>
        <h2>Bài 2: Bộ chọn màu</h2>
        <ColorPicker />
      </section>

      <section>
        <h2>Bài 3: Giỏ hàng</h2>
        <CartApp />
      </section>

      <section>
        <h2>Bài 4: Like/Dislike Post</h2>
        <PostApp />
      </section>

      <section>
        <h2>Bài 5: Quiz App</h2>
        <QuizApp />
      </section>
    </div>
  );
}

export default App;

