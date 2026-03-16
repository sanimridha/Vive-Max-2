import React from 'react'
import ProductGoal from './common/ProductGoal'

const ProductGoalScreen = props => {
  const handleButtonClick = () => {
    props.navigation.navigate('ProductType')
  }

  return (
    <ProductGoal
      navigation={props.navigation}
      progress={1}
      title="What is the primary goal of your cannabis use?"
      subTitle="(Select up to 1)"
      action="NEXT"
      onNext={handleButtonClick}
    />
  )
}

export default ProductGoalScreen
