import React from 'react'
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native'
import Line from 'app/components/Line'
import { Delivery, Arrow } from 'app/assets/Svg'
import FastImage from 'react-native-fast-image'

const StoreListCell = props => {
  const { onPress, plainStyle } = props

  const render = () => {
    if (plainStyle) {
      return (
        <View>
          <TouchableOpacity style={styles.listCell} onPress={() => onPress && onPress()}>
            <FastImage
              style={styles.icon}
              source={{ uri: props.covers[0].link }}
              resizeMode={FastImage.resizeMode.contain}
            />

            <View style={styles.content}>
              <Text style={styles.name}>{props.name}</Text>
              {!!props.price && <Text style={styles.price}>${props.price}</Text>}
              <View style={{ flexDirection: 'row', marginTop: 6 }}>
                <Text>
                  <Text style={styles.distance}>
                    {((props.distance || 0) * 0.00062137).toFixed(2)} miles
                  </Text>
                  <Text> • </Text>
                  <Text
                    style={[
                      styles.saleType,
                      {
                        color: props.is_open_now == true ? '#8BD852' : '#E23636',
                      },
                    ]}
                  >
                    {props.is_open_now ? 'Open Now' : 'Closed'}
                  </Text>
                </Text>
                {props.type_of_sale != 'in-store' && <Text> • </Text>}
                {props.type_of_sale != 'in-store' && <Delivery />}
              </View>
            </View>
            <Arrow />
          </TouchableOpacity>
          <Line style={styles.line} />
        </View>
      )
    }

    return (
      <View>
        <TouchableOpacity
          style={[styles.listCell, { marginBottom: 8, borderRadius: 10 }]}
          onPress={() => onPress && onPress()}
        >
          <FastImage
            style={[styles.icon, { width: 90, height: 90 }]}
            source={{ uri: props.covers[0].link }}
            resizeMode={FastImage.resizeMode.contain}
          />
          <View style={styles.content}>
            <Text style={styles.name}>{props.name}</Text>
            {!!props.price && <Text style={styles.price}>${props.price}</Text>}
            {!!props.address && <Text style={styles.address}>{props.address}</Text>}
            <View style={{ flexDirection: 'row', marginTop: 6 }}>
              <Text>
                <Text style={styles.distance}>
                  {((props.distance || 0) * 0.00062137).toFixed(2)} miles
                </Text>
                <Text> • </Text>
                <Text
                  style={[
                    styles.saleType,
                    {
                      color: props.is_open_now == true ? '#8BD852' : '#E23636',
                    },
                  ]}
                >
                  {props.is_open_now ? 'Open Now' : 'Closed'}
                </Text>
              </Text>
              {props.type_of_sale != 'in-store' && <Text> • </Text>}
              {props.type_of_sale != 'in-store' && <Delivery />}
            </View>
          </View>
          <Arrow />
        </TouchableOpacity>
      </View>
    )
  }

  return render()
}

const styles = StyleSheet.create({
  listCell: {
    flexDirection: 'row',
    backgroundColor: 'white',
    alignItems: 'center',
    marginHorizontal: 17,
    paddingRight: 16,
  },
  icon: {
    width: 56,
    height: 56,
    margin: 15,
  },
  content: {
    flex: 1,
  },
  name: {
    fontFamily: 'Quicksand-Bold',
    fontSize: 14,
    lineHeight: 20,
    color: '#12162D',
  },
  price: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    color: '#5E5F71',
    marginTop: 4,
  },
  distance: {
    fontSize: 12,
    fontFamily: 'MaisonNeue-Book',
    color: '#5E5F72',
    marginTop: 6,
  },
  saleType: {
    fontSize: 12,
    fontFamily: 'MaisonNeue-Bold',
    color: '#5E5F72',
    marginTop: 6,
  },
  line: {
    marginHorizontal: 17,
  },
  address: {
    fontFamily: 'MaisonNeue-Book',
    fontSize: 14,
    lineHeight: 20,
    color: '#5E5F72',
  },
})

export default StoreListCell
