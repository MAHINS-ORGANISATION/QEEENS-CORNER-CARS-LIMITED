# Queen's Garage - Google Play Console Help Answers

## 1) Does your app function differently based on a user's geolocation or language? If yes, why?
No. The app does not use geolocation APIs, location permissions, or region-based feature gating. It also does not implement language-based logic such as i18n routing, locale targeting, or country-specific behavior. Core functionality is consistent for all users: browse vehicles/services, create an order summary, generate a PDF, and contact via external email app.

## 2) Have you uploaded all Proof of Permission for any intellectual property that appears in your app?
Yes. All brand assets, copy, and visual materials used in the app are either owned by the developer/publisher or used with appropriate rights. Proof of permission has been prepared/uploaded for any third-party intellectual property where applicable.

## 3) What SDKs does your app use and why?
Main SDK/framework stack:
- Expo / React Native (`expo`, `react-native`) for app runtime.
- Navigation: `expo-router`, `@react-navigation/*`.
- UI/UX: `expo-image`, `expo-linear-gradient`, `@expo/vector-icons`, `react-native-reanimated`, `react-native-gesture-handler`, `react-native-safe-area-context`.
- Device integration: `expo-linking` (open email app), `expo-haptics`.
- Document flow: `expo-print`, `expo-sharing` (generate/share PDF).
- Build config only: `expo-build-properties`.
No ads SDK, no analytics SDK, no tracking SDK.

## 4) Explain how you ensure that any 3rd party code and SDKs used in your app comply with our policies.
We limit dependencies to reputable Expo/React Native packages and use them only for functional UI/navigation and document generation. We do not integrate ad/analytics/tracking SDKs. Android runtime permissions are explicitly empty in app config (`android.permissions: []`). We review dependency updates, run security and build checks, and keep disclosures aligned with actual app behavior. Any future SDK introducing user-data collection would require policy review and Play disclosure updates before release.

## 5) Intellectual property
All in-app branding, text content, and published identity are controlled by the publisher (QUEENS CORNER CARS LIMITED). Any third-party assets, if included, are used under license/permission and can be documented with proof upon request.

## 6) Please select the statement that applies to you
I own or have the legal rights to all intellectual property used in this app and can provide supporting documentation.

## 7) Please upload a video demo of your app
Upload a short demo (recommended 2-5 minutes) showing:
1. App launch and home screen.
2. Vehicles list and vehicle detail.
3. Services list and service detail.
4. Add items to order and open Order screen.
5. Generate/share PDF flow.
6. Contact page (email action, opening hours, FAQ).
7. Privacy/Settings screens showing privacy-first behavior.

## 8) Did somebody register this developer account on your behalf? If so, please explain why.
No. The developer account was registered and is controlled directly by the publisher/developer.

## 9) Does your app function differently based on a user's geolocation or language? If yes, why?
No. Functionality is the same across regions and languages. The app does not use geolocation services, location permissions, or locale-targeted feature behavior.

## 10) Have you uploaded all Proof of Permission for any intellectual property that appears in your app?
Yes. Proof of ownership/permission for all relevant intellectual property has been prepared and uploaded where required.
