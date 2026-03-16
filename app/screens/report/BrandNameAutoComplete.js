import React, { memo, useRef } from 'react'
import {
  View,
  Text,
  ScrollView,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  TouchableOpacity,
} from 'react-native'
import Modal from 'react-native-modal'
import Button from 'app/components/Button'
import { windowWidth } from 'app/constants/Layout'
import { NavigatorBackIcon } from 'app/assets/Svg'
import { SpecificCell } from 'app/screens/product/ProductChoice'
import { useBrandNameAutoComplete } from 'app/hooks/ProductHooks'
import styles from './BrandNameAutoCompleteStyle'

const BrandNameAutoComplete = ({ setBrandName }) => {
  const inputRef = useRef()
  const {
    showSearch,
    setState,
    brandName,
    brandData,
    toggleModal,
    inputBrandText,
    changeInputText,
    onChangeBrandText,
  } = useBrandNameAutoComplete()

  const showCustomBrand = inputBrandText === ''

  const onSelected = option => {
    const realText = brandName === option.name ? '' : option.name
    Keyboard.dismiss()
    if (inputRef.current && realText) {
      changeInputText(realText)
      inputRef.current.setNativeProps({ text: realText })
    }
    setState({ brandName: realText })
  }

  const onSubmit = () => {
    if (brandName === inputBrandText) {
      setBrandName(brandName)
      toggleModal()
    } else {
      onPressCustomBrandName()
    }
  }

  const onPressCustomBrandName = () => {
    setState({ brandName: inputBrandText })
    setBrandName(inputBrandText)
    toggleModal()
  }

  const renderTextInput = props => (
    <TouchableOpacity
      onPress={toggleModal}
      style={[styles.brandInputFrame, { borderColor: '#EDEFF4' }]}
    >
      <TextInput
        {...props}
        style={[styles.brandTextInput, styles.selectedText]}
        pointerEvents="none"
        editable={false}
        value={brandName}
        placeholder="Enter brand name"
        placeholderTextColor="#5E5F71"
      />
    </TouchableOpacity>
  )

  const renderItem = item => (
    <SpecificCell
      label={item.name}
      focused={item.name === brandName}
      onPress={() => onSelected(item)}
    />
  )

  return (
    <>
      {renderTextInput()}
      <Modal
        isVisible={showSearch}
        animationIn="slideInRight"
        animationOut="slideOutRight"
        backdropOpacity={0.5}
        deviceWidth={windowWidth}
        style={styles.modalRoot}
      >
        <KeyboardAvoidingView
          keyboardVerticalOffset={Platform.OS == 'ios' ? 10 : 0}
          behavior={Platform.OS == 'ios' ? 'padding' : 'height'}
          style={[styles.modal, { width: windowWidth }]}
        >
          <View style={styles.modalTop}>
            <TouchableOpacity style={styles.modalBack} onPress={toggleModal}>
              <NavigatorBackIcon />
            </TouchableOpacity>
            <Text style={styles.modalLabel} />
          </View>
          <View style={styles.modalContent}>
            <ScrollView keyboardShouldPersistTaps="always" showsVerticalScrollIndicator={false}>
              <View style={[styles.brandInputFrame, { borderColor: '#EDEFF4' }]}>
                <TextInput
                  style={[styles.brandTextInput, styles.selectedText]}
                  ref={inputRef}
                  defaultValue={inputBrandText}
                  placeholder="Search Brand Name"
                  placeholderTextColor="#5E5F71"
                  onChangeText={onChangeBrandText}
                />
              </View>
              <View style={styles.rowWrap}>{brandData.map(renderItem)}</View>
            </ScrollView>
          </View>
          <View style={[styles.modalBottom, showCustomBrand && styles.buttonCollapse]}>
            <Button style={styles.button} disabled={showCustomBrand} onClick={onSubmit}>
              NEXT
            </Button>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </>
  )
}

export default memo(BrandNameAutoComplete)
