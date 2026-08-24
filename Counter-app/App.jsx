import React, { useState } from 'react';

// --- Display Sub-tree ---
export function Header() {
  return <h1 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px' }}>Counter App</h1>;
}

export function Counter({ count }) {
  return <div style={{ fontSize: '32px', marginBottom: '20px' }}>{count}</div>;
}

export function Display({ count }) {
  return (
    <div>
      <Header />
      <Counter count={count} />
    </div>
  );
}

// --- Button Sub-tree ---
export function IncrementButton({ onIncrement }) {
  return (
    <button
      onClick={onIncrement}
      style={{
        backgroundColor: '#28a745',
        color: '#fff',
        border: 'none',
        padding: '6px 12px',
        marginRight: '6px',
        borderRadius: '3px',
        cursor: 'pointer',
      }}
    >
      Increment
    </button>
  );
}

export function DecrementButton({ onDecrement }) {
  return (
    <button
      onClick={onDecrement}
      style={{
        backgroundColor: '#dc3545',
        color: '#fff',
        border: 'none',
        padding: '6px 12px',
        borderRadius: '3px',
        cursor: 'pointer',
      }}
    >
      Decrement
    </button>
  );
}

export function Button({ onIncrement, onDecrement }) {
  return (
    <div>
      <IncrementButton onIncrement={onIncrement} />
      <DecrementButton onDecrement={onDecrement} />
    </div>
  );
}

export function ButtonSection({ onIncrement, onDecrement }) {
  return (
    <div>
      <Button onIncrement={onIncrement} onDecrement={onDecrement} />
    </div>
  );
}

// --- Root App Component ---
export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: 'center', fontFamily: 'sans-serif', padding: '40px' }}>
      <Display count={count} />
      <ButtonSection
        onIncrement={() => setCount((prev) => prev + 1)}
        onDecrement={() => setCount((prev) => prev - 1)}
      />
    </div>
  );
}
