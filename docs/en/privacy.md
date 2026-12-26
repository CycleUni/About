# Privacy Policy

> Last updated: December 26, 2026

The CycleUni Account (the "Account") respects your privacy. This policy explains what data we collect for sign-in and account management, why, how we use and protect it, and what rights you have. It is written under Taiwan's Personal Data Protection Act (the "PDPA") and related rules.

UniCou is currently the Product that uses the Account to sign in; UniBooks currently uses a separate account. Data that the Products (UniBooks, UniCou and others) create and keep inside the Product is described in each Product's own privacy policy. Analytics on the CycleUni website, cycleuni.com, and traffic statistics on the website and in the account centre are described in sections 10A and 10B.

---

## 1. Controller and Contact

The Account is built and run by the **CycleUni team**. For any question or request about personal data, email [support@cycleuni.com](mailto:support@cycleuni.com) or contact us through [GitHub](https://github.com/CycleUni).

---

## 1A. Notice Under Article 8 of the PDPA

Under Article 8 of the PDPA, we give you the following information when we collect your personal data. Details are in the other sections.

| Item | Content |
| --- | --- |
| **Collecting party** | The CycleUni team (who builds and runs the Account) |
| **Purposes** | (1) Account sign-in and identification; (2) school verification; (3) handling sanctions (locks, suspensions, bans) and appeals; (4) audit and security |
| **Categories of personal data** | Email, name (display name, given and family name), school (your declared school and verification records), language preference, sanction records, audit records (carrying your internal account id); the full list is in section 2 |
| **Period of use** | While the account exists, plus the retention periods in sections 6 and 7. Audit records: 365 days (failed sign-ins: 30 days); sanction records: see section 6. |
| **Area of use** | The database is hosted by Neon, whose data centres are outside the Republic of China (Taiwan); student-ID photos and server logs are held by Cloudflare and email passes through Mailjet, whose systems may be located inside or outside the Republic of China (Taiwan) |
| **Recipients** | Account staff (by role and scope), the Products you sign in to (currently UniCou), service providers (Neon, Cloudflare, Mailjet and others, see section 5), and authorities entitled by law. What each can see is in section 4 |
| **Method of use** | Stored electronically in databases, and searched, compared and displayed within the purposes above |
| **Your rights and how to use them** | Under Article 3 of the PDPA you may ask to inquire about or review your data, ask for a copy, ask to add to or correct it, ask us to stop collecting, processing or using it, and ask to delete it. Email [support@cycleuni.com](mailto:support@cycleuni.com) (for UniBooks requests, support@unibooks.app; for UniCou requests, support@unicou.app). We reply to access and copy requests within 15 days, and to correction, stop and deletion requests within 30 days. Where needed, each period may be extended by the same length, and we will tell you the reason in writing. See section 9 |
| **Effect of not providing data** | You may decline, but without the data needed to sign in, such as your email, we cannot create an account and you cannot use the Account to sign in to the Products. Without school-verification data you can still use the account, but not features a Product opens only after verification |

The sanction and audit records we keep are **still personal data**, not anonymous data, even when they no longer carry your email and name, because they still carry your internal account id. This policy and the PDPA continue to apply to them.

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
| **School single sign-on** | School account identifier, email, name, and the school code and affiliation (for example student or staff) the school provides. If the school returns a student number, we neither store it nor pass it to the Products |
| **Passkeys** | Public key, credential ID and the name you give it; the private key stays on your device or password manager and is never visible to us |

We **do not** access your Gmail, cloud storage, contacts, calendar or any other Google, Apple or school data.

### 2.3 Devices and security data

- Sessions: creation, last-used and expiry time, sign-in method, your device name (if any), browser information (User-Agent)
- IP address: sign-in sessions and audit records keep only a hash of it. The hash key changes every week, so it can only link abuse or security events within the same week; it cannot follow you across weeks or be turned back into the IP. The raw IP address is kept only for a short time, in the two items below
- Abuse-prevention counters: when you sign up, ask to reset your password or enter a wrong password, we count attempts by email or IP address to limit mail and sign-in attempts, and keep the counters for at most 24 hours
- Server logs: the time, address, result, browser information and IP address of requests that reach the Account's servers, and error messages (which may contain data being processed at the time, such as an email address), held by Cloudflare for at most 7 days
- Audit records: security events such as sign-in, failed sign-in, password and sign-in-method changes, locking, merging and deletion; each record carries your internal account id
- Sanction records: if your account is locked, suspended or banned for a security concern or a breach of the rules, we record the sanction type, reason category, the note shown to you, start and end times, and an internal note readable only by authorized staff
- Human verification: sign-up, sign-in and forgot-password go through Cloudflare Turnstile, and Cloudflare may process your IP address and browser signals for this

### 2.4 Email

We send confirmation messages, password-reset messages and security notices from services@cycleuni.com, delivered through Mailjet; messages pass through its systems. School-verification messages are sent the same way: the campus-address verification link goes to the campus address you provide, and student-ID decisions, revocations and expiry reminders go to your sign-in email.

### 2.5 School-verification data

You can prove to the Account that you belong to a school. Verifying is your choice, though a Product may require it before opening some features. We keep:

| Item | Content |
| --- | --- |
| **Your declared school** | The school you chose in a region, and whether you have been asked or skipped the question |
| **Campus-email verification** (by a campus-address link or a campus Google account) | The campus address, school, method, verification time, last renewal time and expiry time (valid for 2 years; a reminder is sent 30 days before expiry); if you unbind it or an administrator revokes it, the revocation time, reason and who did it |
| **Student-ID verification** | The student number you enter, the photo of your student ID you upload, the school, request status (pending, approved, rejected, cancelled), rejection reason, reviewer and review time |

A student-ID photo and number are sensitive personal data; upload only what verification needs. We do not use them for anything other than verification.

You can see your own data listed above, including the campus address, student number and request status, on the school page of the account center (backed by `GET /me/school`). The photo is deleted once a decision is made or you cancel, so it is not shown.

### 2.6 Staff role data

If you work for CycleUni (for example as a student-ID reviewer), the Account keeps your roles and their scope (everything, a region or a school), and who granted them and when. This data is held by the Account; a Product is only asked what role you hold in that Product. Granting and revoking are audit-logged.

---

---

## 3. Why We Use It

1. To create and recognize your account, verify your identity and let you sign in
2. To give your identity data (next section) to the Product you sign in to
3. To send confirmation, password-reset and security messages
4. To keep things secure and detect and prevent abuse, fraud and unauthorized access
5. To record which version of the terms you agreed to
6. To verify that you belong to a school, send school-verification notices when you ask or before expiry, review student-ID requests and prevent one student number from being used by several accounts
7. To handle sanctions (locks, suspensions, bans) and your appeals, and to judge whether rules are broken repeatedly

Google user data is used **only** for sign-in and account data. It is not used for advertising, is not sold, and is not used to train any AI or machine-learning model.

---

## 4. Who Can See Your Data

| Who | What they see |
| --- | --- |
| **The Product you sign in to** | At sign-in: your account identifier, email, display name, given and family name, avatar, language, username, how and when you signed in, whether the account has a password and (with school sign-in) school code and affiliation. What stays in sync afterwards is only the account and sanction state (whether you are locked, suspended or banned, the sanction type, reason category, the note shown to you, end time and appeal contact), the document versions you hold, your declared school and school-verification status, and any staff roles you hold in that Product. The student number and campus address are not provided through standing sync or event notices, and **neither are internal notes, your password, passkeys or other Products' data**. How a Product uses this data is in its own privacy policy |
| **Recipients of school-verification data** | A Product ordinarily receives only the fact that you were verified at a school in a region (school, method, verification and expiry time). **Bulk lookups (for example showing other people's badges) and event notifications do not carry your campus address or student number.** But when you open your own school screen inside a Product, that Product calls `getSchoolStatus` and may receive your campus address, student number and request status (only for you, and only in the Product you are using). **Your student-ID photo is never given to any Product.** How a Product uses this data is described in its own privacy policy |
| **Student-ID reviewers** | Staff holding the student-ID reviewer role. Platform administrators can see every request; reviewers scoped to a region see only requests and photos in their own regions (a request outside their scope does not exist for them, and neither do your requests in other regions). When reviewing they see your student number, photo, declared school and past requests, and other accounts that used the same student number at the same school (to detect reuse). In production, staff cannot use the administration tools after signing in with only a password; they must use a passkey, Google, Apple or a school account. Every viewing of a photo is logged |
| **Other users** | A Product may show other users your display name, username and avatar (not your email), depending on that Product's settings; your avatar also depends on your setting in the account center |
| **Platform administrators and other staff** | Account data and audit records needed for operation and security, limited by role and scope (for example support staff can look up and revoke school verifications and lock ordinary accounts; auditors are read-only and cannot see student-ID photos). Staff role data is held by the Account and audit-logged |

---

## 5. Sharing

We **do not sell, rent or transfer** your personal data. We share it only:

1. **With service providers** needed to run the Account: Neon (database), Cloudflare (hosting, storage of student-ID photos, server logs, human verification) and Mailjet (email delivery); on wide screens the `/about` pages, where this policy is published, load their fonts from Google Fonts, so Google may receive your IP address and browser type; visits to the CycleUni website are counted with Google Analytics (section 10A), and visits to the website and the account centre with Cloudflare Web Analytics (section 10B)
2. **With the sign-in provider you choose**: when you sign in with Google, Apple or your school, that provider knows you signed in to the Account and handles it under its own policy. In some browsers the sign-in page loads a Google sign-in component, so Google receives your IP address and browser information even if you do not choose to sign in with Google
3. **When the law requires**, by law or at the request of a judicial authority
4. **With your consent**

---

## 6. Retention

| Data | Kept for |
| --- | --- |
| Account data | As long as the account exists; after deletion, see section 7 |
| Sessions | Up to 30 days, expiring after 7 days of inactivity; deleted 1 day after they expire |
| One-time links (confirmation, reset) | Invalid once used or expired; deleted 1 day after they expire |
| Pending accounts created by invitation and never signed in | The Product that invited you sets the period: in UniCou it is 90 days, extended automatically while the course is still taking attendance or opening questions; 14 days when the Product sets none. Deleted after that |
| Audit records (including photo views and staff role changes; they carry your internal account id) | 365 days, then deleted automatically; records of failed sign-ins, 30 days. Deleting the account does not delete them earlier |
| Abuse-prevention counters (email, IP address) | At most 24 hours |
| Server logs | As long as Cloudflare keeps them, at most 7 days |
| Mail delivery records (message ids used to avoid duplicates) | 7 days |
| Sanction records (type, reason category, note shown to you, start and end times, internal note) | While the account exists: kept for 2 years after the sanction ends (lifted or expired); a permanent ban with no end date is reviewed by staff at least every 2 years for whether it still needs to be kept. After the account is deleted: only the sanction skeleton (type, reason category, dates) is kept, and it is erased 1 year after the later of account deletion and the end of the sanction; free text (the note shown to you and the internal note) is cleared at deletion. Purpose: handling appeals and judging repeated breaches |
| Self-registered accounts never confirmed and never signed in | Deleted after 14 days (with any school-verification data) |
| Student-ID photos | Deleted as soon as the request is approved or rejected, or you cancel it; at most 30 days while pending, after which it is cancelled and the photo deleted; failed deletions are retried daily, and photos with no matching request are removed daily |
| Student-ID request records (including the student number) | Approved: the record (status, times, reviewer) is kept, but the **student number only while your school verification still holds it**; once the verification has been inactive for 90 days the number is cleared (after that, the same number can be approved again, and reuse detection no longer works for a cleared number). Rejected or cancelled: the whole record, with its student number, is deleted after 365 days |
| School-verification records (including campus address and student number) | Kept while valid and while the account exists. Once a verification is inactive (you unbound it, it was revoked, or it expired and was not renewed) for 90 days, a daily job clears its campus address, student number and revocation reason; the record itself (school, method, times) stays for audit. After clearing, the campus address can be verified by another account, and an expired verification can no longer be renewed with the old address, only re-verified |
| Campus-address confirmation links | Valid for 24 hours; deleted 1 day after expiry |
| Your declared school | As long as the account exists |

Database restore backups have a period of their own, during which deleted data may still exist in a backup.

---

## 7. Deleting Your Account

You can delete your account at any time in the account center (a recent sign-in is required). After deletion:

- Your email, name, username, avatar, password, sign-in methods and passkeys are removed or anonymized immediately
- Your school-verification data (declared school, campus address, student number, student-ID requests and any remaining student-ID photo) is deleted immediately; an approved student number is released with it. Any staff roles you hold are removed as well
- All devices are signed out
- We notify the Products you used, and each handles your data in that Product under its own policy. UniBooks currently uses a separate account, which is not deleted with this one; please delete that one in UniBooks
- For security and audit, necessary audit records are kept for 365 days. They contain only your internal account id, the event type and the time, and no longer carry your email, name or similar data; but the account id is still the same id, so these records **are still personal data**, not anonymous, and not completely unlinkable to you
- If your account was ever locked, suspended or banned, the sanction skeleton (type, reason category, start and end dates) is kept: deleting the account ends any sanction still in force, and the skeleton is erased 1 year after the later of account deletion and the end of the sanction; free text such as the note shown to you and the internal note is cleared when the account is deleted. These retained records are also still personal data
- School-verification audit records contain only the school, method and request id, never the student number or full campus address, and are kept 365 days

If you signed in with Google, you can also revoke access at [myaccount.google.com/permissions](https://myaccount.google.com/permissions).

---

## 8. Security

- HTTPS everywhere
- Passwords are stored as hashes; sensitive configuration such as client secrets is stored encrypted
- Only a hash of the session credential is stored; sensitive actions (changing the password, adding or removing sign-in methods, deleting the account) need a recent sign-in
- Repeated wrong passwords temporarily lock the account; administration is limited to staff, authorized by role and region scope and checked on every request, and does not accept sign-in with only a password
- Student-ID photos are kept in private storage with no public address; only the authorized review endpoint can read them (the reviewer's region scope is checked before the photo is read), every read is audit-logged, responses are not cached, and Products cannot obtain them
- Access to data follows the principle of least privilege

---

## 9. Your Rights

Under Article 3 of the PDPA you may, for your personal data:

1. Ask to inquire about or review it
2. Ask for a copy
3. Ask to add to or correct it
4. Ask us to stop collecting, processing or using it
5. Ask to delete it

Most data can be viewed, changed and deleted directly in the account center. For other requests, email [support@cycleuni.com](mailto:support@cycleuni.com) (for UniBooks requests, support@unibooks.app; for UniCou requests, support@unicou.app) with your registered email so we can check your identity. We reply to access and copy requests within **15 days**, and to correction, stop-processing and deletion requests within **30 days**. Where needed, each period may be extended by the same length, and we will tell you the reason in writing.

---

## 10. Minors

The Account is for adults. People under 18 need the consent of a legal guardian.

---

## 10A. Website Analytics (Google Analytics)

This section covers only the home page and product pages of the CycleUni website, cycleuni.com (`/`, `/unibooks/`, `/unicou/` and their English versions). The account centre (`/account`) and the `/about` pages, where this policy is, do not use Google Analytics.

We use **Google Analytics 4**, provided by Google, to count visits to the website: how many people visit, where they come from and which content is useful, so that we can improve the site.

| Item | Details |
| --- | --- |
| **What is collected** | The pages you view and when, the referring address, your browser and device type, screen size, language setting, and an approximate region estimated from your IP address. Google Analytics 4 does not log or store your IP address |
| **Cookies** | Google Analytics sets two cookies in your browser, `_ga` and `_ga_<ID>`, which use a random number to tell browsers apart. By default they last 2 years |
| **Link to your account** | This data is not linked to your CycleUni account or to your data in UniBooks or UniCou |
| **Processor** | Google LLC processes this data for us, and it may be stored outside Taiwan. For how Google handles it, see the [Google Privacy Policy](https://policies.google.com/privacy) and [How Google uses information from sites that use its services](https://policies.google.com/technologies/partner-sites) |
| **Retention** | Event data in Google Analytics is kept as we have set it, for at most 14 months, and then deleted automatically |
| **How to opt out** | Block or delete cookies in your browser, or install Google's [Google Analytics Opt-out Browser Add-on](https://tools.google.com/dlpage/gaoptout). The website still works if you do |

---

## 10B. Website Traffic Statistics (Cloudflare Web Analytics)

This section covers every page of the CycleUni website, cycleuni.com, and the `/about` pages, where this policy is. When you read the terms and this policy inside a sign-in or consent screen, what you see is also an `/about` page. This section also covers the pages of the account centre (`/account`), including sign-in, registration and account settings; the staff console (`/account/admin`) does not use Cloudflare Web Analytics.

We use **Cloudflare Web Analytics**, provided by Cloudflare, to count page views and measure how fast pages load, so that we know which pages are read and whether they open smoothly, and can improve the site.

| Item | Details |
| --- | --- |
| **What is collected** | The pages you view and when, the referring address, your country or region, your device type, browser and operating system, how fast the page loads and appears, your browser's memory use, and an ID generated each time a page loads. Cloudflare receives your IP address when this data is sent; according to Cloudflare, it discards the IP address at the nearest data centre and does not store it in its core databases or logs |
| **Page addresses** | Only the path of the address, without anything after `?` or `#`, so the codes in emailed links and the parameters of a sign-in are not sent; nor are the email address and password you type |
| **Cookies** | Cloudflare Web Analytics does not use cookies, does not store data in your browser and does not read data stored there |
| **Link to your account** | This data is not linked to your CycleUni account or to your data in UniBooks or UniCou |
| **Processor** | Cloudflare, Inc. processes this data for us, and it may be stored outside Taiwan. For how Cloudflare handles it, see the [Cloudflare Privacy Policy](https://www.cloudflare.com/privacypolicy/) and [Cloudflare's description of this measurement](https://developers.cloudflare.com/speed/observatory/rum-beacon/) |
| **Retention** | According to Cloudflare, full data is kept for 7 days and then reduced to a sample of about 10%; we can view data for the past 6 months |
| **How to opt out** | Block `static.cloudflareinsights.com` with a content blocker in your browser. The website still works if you do |

---

## 11. Google API Services User Data Policy

The CycleUni Account's use and transfer of information received from Google APIs follows the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.

---

## 12. Changes to This Policy

We may revise this policy for legal or service reasons. Significant changes are announced at sign-in or in the account center, and the new version is offered for your agreement. Continuing to use the Account after a revision means you accept it.
