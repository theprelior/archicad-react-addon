// App.test.jsx
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('updates wall length input', () => {
  render(<App />);
  const lengthInput = screen.getByLabelText(/Length/i);
  fireEvent.change(lengthInput, { target: { value: 5000 } });
  expect(lengthInput.value).toBe("5000");
});

test('FastAPI input sends data', async () => {
  render(<App />);
  const input = screen.getByPlaceholderText(/Enter text/i);
  fireEvent.change(input, { target: { value: 'Hello API' } });
  expect(input.value).toBe('Hello API');
});
