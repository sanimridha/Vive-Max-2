import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Platform,
  KeyboardAvoidingView,
  Linking,
} from 'react-native'
import React, { useContext, useState } from 'react'
import { DeleteAccountSVG } from '../../assets/DeleteAccountSVG'
import { SvgXml } from 'react-native-svg'
import { Selected, unSelected } from '../../assets/svgs/goals/DeleteAccountOptionsSVG'
import Button from '../../components/Button'
import DeviceInfo from 'react-native-device-info'
import { CommonStyles } from '../../assets/Styles'
import { Context } from '../../contexts/Context'

const DeleteAccountReason = props => {
  const keyboardVerticalOffset = Platform.OS === 'ios' ? (DeviceInfo.hasNotch() ? 130 : 64) : 130
  const { user } = useContext(Context)

  const [selectedItem, setselectedItem] = useState()
  const [value, setvalue] = useState('')
  const Options = [
    { title: 'I don’t see any value' },
    { title: 'A lot of bugs' },
    { title: 'I don’t need it any more' },
    { title: 'I found a better alternative' },
    { title: 'Other' },
  ]

  const handleSendEmail = () => {
    Linking.openURL(
      `mailto:hello@jointlybetter.com?subject=Jointly - Delete User&body=Username/UserID: ${user?.username} \n Reason: ${Options[selectedItem]?.title} \n Additional Notes: ${value} `,
    )
  }

  const ItemSelector = ({ item, index }) => {
    return (
      <TouchableOpacity
        key={index}
        style={styles.optionItem}
        activeOpacity={0.5}
        onPress={() => {
          setselectedItem(index)
        }}
      >
        <Text style={styles.optionText}>{item?.title}</Text>
        <SvgXml xml={selectedItem == index ? Selected : unSelected} />
      </TouchableOpacity>
    )
  }
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <KeyboardAvoidingView behavior={'position'} keyboardVerticalOffset={keyboardVerticalOffset}>
        <View style={styles.titleSection}>
          <SvgXml xml={DeleteAccountSVG} />
          <Text style={styles.titleMessage}>We Are Sorry to{'\n'} See You Go</Text>
        </View>
        <Text style={styles.questionText}>Why Are You Deleting Your Account?</Text>
        <View style={styles.actionsSection}>
          {Options?.map((item, index) => (
            <ItemSelector item={item} index={index} key={index} />
          ))}
          <View style={styles.additionalNotesStyle}>
            <Text style={styles.optionText}>
              Additional Notes{' '}
              <Text style={[styles.optionText, { color: '#C7CAD1' }]}>(optional)</Text>
            </Text>
            <TextInput
              value={value}
              onChangeText={setvalue}
              placeholder={'Your feedback is appreciated'}
              style={[styles.optionText, styles.additionalNOtesPlaceholder]}
              placeholderTextColor="#C7CAD1"
              multiline
            />
          </View>
        </View>
        <Button
          testID="sign-in-button"
          style={[CommonStyles.button, styles.btnInner]}
          displayArrow={false}
          disabled={selectedItem == undefined ? true : false}
          onClick={() => {
            handleSendEmail()
          }}
        >
          DELETE ACCOUNT
        </Button>
      </KeyboardAvoidingView>
    </ScrollView>
  )
}

export default DeleteAccountReason

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F5F9' },
  titleSection: {
    paddingTop: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionsSection: {
    paddingHorizontal: 24,
  },
  titleMessage: {
    paddingLeft: 45,
    fontSize: 20,
    fontFamily: 'Quicksand-Bold',
    lineHeight: 27,
    textAlign: 'center',
    color: '#12162D',
  },
  questionText: {
    paddingTop: 24,
    paddingBottom: 16,
    paddingLeft: 30,
    fontSize: 16,
    fontFamily: 'Quicksand-Bold',
    lineHeight: 27,
    color: '#12162D',
  },
  optionItem: {
    height: 44,
    marginBottom: 8,
    borderRadius: 6,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 14,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
  },
  additionalNotesStyle: {
    height: 157,
    borderRadius: 6,
    paddingTop: 8,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
  },
  optionText: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    lineHeight: 20,
    color: '#12162D',
  },
  additionalNOtesPlaceholder: { color: '#12162D', fontSize: 12, flex: 1 },
  btnInner: {
    paddingBottom: 40,
    top: 50,
  },
})
