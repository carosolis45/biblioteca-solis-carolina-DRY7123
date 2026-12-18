import { TextEncoder, TextDecoder } from 'util';
import '@testing-library/jest-dom';
import { server } from './mocks/server';

global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
