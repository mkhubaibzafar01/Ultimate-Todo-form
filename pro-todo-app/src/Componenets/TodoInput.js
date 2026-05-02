import React, { useState } from 'react';

const TodoInput = () => {
  const [task,settask] =useState('')
  const [todos,setTodos] = useState([])
  const addTask = () => {
    if(task.trim () === ''){
      alert('Please Stop! Error! Error! Error!')
      return;
    }
    if(todos.length >=5){
      alert('Please Stop! Error! Error! Error!')
      return
    }
    if(task.trim() !== '') {
      setTodos([...todos,{id: Date.now(),  task,completed: false}])
      settask('');
    }
  };
  return (
    <div className='main-wrapper'>
      <h1 className='top-title'>TO-DO LIST</h1>

      <div className='glass-card'>
        <h3 className='card-app-title'>To-Do App</h3>

        <div className='progress-container'>
          <div className='bar-section'>
            <p className='status-text'>Keep it Up!</p>
            <div className='pink-line-bg'>
                <div className='pink-line-fill'></div>
            </div>
          </div>
          <div className='circle-score'>3/4</div>
        </div>

        <div className='input-group'>
          <input 
            className='main-input' 
            type='text' 
            placeholder='Add a new task...' 
            value={task}
            onChange={(e) => settask(e.target.value)}
            onKeyDown={(e) => {if (e.key === 'Enter')addTask();}}
          />
          <button className='add-button' onClick={addTask}>+</button>
        </div>

        {/* --- لسٹ والا حصہ یہاں سے شروع ہوتا ہے --- */}
        <div className='todo-list' style={{ marginTop: '20px' }}>
          {todos.map((item) => (
            <div key={item.id} className='todo-item' style={{
              background: 'rgba(255, 255, 255, 0.1)',
              padding: '12px',
              borderRadius: '15px',
              marginBottom: '10px',
              display: 'flex',
              justifyContent: 'space-between',
              color: 'white'
            }}>
              <span>{item.task}</span>
              <button 
                onClick={() => setTodos(todos.filter(t => t.id !== item.id))}
                style={{ background: 'none', border: 'none', color: '#ff4d94', cursor: 'pointer', fontWeight: 'bold' }}
              >
                X
              </button>
            </div>
          ))}
        </div>
        {/* --- لسٹ والا حصہ یہاں ختم ہوتا ہے --- */}

      </div> {/* glass-card کا خاتمہ */}
    </div> // main-wrapper کا خاتمہ
  );
}; // فنکشن کا خاتمہ


export default TodoInput;