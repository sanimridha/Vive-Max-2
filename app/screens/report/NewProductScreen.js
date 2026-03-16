import React, { useState, useContext, useRef } from 'react'
import {
  View,
  SafeAreaView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Text,
  ActionSheetIOS,
  Alert,
  Image,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native'
import { Input } from 'app/components/Input'
import Button from 'app/components/Button'
import { CommonStyles, ReportStyles } from 'app/assets/Styles'
import { ProductImage, NavigatorBackIcon, RightArrow } from 'app/assets/Svg'
import DropDownPicker from 'app/components/DropDownPicker'
import { cannabinoidsData, cannabinoidsListWithDosage } from 'app/constants/Data'
import { showError } from 'app/utils/Toast'
import ImagePicker from 'react-native-image-crop-picker'
import { windowWidth, windowHeight } from 'app/constants/Layout'
import { ArrowDownIcon, CloseModalIcon } from '../../assets/Svg'
import MultipleCardChoice from 'app/components/MultipleCardChoice'
import { NavigationContext } from '@react-navigation/native'
import {
  check,
  PERMISSIONS,
  RESULTS,
  openLimitedPhotoLibraryPicker,
  request,
} from 'react-native-permissions'
import Modal from 'react-native-modal'
import DeviceInfo from 'react-native-device-info'
import ProductChoice from 'app/screens/product/ProductChoice'
import { Context } from 'app/contexts/Context'
import _ from 'lodash'
import NewProductSuccessScreen from './NewProductSuccessScreen'
import BrandNameAutoComplete from './BrandNameAutoComplete'
import { MixpanelInstance } from '../../../Analytics'
import { saveUser, setTimeStampOfLastGetProfile } from 'app/utils/Storage'
import axios from 'app/model/axios'
import { reportNewProduct } from '../../services/ProductApi'
import useKeyboard from '../../hooks/useKeyboard'
import { isAndroid } from '../../constants/Layout'

const StrainTypes = {
  none: 'None',
  hybrid: 'Hybrid',
  indica: 'Indica',
  sativa: 'Sativa',
}
const mixpanel = MixpanelInstance

const NewProductScreen = props => {
  const navigation = useContext(NavigationContext)
  const { user, dispatch } = useContext(Context)

  const [loading, setLoading] = useState(false)

  const [newName, setNewName] = useState('')
  const [brandName, setBrandName] = useState('')
  const [productTypeModalVisible, setProductTypeModalVisible] = useState(false)
  // const [selectedBrand, setSelectedBrand] = useState({})
  const [imagePath, setImagePath] = useState()
  // const [imageType, setImageType] = useState()

  const [type, setType] = useState({})
  const [specific, setSpecific] = useState([])

  const [homegrown, setHomegrown] = useState(false)

  const [extraInfoModal, setExtraInfoModal] = useState(false)

  const [flavor, setFlavor] = useState('')

  const [strainName, setStrainName] = useState('')

  const [strainType, setStrainType] = useState()

  const [cannabinoidsModal, setCannabinoidsModal] = useState(false)

  const [dosageModal, setDosageModal] = useState(false)

  const [dosageValue, setDosageValue] = useState('')

  const [dosageMgSets, setDosageMgSets] = useState({})

  const [selectedCannabinoids, setSelectedCannabinoids] = useState({})

  const [reviewModal, setReviewModal] = useState(false)

  const [successModal, setSuccessModal] = useState(false)

  const [createdProduct, setCreatedProduct] = useState({})

  const [visible] = useKeyboard()

  const doseSelectedInputs = useRef([])
  const onProductTypeSelected = type => {
    setType(type)
  }

  const onSpecificSelected = data => {
    setSpecific(data)
  }

  const onCannabinoidsChanged = selectedData => {
    var cloneSelectedCanabinoids = { ...selectedData }
    if (_.last(_.keys(selectedData)) == 'dontknow') {
      cloneSelectedCanabinoids = { dontknow: 'I don’t know' }
    } else {
      const newCanabinoid = _.keys(cloneSelectedCanabinoids).reduce((object, key) => {
        if (key !== 'dontknow') {
          object[key] = cloneSelectedCanabinoids[key]
        }

        return object
      }, {})
      cloneSelectedCanabinoids = newCanabinoid
    }
    setSelectedCannabinoids(cloneSelectedCanabinoids)
  }

  const removePhoto = () => {
    setImagePath(null)
  }

  const options = {
    cropping: true,
    includeBase64: true,
    width: windowWidth - 48,
    height: (windowWidth - 48) * 0.678,
    compressImageQuality: 1,
    useFrontCamera: false,
  }

  const openImagePicker = () => {
    ImagePicker.openPicker(options)
      .then(handleImage)
      .catch(e => {
        console.log('open image picker failed', e)
        showError(e.message)
      })
  }

  const addPhoto = () => {
    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          message: 'Where would you like to add the product photo from?',
          options: ['Cancel', 'Take Photo', 'Choose From Library'],
          cancelButtonIndex: 0,
        },
        buttonIndex => {
          switch (buttonIndex) {
            case 1:
              ImagePicker.openCamera(options)
                .then(handleImage)
                .catch(e => {
                  showError(e.message)
                })
              break
            case 2:
              check(PERMISSIONS.IOS.PHOTO_LIBRARY).then(permission => {
                if (permission === RESULTS.LIMITED) {
                  request(PERMISSIONS.IOS.PHOTO_LIBRARY).then(() => {
                    Alert.alert(
                      '"Jointly" would like to access your photos',
                      'Allows the form to use a photo for product',
                      [
                        {
                          text: 'Select More Photos...',
                          onPress: () => {
                            openImagePicker()
                            setTimeout(() => {
                              openLimitedPhotoLibraryPicker()
                            }, 10)
                          },
                        },
                        {
                          text: 'Keep Current Selection',
                          onPress: openImagePicker,
                        },
                      ],
                      { cancelable: false },
                    )
                  })
                } else {
                  openImagePicker()
                }
              })
              break
          }
        },
      )
    } else {
      Alert.alert(
        'Where would you like to add the product photo from?',
        '',
        [
          {
            text: 'Take Photo',
            onPress: () => {
              ImagePicker.openCamera(options)
                .then(handleImage)
                .catch(e => {
                  showError(e.message)
                })
            },
          },

          {
            text: 'Choose From Library',
            onPress: () => {
              ImagePicker.openPicker(options)
                .then(handleImage)
                .catch(e => {
                  console.log('open image picker failed', e)
                  showError(e.message)
                })
            },
          },
          {
            text: 'Cancel',
            onPress: () => console.log('Cancel Pressed'),
            style: 'cancel',
          },
        ],
        { cancelable: true },
      )
    }
  }

  const handleImage = image => {
    setImagePath(image.path)
    // setImageType(image.mime.split('/')[1])
  }

  const renderPhotoView = () => {
    return (
      <>
        <View style={styles.photoContainer}>
          {imagePath ? (
            <Image style={styles.image} source={{ uri: imagePath }} />
          ) : (
            <>
              <ProductImage />
              <TouchableOpacity onPress={addPhoto}>
                <Text style={styles.updatePhoto}>Upload photo</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
        {imagePath && (
          <TouchableOpacity onPress={removePhoto}>
            <Text style={styles.updatePhoto}>Remove photo</Text>
          </TouchableOpacity>
        )}
        <View style={styles.bottomText}>
          <Text style={styles.bottomSecondText}>
            * Please take a clear photo of the product packaging if available, showing all the
            information.
          </Text>
        </View>
      </>
    )
  }

  const validate = () => {
    return !!newName && validateType() && !!brandName
  }

  const validateType = () => {
    if (type && Object.keys(type).length) {
      if (Object.keys(type)[0] === 'dontknow') {
        return true
      } else {
        return specific && specific.length
      }
    } else {
      return false
    }
  }

  function validateMgPerDose() {
    if (
      Object.keys(dosageMgSets).length === doseSelectedInputs.current.length &&
      _.values(dosageMgSets).every(value => value !== 0)
    ) {
      return true
    }

    return false
  }

  const validateExtra = () => {
    return selectedCannabinoids && Object.keys(selectedCannabinoids).length
  }

  const submit = async () => {
    try {
      let imageLink = undefined
      setLoading(true)
      if (imagePath) {
        let imageForm = new FormData()
        imageForm.append('file', {
          uri: imagePath,
          type: 'image/jpeg',
          name: imagePath.split('.').pop(),
        })
        imageForm.append('link', imagePath)
        try {
          const res = await axios.post('/product/upload-image', imageForm, {
            headers: { 'content-type': 'multipart/form-data' },
          })
          imageLink = res.data.link
        } catch (error) {
          console.log(error)
        }
      }
      const prodType = {
        type: Object.keys(type)[0],
        specific: specific[0],
      }
      let formdata = {
        name: newName,
        brand_name: brandName,
        product_type: JSON.stringify(prodType),
        homegrown,
        action: 'new',
        cannabinoid: JSON.stringify(Object.keys(selectedCannabinoids)),
      }

      if (imageLink) {
        formdata['link'] = imageLink
      }

      if (strainName) {
        formdata['strain'] = strainName
      }
      if (strainType) {
        formdata['strain_type'] = Object.keys(StrainTypes)[strainType]
      }
      if (flavor) {
        formdata['flavor'] = flavor
      }

      if (dosageMgSets && Object.keys(dosageMgSets).length) {
        formdata = {
          ...formdata,
          ...dosageMgSets,
        }
      }

      const isReport = props.screen === 'report'
      mixpanel.track(
        `${isReport ? 'Report' : 'Search'}_Added${homegrown ? '_Homegrown' : ''}_Product`,
      )

      const payload = JSON.stringify(formdata, '"')
      reportNewProduct(payload)
        .then(async ({ data }) => {
          setLoading(false)
          setCreatedProduct(data.product)

          const userRes = await axios.get('/user/profile')
          if (userRes.data) {
            saveUser(userRes.data)
            dispatch({
              type: 'SET_PROFILE',
              payload: userRes.data,
            })
            setTimeStampOfLastGetProfile()
            setLoading(false)
            setReviewModal(false)
            setSuccessModal(true)
          }
        })
        .catch(error => {
          setLoading(false)
          console.log(error)
        })
    } catch (e) {
      setLoading(false)
      console.log('error', e)
    }
  }

  const next = () => {
    setExtraInfoModal(true)
  }

  const onCloseStrainModal = index => {
    setStrainType(index)
  }

  const goToNext = () => {
    const productType = {
      type: Object.keys(type)[0],
      specific: specific[0],
      serving_size: Object.values(type)[0].specific[specific[0]],
    }

    dispatch({
      type: 'SET_DATA',
      payload: {
        product_type: productType,
        brand: { id: null, name: brandName },
        product: {
          ...createdProduct,
          product_type: productType,
          pending: !homegrown,
        },
      },
    })

    setSuccessModal(false)
    props.onClose && props.onClose()

    if (props.screen === 'report') {
      navigation.navigate('ReportBrand')
    } else {
      navigation.navigate('ReportStart', { source: 'NewProduct' })
    }
  }

  const renderIndicator = () => {
    if (loading) {
      return (
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <ActivityIndicator size="large" color="#000000" />
        </View>
      )
    }

    return <View />
  }

  const render = () => {
    return (
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          style={styles.baseView}
          behavior={Platform.OS === 'ios' ? 'padding' : null}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 105 : 0}
        >
          <ScrollView keyboardShouldPersistTaps="always" showsVerticalScrollIndicator={false}>
            <View style={styles.contentView}>
              <Text style={styles.description}>
                Please provide the following information to add the product to our database.
              </Text>
              <Text style={styles.title}>Product Type</Text>
              <TouchableOpacity
                style={styles.inputContainer}
                onPress={() => setProductTypeModalVisible(true)}
              >
                {Object.values(type).length ? (
                  <View style={styles.typeBtn}>
                    <Text style={styles.selectedText}>{Object.values(type)[0].name}</Text>
                    {specific && specific.length ? (
                      <View style={styles.chipContainer}>
                        <Text style={styles.specificChip}>
                          {Object.values(type)[0].specific[specific[0]].name}
                        </Text>
                      </View>
                    ) : null}
                    {specific && specific.length > 1 ? (
                      <View style={styles.chipContainer}>
                        <Text style={styles.specificChip}>{`${specific.length - 1}+`}</Text>
                      </View>
                    ) : null}
                  </View>
                ) : (
                  <Text style={styles.text}>Choose product type</Text>
                )}

                <ArrowDownIcon />
              </TouchableOpacity>

              {/* <DropDownPicker
                style={{ marginTop: 16 }}
                title="What is the brand?"
                modalTitle='Brand of product'
                withoutUnit={true}
                category='brand'
                type='search'
                list={[]}
                onClose={(selected) => setSelectedBrand(selected)}
              /> */}

              <View style={[styles.brandRoot, styles.input]}>
                <Text style={styles.brandTitle}>Brand Name</Text>
                <TouchableOpacity
                  style={[styles.inputContainer, { marginTop: 8 }]}
                  onPress={() => {
                    setBrandName(homegrown ? '' : `${user.username}'s personal collection`)
                    setHomegrown(!homegrown)
                  }}
                >
                  <Text style={homegrown ? styles.selectedText : styles.text}>
                    This is a homegrown product
                  </Text>

                  <View
                    style={[styles.marker, { backgroundColor: homegrown ? '#832EA1' : '#c4c4c4' }]}
                  >
                    {homegrown && <View style={styles.circle} />}
                  </View>
                </TouchableOpacity>
                {homegrown ? (
                  <View style={[styles.brandInputFrame, { borderColor: '#EDEFF4' }]}>
                    <TextInput
                      style={[styles.brandTextInput, homegrown ? styles.text : styles.selectedText]}
                      placeholder="Enter brand name"
                      placeholderTextColor="#5E5F71"
                      onChangeText={name => {
                        setBrandName(name)
                      }}
                      editable={!homegrown}
                    >
                      {brandName}
                    </TextInput>
                  </View>
                ) : (
                  <BrandNameAutoComplete setBrandName={setBrandName} />
                )}
              </View>

              <Input
                title="Product name"
                placeHolder="Enter product name"
                style={styles.input}
                textStyle={styles.selectedText}
                onChangeText={name => setNewName(name)}
              />

              <Text style={styles.title}>Add product image (optional)</Text>
              {renderPhotoView()}
            </View>
            {renderIndicator()}
          </ScrollView>
        </KeyboardAvoidingView>
        <Button
          style={CommonStyles.button}
          displayArrow={true}
          onClick={next}
          disabled={!validate()}
        >
          NEXT
        </Button>
        <Modal
          isVisible={productTypeModalVisible}
          animationIn="slideInRight"
          animationOut="slideOutRight"
          backdropOpacity={0.5}
          deviceWidth={windowWidth}
          style={styles.modalRoot}
        >
          <View style={[styles.modal, { width: windowWidth }]}>
            <View style={styles.modalTop}>
              <TouchableOpacity
                style={styles.modalBack}
                onPress={() => {
                  setProductTypeModalVisible(false)
                }}
              >
                <NavigatorBackIcon />
              </TouchableOpacity>
              <Text style={styles.modalLabel}>Type of Product</Text>
            </View>
            <View style={styles.modalContent}>
              <ScrollView showsVerticalScrollIndicator={false}>
                <ProductChoice
                  product={type}
                  specific={specific}
                  onSpecificSelected={onSpecificSelected}
                  onProductSelected={onProductTypeSelected}
                  multiple={false}
                  style={{ justifyContent: 'center' }}
                />
              </ScrollView>
            </View>
            <Button
              style={styles.modalBottom}
              onClick={() => setProductTypeModalVisible(false)}
              disabled={!validateType()}
            >
              DONE
            </Button>
          </View>
        </Modal>

        {extraInfoModal && (
          <Modal
            isVisible={extraInfoModal}
            animationIn="slideInRight"
            animationOut="slideOutRight"
            backdropOpacity={0.5}
            deviceWidth={windowWidth}
            style={styles.modalRoot}
          >
            <View style={[styles.modal, { width: windowWidth }]}>
              <View style={styles.modalTop}>
                <TouchableOpacity
                  style={styles.modalBack}
                  onPress={() => {
                    setExtraInfoModal(false)
                    setStrainName('')
                    setStrainType(null)
                    setFlavor('')
                  }}
                >
                  <NavigatorBackIcon />
                </TouchableOpacity>
                <Text style={styles.modalLabel} />
              </View>
              <View style={styles.modalContent}>
                <KeyboardAvoidingView
                  behavior={Platform.OS === 'ios' ? 'padding' : null}
                  keyboardVerticalOffset={Platform.OS === 'ios' ? 140 : 0}
                >
                  <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={{ marginBottom: 20 }}>
                      <Text style={[styles.description, { marginTop: 16 }]}>
                        Please provide the following information to add the product to our database.
                      </Text>

                      <Text style={styles.title}>Cannabinoids Present</Text>
                      <TouchableOpacity
                        style={styles.inputContainer}
                        onPress={() => {
                          setExtraInfoModal(false)
                          setCannabinoidsModal(true)
                        }}
                      >
                        {Object.values(selectedCannabinoids).length ? (
                          <View style={styles.typeBtn}>
                            <Text style={styles.selectedText}>
                              {Object.values(selectedCannabinoids).join(', ')}
                            </Text>
                          </View>
                        ) : (
                          <Text style={styles.text}>Choose cannabinoids</Text>
                        )}
                        <ArrowDownIcon />
                      </TouchableOpacity>

                      <Input
                        title="Flavor"
                        placeHolder="Enter flavor (optional)"
                        style={styles.input}
                        initialValue={flavor}
                        textStyle={styles.selectedText}
                        onChangeText={f => setFlavor(f)}
                      />

                      <Input
                        title="Strain Name"
                        placeHolder="Enter strain (optional)"
                        style={styles.input}
                        textStyle={styles.selectedText}
                        initialValue={strainName}
                        onChangeText={s => setStrainName(s)}
                      />

                      <DropDownPicker
                        style={styles.input}
                        showDefault={false}
                        title="Strain Type"
                        modalTitle="Choose strain type (optional)"
                        withoutUnit={true}
                        defaultIndex={strainType}
                        list={_.values(StrainTypes)}
                        type="select"
                        selectedTextStyle={styles.selectedText}
                        withNavigation={false}
                        onClose={index => onCloseStrainModal(index)}
                      />
                    </View>
                  </ScrollView>
                </KeyboardAvoidingView>
              </View>
              <Button
                style={styles.modalBottom}
                disabled={!validateExtra()}
                onClick={() => {
                  setExtraInfoModal(false)
                  setReviewModal(true)
                }}
              >
                NEXT
              </Button>
            </View>
          </Modal>
        )}

        {cannabinoidsModal && (
          <Modal
            isVisible={true}
            animationIn="slideInRight"
            animationOut="slideOutRight"
            backdropOpacity={0.5}
            deviceWidth={windowWidth}
            style={styles.modalRoot}
          >
            <View style={[styles.modal, { width: windowWidth }]}>
              <View style={styles.modalTop}>
                <TouchableOpacity
                  style={styles.modalBack}
                  onPress={() => {
                    setCannabinoidsModal(false)
                    setExtraInfoModal(true)
                  }}
                >
                  <CloseModalIcon />
                </TouchableOpacity>
                <Text style={styles.modalLabel} />
              </View>
              <View style={styles.modalContent}>
                <ScrollView showsVerticalScrollIndicator={false}>
                  <Text style={ReportStyles.title}>
                    What cannabinoids are present in this product?
                  </Text>
                  <MultipleCardChoice
                    selectedData={selectedCannabinoids}
                    style={{ marginTop: 0.025 * windowHeight }}
                    type={'cannabinoids'}
                    data={cannabinoidsData}
                    onSelectedChanged={onCannabinoidsChanged}
                  />
                </ScrollView>
              </View>
              <Button
                style={styles.modalBottom}
                onClick={() => {
                  // const dosage = () => {
                  //   if (Object.values(type)[0].specific[specific[0]].dosageValue != undefined) {
                  //     return Object.values(type)[0].specific[specific[0]].dosageValue
                  //   } else return undefined
                  // }

                  // eslint-disable-next-line
                  const dosage = Object.values(type)[0].specific[specific[0]]?.dosageValue
                  const requireDosage = Object.keys(selectedCannabinoids).some(key =>
                    cannabinoidsListWithDosage.includes(key),
                  )
                  setCannabinoidsModal(false)
                  doseSelectedInputs.current = Object.keys(selectedCannabinoids).filter(key =>
                    cannabinoidsListWithDosage.includes(key),
                  )
                  if (!!dosage && requireDosage) {
                    setDosageValue(dosage)
                    setDosageMgSets({})
                    setDosageModal(true)
                  } else {
                    setExtraInfoModal(true)
                  }
                }}
              >
                DONE
              </Button>
            </View>
          </Modal>
        )}

        {dosageModal && (
          <Modal
            isVisible={true}
            animationIn="slideInRight"
            animationOut="slideOutRight"
            backdropOpacity={0.5}
            deviceWidth={windowWidth}
            style={styles.modalRoot}
          >
            <View style={[styles.modal, { width: windowWidth }]}>
              <View style={styles.modalTop}>
                <TouchableOpacity
                  style={styles.modalBack}
                  onPress={() => {
                    setDosageModal(false)
                    setCannabinoidsModal(true)
                  }}
                >
                  <CloseModalIcon />
                </TouchableOpacity>
                <Text style={styles.modalLabel} />
              </View>
              <View style={styles.modalContent}>
                <KeyboardAvoidingView
                  style={[styles.baseView, visible && { paddingTop: 90 }]}
                  behavior={Platform.OS === 'ios' ? 'padding' : null}
                  keyboardVerticalOffset={Platform.OS === 'ios' ? 120 : 0}
                >
                  <ScrollView
                    keyboardShouldPersistTaps="always"
                    showsVerticalScrollIndicator={false}
                  >
                    <View style={styles.baseView}>
                      <Text style={[ReportStyles.title, isAndroid && { marginTop: 0 }]}>
                        {`Enter mg per ${dosageValue}`}
                      </Text>
                      {Object.keys(selectedCannabinoids).map(key => {
                        if (cannabinoidsListWithDosage.includes(key)) {
                          return (
                            <View key={String(key)}>
                              <Input
                                title={cannabinoidsData[key]}
                                placeHolder={`Enter ${cannabinoidsData[key]} mg`}
                                keyboardType="number-pad"
                                style={styles.input}
                                textStyle={styles.selectedText}
                                onChangeText={val =>
                                  setDosageMgSets({
                                    ...dosageMgSets,
                                    [key]: Number(val),
                                  })
                                }
                              />
                            </View>
                          )
                        } else {
                          return null
                        }
                      })}
                    </View>
                  </ScrollView>
                  <Button
                    style={[styles.modalBottom]}
                    onClick={() => {
                      setDosageModal(false)
                      setExtraInfoModal(true)
                    }}
                    disabled={!validateMgPerDose()}
                  >
                    DONE
                  </Button>
                </KeyboardAvoidingView>
              </View>
            </View>
          </Modal>
        )}

        {reviewModal && (
          <Modal
            isVisible={true}
            animationIn="slideInRight"
            animationOut="slideOutRight"
            backdropOpacity={0.5}
            deviceWidth={windowWidth}
            style={styles.modalRoot}
          >
            <View style={[styles.modal, { width: windowWidth }]}>
              <View style={styles.modalTop}>
                <TouchableOpacity
                  style={styles.modalBack}
                  onPress={() => {
                    setReviewModal(false)
                    setExtraInfoModal(true)
                  }}
                >
                  <NavigatorBackIcon />
                </TouchableOpacity>
                <Text style={styles.modalLabel}>Review</Text>
              </View>
              <View style={styles.modalContent}>
                <ScrollView showsVerticalScrollIndicator={false}>
                  <View style={styles.reviewSubRoot}>
                    <TouchableOpacity
                      style={styles.editButton}
                      onPress={() => {
                        setReviewModal(false)
                      }}
                    >
                      <Text style={styles.editButtonText}>Edit</Text>
                      <RightArrow tintColor={'#832EA1'} />
                    </TouchableOpacity>
                    <View style={styles.reviewSub}>
                      {imagePath ? (
                        <View style={styles.reviewSubItem}>
                          <Text style={styles.text}>Photo:</Text>
                          <View style={styles.reviewPhotoContainer}>
                            <Image style={styles.reviewImage} source={{ uri: imagePath }} />
                          </View>
                        </View>
                      ) : null}
                      <View style={styles.reviewSubItem}>
                        <Text style={styles.text}>Type:</Text>
                        <View style={styles.typeBtn}>
                          <Text style={styles.selectedText}>{Object.values(type)[0].name}</Text>
                          {specific && specific.length ? (
                            <View style={styles.chipContainer}>
                              <Text style={styles.specificChip}>
                                {Object.values(type)[0].specific[specific[0]].name}
                              </Text>
                            </View>
                          ) : null}
                          {specific && specific.length > 1 ? (
                            <View style={styles.chipContainer}>
                              <Text style={styles.specificChip}>{`${specific.length - 1}+`}</Text>
                            </View>
                          ) : null}
                        </View>
                      </View>
                      <View style={styles.reviewSubItem}>
                        <Text style={styles.text}>Homegrown:</Text>
                        <Text style={styles.selectedText}>{homegrown ? 'Yes' : 'No'}</Text>
                      </View>
                      <View style={styles.reviewSubItem}>
                        <Text style={styles.text}>Name:</Text>
                        <Text style={styles.selectedText}>{newName}</Text>
                      </View>
                    </View>
                  </View>
                  <View style={styles.reviewSubRoot}>
                    <TouchableOpacity
                      style={styles.editButton}
                      onPress={() => {
                        setReviewModal(false)
                        setExtraInfoModal(true)
                      }}
                    >
                      <Text style={styles.editButtonText}>Edit</Text>
                      <RightArrow tintColor={'#832EA1'} />
                    </TouchableOpacity>
                    <View style={styles.reviewSub}>
                      <View style={styles.reviewSubItem}>
                        <Text style={styles.text}>Strain:</Text>
                        <Text style={styles.selectedText}>{strainName}</Text>
                      </View>
                      <View style={styles.reviewSubItem}>
                        <Text style={styles.text}>Strain Type:</Text>
                        <Text style={styles.selectedText}>
                          {Object.values(StrainTypes)[strainType]}
                        </Text>
                      </View>
                      <View style={styles.reviewSubItem}>
                        <Text style={styles.text}>Flavor:</Text>
                        <Text style={styles.selectedText}>{flavor}</Text>
                      </View>
                      <View style={[styles.reviewSubItem, styles.removeCenterAlignment]}>
                        <Text style={styles.text}>Cannabinoids:</Text>
                        <View style={styles.textWrapView}>
                          <Text style={styles.selectedText}>
                            {Object.values(selectedCannabinoids).join(', ')}
                          </Text>
                        </View>
                      </View>
                      {dosageMgSets && Object.keys(dosageMgSets).length
                        ? Object.keys(dosageMgSets).map(key => {
                            return (
                              <View key={String(key)} style={styles.reviewSubItem}>
                                <Text style={styles.text}>{cannabinoidsData[key]}:</Text>
                                <Text style={styles.selectedText}>{dosageMgSets[key]}</Text>
                              </View>
                            )
                          })
                        : null}
                    </View>
                  </View>
                </ScrollView>
              </View>
              <Button disabled={loading} style={styles.modalBottom} onClick={submit}>
                {loading ? 'Loading...' : 'SUBMIT'}
              </Button>
            </View>
          </Modal>
        )}

        {successModal && (
          <Modal
            isVisible={true}
            animationIn="slideInRight"
            animationOut="slideOutRight"
            backdropOpacity={0.5}
            deviceWidth={windowWidth}
            style={styles.modalRoot}
          >
            <View style={[styles.modal, { width: windowWidth }]}>
              {/* <View style={styles.modalTop}>
                <TouchableOpacity
                  style={styles.modalBack}
                  onPress={() => {
                    setSuccessModal(false)
                    props.onClose && props.onClose()
                  }}
                >
                  <CloseModalIcon />
                </TouchableOpacity>
                <Text style={styles.modalLabel} />
              </View> */}
              <View style={styles.modalContent}>
                <NewProductSuccessScreen
                  label={props.screen === 'report' ? 'CONTINUE REPORT' : 'NEXT'}
                  next={goToNext}
                />
              </View>
            </View>
          </Modal>
        )}
      </SafeAreaView>
    )
  }

  return render()
}

