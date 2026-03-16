import React, { useState, useEffect, useContext } from 'react'
import {
  View,
  StyleSheet,
  Text,
  Modal,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native'
import Line from './Line'
import { SearchModalIcon, CloseModalIcon } from '../assets/Svg'
import { windowHeight, isAbovePhoneX } from '../constants/Layout'
import axios from '../model/axios'
import { Context } from '../contexts/Context'
import _ from 'lodash'
import LabelButton from 'app/components/LabelButton'

const SearchModal = props => {
  const [value, setValue] = useState('')
  const [data, setData] = useState(props.list)
  const [fullData, setFullData] = useState([])
  const [loading, setLoading] = useState(false)
  const {
    util: { locationState },
    report,
  } = useContext(Context)

  const onPressCell = item => {
    props.onClose(item)
  }

  useEffect(() => {
    if (props.visible) {
      onChangeText('')
    }
  }, [props.visible])

  const onChangeText = async text => {
    setValue(text)
    switch (props.category) {
      case 'brand':
        try {
          const requestData = {
            // product_type: report.product_type.type,
          }
          if (text.length > 0) {
            requestData.keyword = text
            setData(
              _.filter(fullData, item => _.includes(item.name.toLowerCase(), text.toLowerCase())),
            )
          } else if (fullData.length) {
            setData(fullData)
          } else {
            setLoading(true)
            const response = await axios.post('/option/brand/search', requestData)
            const data = response.data
            console.log('brand', data)
            if (!requestData.keyword) {
              setFullData(data)
              setData(data)
            }
            setLoading(false)
          }
        } catch (error) {
          setLoading(false)
          console.log(error)
        }
        break
      case 'product':
        try {
          const requestData = {
            brand: report.brand.id,
            product_type: report.product_type.type,
            location_state: locationState,
          }
          if (text.length > 0) {
            requestData.keyword = text
            setData(
              _.filter(fullData, item => _.includes(item.name.toLowerCase(), text.toLowerCase())),
            )
          } else {
            setLoading(true)
            const response = await axios.post('/option/product/search', requestData)
            const data = response.data
            console.log('product', data)
            if (!requestData.keyword) {
              setFullData(data)
              setData(data)
            }
            setLoading(false)
          }
        } catch (error) {
          console.log(error)
          setLoading(false)
        }
        break
    }

    // const filterData = [...props.list].filter(item => item.indexOf(text) >= 0)
    // setData(filterData)
  }

  const renderIndicator = () => {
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
          marginTop: 100,
        }}
      >
        <ActivityIndicator size="large" color="#000000" />
      </View>
    )
  }

  const renderNoResults = () => {
    return (
      !loading &&
      data &&
      data.length == 0 && (
        <>
          <Text style={styles.noResults}>No Results</Text>
          {value ? (
            <LabelButton
              style={{
                width: '40%',
                marginTop: 24,
                borderRadius: 5,
                backgroundColor: '#F3F5F9',
                marginLeft: '30%',
              }}
              textStyle={{
                color: '#5E5F71',
              }}
              onClick={() => props.onClose({ id: 'new', name: value })}
            >
              {`Add "${value}"`}
            </LabelButton>
          ) : null}
        </>
      )
    )
  }

  return (
    <Modal visible={props.visible} animationType="slide" transparent={true}>
      <View style={styles.container}>
        <View style={styles.row}>
          <Text style={styles.label}>{props.title}</Text>
          <TouchableOpacity
            style={styles.close}
            onPress={() => {
              props.onClose()
            }}
          >
            <CloseModalIcon />
          </TouchableOpacity>
        </View>
        <Line />

        <View style={styles.inputRow}>
          <SearchModalIcon />
          <TextInput
            selectionColor={'#5E5F717F'}
            style={styles.input}
            onChangeText={onChangeText}
            value={value}
            autoCapitalize={'none'}
          />
        </View>

        {renderNoResults()}

        <FlatList
          keyboardShouldPersistTaps="always"
          style={styles.list}
          data={data}
          keyExtractor={(_, index) => 'key' + index}
          renderItem={({ item, index }) => (
            <TouchableOpacity onPress={() => onPressCell(item)}>
              <Text style={[styles.item, index % 2 == 1 && styles.dark]}>{item.name}</Text>
            </TouchableOpacity>
          )}
        />
        {loading && renderIndicator()}
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  container: {
    marginTop: isAbovePhoneX ? 0.06 * windowHeight : 0.05 * windowHeight,
    backgroundColor: 'white',
    marginHorizontal: 6,
    borderRadius: 10,
    flex: 1,
  },
  label: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 16,
    color: '#12162D',
  },
  row: {
    marginTop: 8,
    borderRadius: 6,
    height: 44,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  down: {
    fontFamily: 'MaisonNeue-Bold',
    fontSize: 14,
    color: '#832EA1',
  },
  input: {
    marginHorizontal: 10,
    flex: 1,
    height: 45,
    color: '#12162D',
    fontFamily: 'MaisonNeue-Demi',
    fontSize: 14,
  },
  inputRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    height: 45,
    marginHorizontal: 20,
    borderColor: '#0000007F',
    alignItems: 'center',
  },
  item: {
    color: '#5E5F71',
    fontSize: 14,
    fontFamily: 'MaisonNeue-Medium',
    height: 45,
    paddingHorizontal: 20,
    lineHeight: 40,
  },
  dark: {
    backgroundColor: '#F3F5F97F',
  },
  list: {
    marginTop: 10,
  },
  noResults: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 16,
    color: '#12162D',
    opacity: 0.5,
    textAlign: 'center',
    marginTop: 160,
  },
  close: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
})

export default SearchModal
