import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { InputField } from './InputField'

describe('InputField', () => {
  test('renders with label and placeholder', () => {
    render(<InputField label="Username" placeholder="Enter username" />)
    expect(screen.getByText('Username')).toBeInTheDocument()
    const input = screen.getByPlaceholderText('Enter username') as HTMLInputElement
    expect(input).toBeInTheDocument()
  })

  test('calls onChange when typing', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()
    render(<InputField onChange={handleChange} placeholder="type here" />)
    const input = screen.getByPlaceholderText('type here')
    await user.type(input, 'hello')
    expect(handleChange).toHaveBeenCalled()
  })

  test('shows error state when invalid with errorMessage', () => {
    render(
      <InputField invalid errorMessage="Invalid input" placeholder="email" />
    )
    expect(screen.getByText('Invalid input')).toBeInTheDocument()
    const input = screen.getByPlaceholderText('email')
    expect(input).toHaveAttribute('aria-invalid', 'true')
  })

  test('clearable button clears value', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()
    const Wrapper = () => {
      const [val, setVal] = React.useState('text')
      return (
        <InputField
          value={val}
          onChange={(e) => { setVal(e.target.value); handleChange(e) }}
          clearable
          placeholder="clear"
        />
      )
    }
    render(<Wrapper />)
    const input = screen.getByPlaceholderText('clear') as HTMLInputElement
    expect(input.value).toBe('text')
    const clearBtn = screen.getByRole('button')
    await user.click(clearBtn)
    expect(handleChange).toHaveBeenCalled()
  })

  test('password toggle toggles visibility', async () => {
    const user = userEvent.setup()
    render(
      <InputField type="password" togglePassword placeholder="pwd" />
    )
    const input = screen.getByPlaceholderText('pwd') as HTMLInputElement
    expect(input.type).toBe('password')
    const toggleBtn = screen.getAllByRole('button').at(-1)!
    await user.click(toggleBtn)
    expect(input.type).toBe('text')
  })
})