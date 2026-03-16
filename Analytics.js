import { Mixpanel } from 'mixpanel-react-native'
import OneSignal from 'react-native-onesignal'
import Config from 'react-native-config'

export class MixpanelManager {
  static sharedInstance = MixpanelManager.sharedInstance || new MixpanelManager()

  constructor() {
    this.mixpanel = new Mixpanel(Config.MIXPANEL_TOKEN)
    this.mixpanel.init()
    this.mixpanel.setLoggingEnabled(true)
  }
}

export const MixpanelInstance = MixpanelManager.sharedInstance.mixpanel

export const configOneSignal = async (userId, authHash) => {
  const mixpanel = MixpanelInstance
  
  if (userId) {
		mixpanel.getPeople().set({ $onesignal_user_id: userId })
    OneSignal.setExternalUserId(userId, authHash, (results) => {
      console.log('Results of setting external user id');
      console.log(results);
    })
  }
}
