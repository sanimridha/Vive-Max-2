import * as React from 'react'
import { screen, fireEvent, render } from '@testing-library/react-native'
import MobMatchesButton from '../../app/components/MobMatchesButton'

jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper')

describe('Testing matches button on homescreen', () => {
  test('matches button renders and execute action', async () => {
    const navigation = {
      navigate: jest.fn(),
      addListener: jest.fn().mockImplementation((event, callback) => {
        callback()
        return {
          remove: jest.fn(),
        }
      }),
    }

    const onPress = jest.fn()

    render(<MobMatchesButton navigation={navigation} onPress={onPress} />)

    const matchesButton = await screen.findByTestId('matchesButton')
    fireEvent.press(matchesButton)
    expect(onPress.mock.calls.length).toBe(1)
  })
})
