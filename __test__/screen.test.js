import React, { useReducer } from 'react'
import { screen, fireEvent, render } from '@testing-library/react-native'
import { Context } from '../app/contexts/Context'
import { server } from './__mocks__/server'
import rootReducer, { initialState } from '../app/reducers/rootReducer'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NavigationContainer } from '@react-navigation/native'
import LearnDiscoverScreen from '../app/screens/learn/LearnDiscoverScreen'
import LearnImpactDetailListScreen from '../app/screens/learn/LearnImpactDetailListScreen'
import { impactData, impactDetailData, matchesProductDiscovery } from './__mocks__/mockData'
import HomeScreen from '../app/screens/HomeScreen'
import ProductGoalScreen from '../app/screens/product/ProductGoalScreen'
import ProductTypeScreen from '../app/screens/product/ProductTypeScreen'
import CannabinoidsScreen from '../app/screens/product/CannabinoidsScreen'
import ProductResultScreen from '../app/screens/product/ProductResultScreen'

const { Navigator, Screen } = createNativeStackNavigator()

describe('Screens Flows', () => {
  beforeAll(() => server.listen())

  afterEach(() => server.resetHandlers())

  afterAll(() => server.close())

  describe('LearnDiscover flow', () => {
    test('Screen are render, show data and transitions from LearnDiscover to LearnImpactDetailList', async () => {
      const Component = () => {
        const [state, dispatch] = useReducer(rootReducer, {
          ...initialState,
          user: { ...initialState.user, jointly_rank: { report_count: 4 } },
        })
        return (
          <Context.Provider value={{ ...state, dispatch }}>
            <NavigationContainer>
              <Navigator>
                <Screen name="LearnDiscover" component={LearnDiscoverScreen} />
                <Screen name="LearnImpactDetailList" component={LearnImpactDetailListScreen} />
              </Navigator>
            </NavigationContainer>
          </Context.Provider>
        )
      }

      render(<Component />)

      // check renders LearnDiscover screen
      await screen.findByTestId('renderImpact')
      // check apis response is written and shows ranked cells
      const rankCell0 = await screen.findByTestId('learn-ranked-cell 0')
      // checks specific value for first element
      const rankCell0Text = await screen.findByTestId('learn-ranked-cell 0 value')
      expect(rankCell0Text).toHaveTextContent(
        Math.round((impactData[0].top_performing_sub_factor.score + Number.EPSILON) * 10) / 10,
      )
      // triggers change screens to LearnImpactDetailList
      fireEvent.press(rankCell0)

      // checks screen renders
      await screen.findAllByTestId('impact-experience')

      // checkes specific value for first element
      const impactCell0Text = await screen.findByTestId('impact-details-cell 0')
      expect(impactCell0Text).toHaveTextContent(
        `${impactDetailData.rating_graph[0].name} (${impactDetailData.rating_graph[0].reports})`,
      )
    })
  })

  describe('Homescreen jointly matches flow', () => {
    test('Screen renders, transitions to filters and product result', async () => {
      const Component = () => {
        const [state, dispatch] = useReducer(rootReducer, {
          ...initialState,
        })
        return (
          <Context.Provider value={{ ...state, dispatch }}>
            <NavigationContainer>
              <Navigator>
                <Screen name="Home" component={HomeScreen} />
                <Screen name="ProductGoal" component={ProductGoalScreen} />
                <Screen name="ProductType" component={ProductTypeScreen} />
                <Screen name="Cannabinoids" component={CannabinoidsScreen} />
                <Screen name="ProductResult" component={ProductResultScreen} />
              </Navigator>
            </NavigationContainer>
          </Context.Provider>
        )
      }

      render(<Component />)

      // check renders Homescreen screen
      await screen.findByTestId('Homescreen')
      // renders matches button
      const matchesButton = await screen.findByTestId('matchesButton')
      // press matches button
      fireEvent.press(matchesButton)
      // find and press 'improve your sleep'
      const improveYourSleepButton = await screen.findByText('Improve Your Sleep')
      fireEvent.press(improveYourSleepButton)
      // go next
      const nextButtonProductGoalScreen = await screen.findByText('NEXT')
      expect(nextButtonProductGoalScreen).toBeEnabled()
      fireEvent.press(nextButtonProductGoalScreen)
      // find and press 'Vape Oil'
      const vapeOilButton = await screen.findByText('Vape Oil')
      fireEvent.press(vapeOilButton)
      // go next
      const nextButtonProductTypeScreen = await screen.findByTestId('nextButtonProductTypeScreen')
      expect(nextButtonProductTypeScreen).toBeEnabled()
      fireEvent.press(nextButtonProductTypeScreen)
      // find and press 'CBC'
      const CBCButton = await screen.findByText('CBC')
      fireEvent.press(CBCButton)
      // go next
      const nextButtonCannabinoidScreen = await screen.findByTestId('nextButtonCannabinoidScreen')
      expect(nextButtonCannabinoidScreen).toBeEnabled()
      fireEvent.press(nextButtonCannabinoidScreen)
      // find 3 product cards
      const productListCell = await screen.findAllByTestId('product cell')
      expect(productListCell).toHaveLength(matchesProductDiscovery.selectedProducts.length)
    })
  })
})
