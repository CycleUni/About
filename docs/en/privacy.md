# Privacy Policy

::: warning Draft
This document is a draft and takes effect only once confirmed. Items marked [TO BE CONFIRMED] need to be filled in or checked.
:::

> Last updated: December 10, 2026 (draft)

The CycleUni Account (the "Account") respects your privacy. This policy explains what data we collect for sign-in and account management, why, how we use and protect it, and what rights you have. It is written under Taiwan's Personal Data Protection Act (the "PDPA") and related rules.

Data that the Products (UniBooks, UniCou and others) create and keep inside the Product is described in each Product's own privacy policy.

---

## 1. Controller and Contact

The Account is built and run by the **CycleUni team**. For any question or request about personal data, contact us through [GitHub](https://github.com/CycleUni). [TO BE CONFIRMED: dedicated contact mailbox]

---

## 2. Data We Collect

### 2.1 Account data

- Email (and whether it is confirmed), display name, given and family name, username, avatar URL, language preference
- Password: stored only as a hash (PBKDF2); we cannot read the original password
- Which Products you have used, with the first and latest time
- The documents you agreed to, their versions and the time

### 2.2 Third-party and school sign-in data

| Sign-in method | Data we receive |
| --- | --- |
| **Google** | Google account identifier (`sub`), email and whether Google verified it, name, avatar |
| **Apple** | Apple user identifier, the email Apple provides (possibly a private relay address), the name given at first authorization |
| **School single sign-on** | School account identifier, email, name, and the school code, student number and affiliation (for example student or staff) the school provides |
| **Passkeys** | Public key, credential ID and the name you give it; the private key stays on your device or password manager and is never visible to us |

We **do not** access your Gmail, cloud storage, contacts, calendar or any other Google, Apple or school data.

### 2.3 Devices and security data

- Sessions: creation, last-used and expiry time, sign-in method, your device name (if any), browser information (User-Agent)
- IP address: kept only as a hash, to prevent abuse and show suspicious sign-ins; the raw IP is not stored [TO BE CONFIRMED]
- Audit records: security events such as sign-in, failed sign-in, password and sign-in-method changes, locking, merging and deletion
- Human verification: sign-up, sign-in and forgot-password go through Cloudflare Turnstile, and Cloudflare may process your IP address and browser signals for this

### 2.4 Email

We send confirmation messages, password-reset messages and security notices from account@cycleuni.com, delivered through Mailjet; messages pass through its systems. School-verification messages are sent the same way: the campus-address verification link goes to the campus address you provide, and student-ID decisions, revocations and expiry reminders go to your sign-in email.

### 2.5 School-verification data

You can prove to the Account that you belong to a school. Verifying is your choice, though a Product may require it before opening some features. We keep:

| Item | Content |
| --- | --- |
| **Your declared school** | The school you chose in a region, and whether you have been asked or skipped the question |
| **Campus-email verification** (by a campus-address link or a campus Google account) | The campus address, school, method, verification time, last renewal time and expiry time (valid for 2 years; a reminder is sent 30 days before expiry); if you unbind it or an administrator revokes it, the revocation time, reason and who did it |
| **Student-ID verification** | The student number you enter, the photo of your student ID you upload, the school, request status (pending, approved, rejected, cancelled), rejection reason, reviewer and review time |

A student-ID photo and number are sensitive personal data; upload only what verification needs. We do not use them for anything other than verification.

---

---

## 3. Why We Use It

1. To create and recognize your account, verify your identity and let you sign in
2. To give your identity data (next section) to the Product you sign in to
3. To send confirmation, password-reset and security messages
4. To keep things secure and detect and prevent abuse, fraud and unauthorized access
5. To record which version of the terms you agreed to
6. To verify that you belong to a school, send school-verification notices when you ask or before expiry, review student-ID requests and prevent one student number from being used by several accounts

Google user data is used **only** for sign-in and account data. It is not used for advertising, is not sold, and is not used to train any AI or machine-learning model.

---

## 4. Who Can See Your Data

| Who | What they see |
| --- | --- |
| **The Product you sign in to** | Your account identifier, email, display name, given and family name, avatar, language, username and (with school sign-in) school code, student number and affiliation. A Product cannot see your password, passkeys or other Products' data |
| **Recipients of school-verification data** | A Product receives only the fact that you were verified at a school in a region (school, method, verification and expiry time). A Product does **not** receive your student-ID photo, and does not receive your student number or campus address in ordinary verification lookups or notices; it may receive them only to show you your own verification status. How a Product uses these facts is described in its own privacy policy |
| **Student-ID reviewers** | Platform administrators (a passkey sign-in is required in production) see, when reviewing, your student number, photo, declared school and past requests, and other accounts that used the same student number at the same school (to detect reuse). Every viewing of a photo is logged. [TO BE CONFIRMED: whether to authorize reviewers scoped to a region; the code currently allows platform administrators only] |
| **Other users** | A Product may show other users your display name, username and avatar (not your email), depending on that Product's settings |
| **Platform administrators** | Account data and audit records needed for operation and security |

---

## 5. Sharing

We **do not sell, rent or transfer** your personal data. We share it only:

1. **With service providers** needed to run the Account: Cloudflare (hosting, database, human verification) and Mailjet (email delivery)
2. **With the sign-in provider you choose**: when you sign in with Google, Apple or your school, that provider knows you signed in to the Account and handles it under its own policy
3. **When the law requires**, by law or at the request of a judicial authority
4. **With your consent**

---

## 6. Retention

| Data | Kept for |
| --- | --- |
| Account data | As long as the account exists; after deletion, see section 7 |
| Sessions | Up to 30 days; they expire after 7 days of inactivity |
| One-time links (confirmation, reset) | Deleted once used or expired |
| Pending accounts created by invitation and never signed in | Deleted after 14 days |
| Audit records | 365 days, then deleted automatically |
| Mail delivery records (message ids used to avoid duplicates) | 7 days |
| Self-registered accounts never confirmed and never signed in | Deleted after 14 days (with any school-verification data) |
| Student-ID photos | Deleted as soon as the request is approved or rejected, or you cancel it; at most 30 days while pending, after which it is cancelled and the photo deleted; failed deletions are retried daily, and photos with no matching request are removed daily |
| Student-ID request records (including the student number) | Approved: kept until the account is deleted (so one student number is approved for one account only); rejected or cancelled: deleted after 365 days |
| School-verification records (including campus address and student number) | Kept while valid and while the account exists. Once a verification is inactive (you unbound it, it was revoked, or it expired and was not renewed), the campus address and student number are cleared after 90 days [TO BE CONFIRMED: 90 days is the intended rule; automatic clearing is not yet implemented in the code and must not take effect until it is; until then an inactive verification keeps its campus address, which also stops other accounts from verifying with that address] |
| Your declared school | As long as the account exists |

---

## 7. Deleting Your Account

You can delete your account at any time in the account center (a recent sign-in is required). After deletion:

- Your email, name, username, avatar, password, sign-in methods and passkeys are removed or anonymized immediately
- Your school-verification data (declared school, campus address, student number, student-ID requests and any remaining student-ID photo) is deleted immediately; an approved student number is released with it
- All devices are signed out
- We notify the Products you used, and each handles your data in that Product under its own policy
- For security and audit, necessary audit records are kept and no longer show data that identifies you [TO BE CONFIRMED]; school-verification audit records contain only the school, method and request id, never the student number or full campus address, and are kept 365 days

If you signed in with Google, you can also revoke access at [myaccount.google.com/permissions](https://myaccount.google.com/permissions).

---

## 8. Security

- HTTPS everywhere
- Passwords are stored as hashes; sensitive configuration such as client secrets is stored encrypted
- Only a hash of the session credential is stored; sensitive actions (changing the password, adding or removing sign-in methods, deleting the account) need a recent sign-in
- Repeated wrong passwords temporarily lock the account; administration is limited to platform administrators and requires a passkey
- Student-ID photos are kept in private storage with no public address; only the administrator review endpoint can read them, responses are not cached, and Products cannot obtain them
- Access to data follows the principle of least privilege

---

## 9. Your Rights

Under Article 3 of the PDPA you may, for your personal data:

1. Ask to inquire about or review it
2. Ask for a copy
3. Ask to add to or correct it
4. Ask us to stop collecting, processing or using it
5. Ask to delete it

Most data can be viewed, changed and deleted directly in the account center. For other requests, use the [contact](#_1-controller-and-contact) above; we reply within **15 days**.

---

## 10. Minors

The Account is for adults. People under 18 need the consent of a legal guardian.

---

## 11. Google API Services User Data Policy

The CycleUni Account's use and transfer of information received from Google APIs follows the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.

---

## 12. Changes to This Policy

We may revise this policy for legal or service reasons. Significant changes are announced at sign-in or in the account center, and the new version is offered for your agreement. Continuing to use the Account after a revision means you accept it.
