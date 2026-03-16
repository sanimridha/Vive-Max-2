import { useRef } from 'react'
import { LayoutAnimation } from 'react-native'
import { searchBrandNames } from 'app/services/BrandApi'
import { useObjectState } from './BasicHooks'

// Reusable - AutoComplete search brand name hook
export function useBrandNameAutoComplete() {
  const inputBrandText = useRef('')
  const [state, setState] = useObjectState({
    showSearch: false,
    brandName: '',
    brandData: [],
    isNotFound: false,
  })

  const onChangeBrandText = brandName => {
    inputBrandText.current = brandName
    if (brandName.length) {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.linear)
      searchBrandNames(brandName)
        .then(result => {
          if (result.data && result.data.list) {
            setState({ brandData: result.data.list, isNotFound: !result.data.list.length })
          }
        })
        .catch(() => {
          setState({ brandData: [], isNotFound: false })
        })
    } else {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.linear)
      setState({ brandData: [], isNotFound: false })
    }
  }

  const toggleModal = () => {
    setState({ showSearch: !state.showSearch })
  }

  const changeInputText = brandName => {
    inputBrandText.current = brandName
  }

  return {
    ...state,
    setState,
    inputBrandText: inputBrandText.current,
    changeInputText,
    toggleModal,
    onChangeBrandText,
  }
}
