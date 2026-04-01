# Queen's Garage - Google Play Data Safety

## Recommended Declaration

For this project, declare:

- Data collected: **No**
- Data shared: **No**
- Data processed ephemerally: **No**
- Required user account: **No**

## Why This Declaration Fits The Current App

- The app does not request Android runtime permissions (`android.permissions` is an empty array).
- The app does not include analytics, ads, or tracking SDKs.
- The app does not send personal data to backend servers.
- Contact is handled by launching the user's external email app (`mailto:`), not by collecting data inside the app.
- In-app profile/order inputs are used in-app only and not collected by the developer.

## Play Console Data Safety Form (Practical Answers)

Use the following choices in the Data safety form:

1. Does your app collect or share any of the required user data types?
   - **No**

2. Is all of the user data collected encrypted in transit?
   - **Not applicable** (no data collected)

3. Do you provide a way for users to request data deletion?
   - **Not applicable** (no developer-collected data)

## Notes

- If you later add analytics, crash reporting, login, backend APIs, cloud sync, or ad SDKs, this declaration must be updated before release.
- Keep this file as your internal compliance reference for future updates.
