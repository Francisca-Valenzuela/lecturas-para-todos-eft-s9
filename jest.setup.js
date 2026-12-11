import '@testing-library/jest-dom'
import { TextDecoder, TextEncoder } from 'node:util'

// jsdom no trae estas APIs y react-router v7 las necesita.
Object.assign(globalThis, { TextEncoder, TextDecoder })