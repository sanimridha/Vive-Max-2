import React from 'react'
import ProductType from './common/ProductType'

const ProductTypeScreen = props => {
  const handleButtonClick = () => {
    props.navigation.navigate('Cannabinoids')
  }

  return (
    <ProductType
      progress={2}
      navigation={props.navigation}
      title="What type of product are you interested in using?"
      action="NEXT"
      onNext={handleButtonClick}
    />
  )
}

export default ProductTypeScreen
