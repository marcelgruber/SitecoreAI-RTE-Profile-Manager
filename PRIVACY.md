# Privacy Policy — SitecoreAI RTE Profile Manager

**Last updated:** April 5, 2026

This privacy policy describes how the **SitecoreAI RTE Profile Manager** Chrome extension (“**Extension**”) handles information when you use it. It is written to support transparency requirements for the [Chrome Web Store](https://developer.chrome.com/docs/webstore/program-policies/privacy/), including how data is collected, used, and shared, and which parties receive user data.

If you use this Extension, you agree to this policy. If you do not agree, do not use the Extension.

## Summary

- The Extension **does not sell** your personal information.
- The Extension **does not include analytics, advertising, or crash-reporting** services that send data to the developer.
- The Extension **stores Sitecore API credentials locally** on your device (if you choose to save them) and **sends data you direct it to send** to **Sitecore’s cloud services** so you can manage RTE profiles in your own SitecoreAI environment.

## Who this policy covers

This policy applies to use of the Extension. The Extension is operated as an independent tool; it is **not** an official Sitecore product.

## Information the Extension processes

### 1. Credentials and connection details (stored locally)

If you enter **Sitecore Cloud API credentials** and choose to persist them, the Extension stores the following in **`chrome.storage.local`** (on your device only, in your browser profile):

- **Client ID**
- **Client secret**
- **Environment ID** (your Sitecore environment identifier)

You can remove stored credentials from within the Extension (disconnect / clear saved credentials, as provided in the UI). Removing them deletes that data from local storage.

**OAuth access tokens** obtained after you connect are kept **in memory** for your active session (they are **not** written to `chrome.storage.local` in the current version of the Extension). When you close the Extension UI or disconnect, that session data is cleared from the Extension’s in-memory state.

### 2. Data sent to Sitecore (at your direction)

When you connect and use features (profiles, sites, API inspector, etc.), the Extension communicates **only with Sitecore-operated endpoints** that you authorize with your credentials, including:

| Purpose | Service (as used by the Extension) |
|--------|--------------------------------------|
| OAuth 2.0 token request (client credentials) | `https://auth.sitecorecloud.io` |
| Sitecore Cloud / SitecoreAI APIs (e.g. editor profiles, sites) | `https://xmapps-api.sitecorecloud.io` |

Through those requests, **Sitecore** may process:

- Authentication-related data you supply (e.g. client ID and secret as part of the token request).
- API requests and responses needed to list, create, update, or delete RTE profiles and related configuration, consistent with your Sitecore environment and account permissions.

**What exactly Sitecore logs or retains** is governed by **Sitecore’s own terms and privacy documentation**, not by this policy. This Extension does not control Sitecore’s servers.

### 3. Data the Extension does not intentionally collect

The Extension **does not**:

- Run **remotely hosted code** (all executable code ships inside the Extension package).
- Embed **third-party analytics**, **advertising**, or **behavioral tracking** SDKs.
- Send your credentials or API traffic to the Extension developer’s servers (there are **no** such backend endpoints in the Extension).

## How we use information

Information processed by the Extension is used **solely** to:

- Save optional credentials locally so you can reconnect without retyping them.
- Authenticate to Sitecore Cloud and call Sitecore APIs **you** trigger (manage profiles, sites, inspect responses, etc.).

## How information is shared

- **Sitecore:** When you use the Extension while connected, requests and payloads required for those operations are transmitted to **Sitecore** at the endpoints above. That sharing is **necessary** to perform the functions you request.
- **Extension developer:** The Extension does **not** transmit your credentials or Sitecore API content to the developer by design.

No other **third parties** receive user data from the Extension for analytics or advertising.

## Storage and security

- **Local storage:** Credentials are stored using Chrome’s extension storage (`chrome.storage.local`). Access is limited to this Extension within your browser profile.
- **Network:** Connections use HTTPS to Sitecore endpoints. You should protect your machine, browser profile, and credentials like any high-privilege API access.

## Your choices and controls

- You can **avoid saving** credentials and enter them only when needed.
- You can **clear** saved credentials using the Extension’s disconnect / clear flows.
- You can **uninstall** the Extension, which removes the Extension and its stored extension data according to Chrome’s behavior for removed extensions.

## Children’s privacy

The Extension is not directed at children under 13 (or the age required in your jurisdiction), and it is not intended to collect personal information from children.

## International users

If you use Sitecore Cloud services, data may be processed in locations and under practices described by **Sitecore** and your agreement with Sitecore.

## Changes to this policy

We may update this policy from time to time. The **Last updated** date at the top will change when we do. Continued use of the Extension after changes means you accept the updated policy.

## Contact

For questions about this Extension and this policy, open an issue on the project repository:

**https://github.com/marcelgruber/SitecoreAI-RTE-Profile-Manager**

---

*This document is provided for transparency and Chrome Web Store listing purposes and does not constitute legal advice.*
