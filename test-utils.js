import React from 'react'
import { View as MockView } from 'react-native'
import { render } from '@testing-library/react-native'
import { Context } from './app/contexts/Context'

export const mockAsView = props => <MockView {...props} />
export const renderWithContext = (ui, { contextProps, options }) =>
  render(<Context.Provider {...contextProps}>{ui}</Context.Provider>, options)

const customRender = (ui, options) => render(ui, options)

// re-export everything
export * from '@testing-library/react-native'

// override render method
export { customRender as render }
