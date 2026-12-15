// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import { IDBFactory } from 'fake-indexeddb'
import { afterEach, expect, it } from 'vitest'
import { openRepository } from '../storage/repository'
import { App } from './App'

afterEach(cleanup)

it('shows an empty Balance on Home when nothing is stored', async () => {
  const repository = await openRepository(new IDBFactory())
  render(<App repository={repository} />)

  await screen.findByRole('main', { name: 'Home' })
  expect(screen.getByText('You have')).toBeTruthy()
  expect(screen.getByText('0:00')).toBeTruthy()
  expect(screen.getByText('to spend.')).toBeTruthy()
})
