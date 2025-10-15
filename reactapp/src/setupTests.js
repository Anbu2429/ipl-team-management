import '@testing-library/jest-dom';
import axios from 'axios';

// Mock axios globally
jest.mock('axios');

// Optional: default behaviors for API calls
axios.get.mockResolvedValue({ data: [] });
axios.post.mockResolvedValue({ data: { id: '1' } });
axios.put.mockResolvedValue({ data: {} });
axios.delete.mockResolvedValue({ data: {} });

// Mock fetch globally if your code uses fetch
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({}),
  })
);
