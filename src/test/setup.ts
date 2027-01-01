import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// The pause between the two API requests is real time, so tests skip it.
vi.mock('../utils/wait', () => ({ wait: vi.fn(async () => {}) }));

afterEach(cleanup);
