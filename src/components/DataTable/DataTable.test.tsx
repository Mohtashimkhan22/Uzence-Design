import React from 'react'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DataTable } from './DataTable'

interface User { id: number; name: string; email: string; age: number }

const data: User[] = [
  { id: 1, name: 'Charlie', email: 'charlie@mail.com', age: 22 },
  { id: 2, name: 'Alice', email: 'alice@mail.com', age: 25 },
  { id: 3, name: 'Bob', email: 'bob@mail.com', age: 30 },
]

const columns = [
  { key: 'name', title: 'Name', dataIndex: 'name' as const, sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email' as const },
  { key: 'age', title: 'Age', dataIndex: 'age' as const, sortable: true },
]

describe('DataTable', () => {
  test('renders rows and columns', () => {
    render(<DataTable<User> data={data} columns={columns} />)
    expect(screen.getByText('Name')).toBeInTheDocument()
    expect(screen.getByText('Email')).toBeInTheDocument()
    expect(screen.getByText('Age')).toBeInTheDocument()
    expect(screen.getByText('Charlie')).toBeInTheDocument()
    expect(screen.getByText('alice@mail.com')).toBeInTheDocument()
  })

  test('shows loading state', () => {
    render(<DataTable<User> data={[]} columns={columns} loading />)
    expect(screen.getByText(/loading/i)).toBeInTheDocument()
  })

  test('shows empty state', () => {
    render(<DataTable<User> data={[]} columns={columns} emptyMessage="No users" />)
    expect(screen.getByText('No users')).toBeInTheDocument()
  })

  test('sorts by column when header clicked', async () => {
    const user = userEvent.setup()
    render(<DataTable<User> data={data} columns={columns} />)
    const header = screen.getByText('Name')
    await user.click(header)
    const rows = screen.getAllByRole('row')
    const bodyRows = rows.slice(1)
    const firstRow = within(bodyRows[0]).getByText(/Alice|Bob|Charlie/)
    expect(firstRow).toHaveTextContent('Alice')
    await user.click(header)
    const firstRowDesc = within(screen.getAllByRole('row')[1]).getByText(/Alice|Bob|Charlie/)
    expect(firstRowDesc).not.toHaveTextContent('Alice')
  })

  test('row selection calls onRowSelect with selected rows', async () => {
    const user = userEvent.setup()
    const onRowSelect = vi.fn()
    render(
      <DataTable<User>
        data={data}
        columns={columns}
        selectable
        onRowSelect={onRowSelect}
      />
    )
    const checkboxes = screen.getAllByRole('checkbox')
    await user.click(checkboxes[0])
    expect(onRowSelect).toHaveBeenCalled()
  })
})
