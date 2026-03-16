# Jointly: React Native App

## Installation

Runs `husky install`

```
$ yarn prepare
```

Access private GitHub Package(s) requires setting up your `$HOME/.npmrc`. See the [@jointlybetter/createenv](https://github.com/JointlyBetter/createenv) project for setup instructions.

Install node packages

```
$ yarn install
```

## Configuration & Run

### Setup your local environment

Generate the `.env` file with local and cloud resource references for local development.

`yarn create-env`

### iOS

Run the normal pod install, `$ cd ios && pod install`

Run on staging: `$ yarn ios:staging`<br />
Run on production: `$ yarn ios`

### Android

Run on staging: `$ yarn android:staging`<br />
Run on production: `$ yarn android`

## Configuration on M1

### iOS

There is a helper script to setup m1 chipset

`$ yarn pod`<br />
or<br />
`$ cd ios && arch -x86_64 pod install`

Run the project. If GoogleMaps or any other libraries are not compiled, right-click Xcode, open **Get Info**, check **Open using Rosetta**, and compile again.

## Troubleshooting

#### **[iOS]** Warning: RCTBridge required dispatch_sync to load RNGestureHandlerModule.

<br>
Update the `ios/Jointly/AppDelegate.m` file with the following:

```swift
#import "AppDelegate.h"

// NEW CODE

#if RCT_DEV
#import "RNGestureHandlerModule.h"
#endif

// END

#import <React/RCTBridge.h>
#import <React/RCTBundleURLProvider.h>
#import <React/RCTRootView.h>

...

- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions
{
#ifdef FB_SONARKIT_ENABLED
  InitializeFlipper(application);
#endif

  RCTBridge *bridge = [[RCTBridge alloc] initWithDelegate:self launchOptions:launchOptions];
  RCTRootView *rootView = [[RCTRootView alloc] initWithBridge:bridge
                                               moduleName:@"Jointly"
                                               initialProperties:nil];

// NEW CODE

#if RCT_DEV
  [bridge moduleForClass:[RNGestureHandlerModule class]];
#endif

// END

  if (@available(iOS 13.0, *)) {
      rootView.backgroundColor = [UIColor systemBackgroundColor];
  } else {
      rootView.backgroundColor = [UIColor whiteColor];
  }

  self.window = [[UIWindow alloc] initWithFrame:[UIScreen mainScreen].bounds];
  UIViewController *rootViewController = [UIViewController new];
  rootViewController.view = rootView;
  self.window.rootViewController = rootViewController;
  [self.window makeKeyAndVisible];
  return YES;
}
```