const inputStyle =
  Platform.OS === 'android'
    ? {
        paddingTop: 0,
        paddingBottom: 0,
        textAlignVertical: 'center',
      }
    : {}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5F9',
  },
  baseView: {
    flex: 1,
  },
  contentView: {
    marginLeft: 24,
    marginRight: 24,
    paddingVertical: 20,
    flex: 1,
  },
  input: {
    marginTop: 16,
  },
  photoContainer: {
    borderWidth: 2,
    borderColor: '#5E5F717F',
    borderRadius: 6,
    borderStyle: 'dotted',
    height: 222,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoLabel: {
    marginTop: 12,
    color: '#5E5F71',
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
  },
  image: {
    right: -2,
    top: -2,
    bottom: -2,
    left: -2,
    position: 'absolute',
    borderRadius: 6,
  },
  updatePhoto: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 13,
    lineHeight: 18,
    marginTop: 16,
    color: '#832EA1',
    textDecorationLine: 'underline',
  },
  inputContainer: {
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    height: 44,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#EDEFF4',
  },
  selectedText: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    color: '#12162D',
  },
  textWrapView: {
    width: '72%',
    alignItems: 'flex-end',
    paddingRight: 5,
  },
  removeCenterAlignment: {
    alignItems: null,
  },
  text: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    color: '#5E5F71',
  },
  title: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 16,
    color: '#12162D',
    lineHeight: 20,
    marginBottom: 10,
    marginTop: 16,
  },
  description: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    color: '#5E5F72',
    lineHeight: 20,
    marginBottom: 10,
  },
  bottomText: {
    display: 'flex',
    flexDirection: 'row',
    marginTop: 5,
  },
  bottomFirstText: {
    fontWeight: 'bold',
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    color: '#5E5F72',
    lineHeight: 20,
    marginRight: 5,
  },
  bottomSecondText: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    color: '#5E5F72',
    lineHeight: 20,
  },

  modalRoot: {
    marginHorizontal: 0,
    justifyContent: 'flex-end',
  },
  modal: {
    height: windowHeight - (DeviceInfo.hasNotch() ? 60 : 80),
    borderRadius: 10,
    alignItems: 'center',
    position: 'relative',
    marginBottom: DeviceInfo.hasNotch() ? -25 : 0,
    backgroundColor: '#F3F5F9',
    padding: 22,
  },
  modalTop: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    marginBottom: 16,
    position: 'relative',
  },
  modalBack: {
    position: 'absolute',
    left: 0,
    top: 3,
  },
  modalBack2: {
    display: 'flex',
    justifyContent: 'flex-start',
    width: '100%',
    paddingHorizontal: 24,
    marginTop: 24,
  },
  modalLabel: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 20,
    color: '#12162D',
  },
  modalContent: {
    flex: 1,
    width: '100%',
  },
  modalBottom: {
    width: '100%',
    marginBottom: DeviceInfo.hasNotch() ? 15 : 0,
  },
  typeBtn: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  specificChip: {
    color: 'white',
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
  },
  chipContainer: {
    borderRadius: 10,
    marginLeft: 10,
    padding: 4,
    backgroundColor: '#832EA1',
  },
  marker: {
    width: 16,
    height: 16,
    borderRadius: 8,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  circle: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'white',
  },
  brandRoot: {
    backgroundColor: 'transparent',
  },
  brandTitle: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 16,
    color: '#12162D',
    lineHeight: 20,
  },
  brandInputFrame: {
    backgroundColor: 'white',
    marginTop: 8,
    width: '100%',
    height: 44,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#EDEFF4',
    paddingTop: 12,
    paddingBottom: 12,
    paddingLeft: 16,
    paddingRight: 16,
    alignItems: 'stretch',
  },
  brandTextInput: {
    flex: 1,
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    color: '#5E5F71',
    ...inputStyle,
  },
  editButtonText: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    color: '#832EA1',
  },
  editButton: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: 45,
  },
  reviewSubRoot: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    marginTop: 20,
  },
  reviewSub: {
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'white',
    borderRadius: 6,
    padding: 15,
    width: '100%',
    marginTop: 10,
  },
  reviewSubItem: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },
  reviewImage: {
    right: 0,
    top: 0,
    bottom: 0,
    left: 0,
    position: 'absolute',
    borderRadius: 6,
  },
  reviewPhotoContainer: {
    height: 65,
    width: 65,
    alignItems: 'center',
    justifyContent: 'center',
  },
})

export default NewProductScreen
