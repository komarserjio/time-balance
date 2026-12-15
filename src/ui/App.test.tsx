// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import { IDBFactory } from 'fake-indexeddb'
import { afterEach, expect, it } from 'vitest'
import { openRepository } from '../storage/repository'
import { App } from './App'

afterEach(cleanup)

it('shows an empty Balance on Home when nothing is stored', async () => {
  render(<App openRepository={() => openRepository(new IDBFactory())} />)

  await screen.findByRole('main', { name: 'Home' })
  expect(screen.getByText('You have')).toBeTruthy()
  expect(screen.getByText('0:00')).toBeTruthy()
  expect(screen.getByText('to spend.')).toBeTruthy()
})

it('explains the problem instead of a blank page when storage cannot be opened', async () => {
  render(<App openRepository={() => Promise.reject(new Error('IndexedDB unavailable'))} />)

  const alert = await screen.findByRole('alert')
  expect(alert.textContent).toContain("Can't open your saved data")
  expect(screen.getByRole('button', { name: 'Try again' })).toBeTruthy()
})
