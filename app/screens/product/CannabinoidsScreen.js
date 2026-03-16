import React, { useContext } from 'react'
import Cannabinoids from './common/Cannabinoids'
import EnableLocationModal from 'app/components/EnableLocationModal'
import { Context } from '../../contexts/Context'
import { useIsFocused } from '@react-navigation/native'

const CannabinoidsScreen = props => {
  const { util } = useContext(Context)
  const { locationState } = util
  const Focused = useIsFocused()

  const handleButtonClick = async () => {
    props.navigation.navigate('ProductResult')
  }

  const notNow = () => {
    props.navigation.navigate('Home')
  }

  return (
    <>
      <Cannabinoids
        progress={2}
        navigation={props.navigation}
        title="What type of cannabinoids are you interested in using?"
        action="SHOW ME THE BEST"
        onNext={handleButtonClick}
      />
      {Focused == true && locationState === undefined && (
        <EnableLocationModal toNext={() => {}} notNow={() => notNow()} />
      )}
    </>
  )
}

export default CannabinoidsScreen
