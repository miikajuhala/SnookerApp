!heroku servers update on 28.11 might cause temporary problems!



https://user-images.githubusercontent.com/77334107/199263270-af002a5b-02a8-4920-859e-194ee22bcae9.mov

![IMG-1172](https://user-images.githubusercontent.com/77334107/199264141-61978212-6cd9-4045-a7f5-b237929e0fbc.PNG)

![IMG-1173](https://user-images.githubusercontent.com/77334107/199264144-ba6c138c-0eeb-4165-b6b1-f5c812576fd5.PNG)

# This app is for mobile use; currently running in cloud, use this from mobile client:
# 1. Clone repo https://github.com/miikajuhala/SnookerAppMobileEnv -> 
# 2. run on expo mobile envioroment to test
- Snooker game score calculations
- Undo, restart and save game
- Mix of native app and in-app browser
- Continue saved game later
- Java spring server 

-----------------------------------------------------

# Mobile app builds

This project is wrapped with Capacitor for Android and iOS app builds.

## Capacitor commands

### `npm run cap:sync`

Builds the React app and syncs the generated web assets into the native Android and iOS projects.

### `npx cap open android`

Opens the Android project in Android Studio.

### `npx cap open ios`

Opens the iOS project in Xcode. This requires macOS, Xcode, and CocoaPods.

The native app id is `com.miikajuhala.snookerapp` and the app display name is `Snooker`.

-----------------------------------------------------

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
