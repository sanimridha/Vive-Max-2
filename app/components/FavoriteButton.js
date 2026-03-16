import React, { useContext } from 'react'
import { TouchableOpacity } from 'react-native'
import { FavoriteIcon } from 'app/assets/Svg'
import { Context } from 'app/contexts/Context'
import { deleteFavourite, postFavourite } from '../services/FavoriteApi'

const FavoriteButton = props => {
  const { type, id, style, onCell } = props
  const { util, dispatch } = useContext(Context)

  let isFavorited
  let dispatchType
  switch (type) {
    case 'product':
      isFavorited = util.favoritedProducts[id]
      dispatchType = 'SET_FAVORITED_PRODUCT'
      break
    case 'brand':
      isFavorited = util.favoritedBrands[id]
      dispatchType = 'SET_FAVORITED_BRAND'
      break
    case 'store':
      isFavorited = util.favoritedStores[id]
      dispatchType = 'SET_FAVORITED_STORE'
      break
  }

  const onToggleFavorite = active => {
    const data = {
      type,
      id,
    }
    if (active) {
      postFavourite(data).then(() => {
        dispatch({
          type: dispatchType,
          payload: {
            id,
            active: true,
          },
        })
      })
    } else {
      deleteFavourite({ params: data }).then(() => {
        dispatch({
          type: dispatchType,
          payload: {
            id,
            active: false,
          },
        })
      })
    }
  }

  return (
    <TouchableOpacity style={style} onPress={() => onToggleFavorite(!isFavorited)}>
      <FavoriteIcon
        tintColor={isFavorited ? '#832EA1' : undefined}
        borderColor={onCell ? '#832EA1' : isFavorited ? '#832EA1' : '#12162D'}
        scale={onCell ? 0.67 : 1}
      />
    </TouchableOpacity>
  )
}

export default FavoriteButton
