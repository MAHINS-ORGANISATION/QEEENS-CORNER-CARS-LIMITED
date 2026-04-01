# Queen's Garage - Permissions Used

## Android Permissions

Declared in app config:

- `android.permissions`: `[]`

Meaning:

- No custom Android runtime permissions are explicitly requested by the app.
- The app does not require contacts, location, camera, microphone, SMS, call logs, or storage permissions for the implemented features.

## Practical Interpretation

Current app behavior is designed to run without requesting user-granted runtime permissions.

If future features add native capabilities (for example camera upload, file import, location, notifications, or direct calling), this list and store disclosures must be updated before release.
