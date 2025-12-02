# Backend and Frontend Template

Latest version: https://git.chalmers.se/courses/dit342/group-00-web

This template refers to itself as `group-00-web`. In your project, use your group number in place of `00`.

## Project Structure

| File        | Purpose           | What you do?  |
| ------------- | ------------- | ----- |
| `server/` | Backend server code | All your server code |
| [server/README.md](server/README.md) | Everything about the server | **READ ME** carefully! |
| `client/` | Frontend client code | All your client code |
| [client/README.md](client/README.md) | Everything about the client | **READ ME** carefully! |
| [docs/LOCAL_DEPLOYMENT.md](docs/LOCAL_DEPLOYMENT.md) | Local production deployment | Deploy your app local in production mode |

## Requirements

The version numbers in brackets indicate the tested versions but feel free to use more recent versions.
You can also use alternative tools if you know how to configure them (e.g., Firefox instead of Chrome).

* [Git](https://git-scm.com/) (v2) => [installation instructions](https://www.atlassian.com/git/tutorials/install-git)
  * [Add your Git username and set your email](https://docs.github.com/en/get-started/git-basics/setting-your-username-in-git)
    * `git config --global user.name "YOUR_USERNAME"` => check `git config --global user.name`
    * `git config --global user.email "email@example.com"` => check `git config --global user.email`
  * > **Windows users**: We recommend to use the [Git Bash](https://www.atlassian.com/git/tutorials/git-bash) shell from your Git installation or the Bash shell from the [Windows Subsystem for Linux](https://docs.microsoft.com/en-us/windows/wsl/install-win10) to run all shell commands for this project.
* [Chalmers GitLab](https://git.chalmers.se/) => Login with your **Chalmers CID** choosing "Sign in with" **Chalmers Login**. (contact [support@chalmers.se](mailto:support@chalmers.se) if you don't have one)
  * DIT342 course group: https://git.chalmers.se/courses/dit342
  * [Setup SSH key with Gitlab](https://docs.gitlab.com/user/ssh/#generate-an-ssh-key-pair)
    * Create an SSH key pair `ssh-keygen -t ed25519 -C "email@example.com"` (skip if you already have one)
    * Add your public SSH key to your Gitlab profile under https://git.chalmers.se/-/user_settings/ssh_keys
    * Make sure the email you use to commit is registered under https://git.chalmers.se/-/profile/emails
  * Checkout the [Backend-Frontend](https://git.chalmers.se/courses/dit342/group-00-web) template `git clone git@git.chalmers.se:courses/dit342/group-00-web.git`
* [Server Requirements](./server/README.md#Requirements)
* [Client Requirements](./client/README.md#Requirements)

## Getting started

```bash
# Clone repository
git clone git@git.chalmers.se:courses/dit342/group-00-web.git

# Change into the directory
cd group-00-web

# Setup backend
cd server && npm install
npm run dev

# Setup frontend
cd client && npm install
npm run serve
```

> Check out the detailed instructions for [backend](./server/README.md) and [frontend](./client/README.md).

## Visual Studio Code (VSCode)

Open the `server` and `client` in separate VSCode workspaces or open the combined [backend-frontend.code-workspace](./backend-frontend.code-workspace). Otherwise, workspace-specific settings don't work properly.

## System Definition (MS0)

### Purpose

Our system is a web-based platform for booking football pitches. Users can browse available pitches with details such as name, location, price, and availability, then easily book and pay online through an integrated payment system. Pitch owners can manage their listings, update availability, and track bookings. The platform aims to simplify and digitalize the process of finding and reserving football pitches for individuals and teams.

### Pages

* Authentication: allows users to create an account or log in, to access bookings, payments and profiles.  
* Home: in this page, users are able to see an overview of the system. This page shows the available pitches, current deals, booking and profile settings.  
* Find a Pitch: users can filter and search for football pitches based on several categories. For instance: location, price or date of availability. Each listing shows pitch details like name, address, availability and cost.
* Booking: the booking page is displayed after a user has chosen a specific pitch. Users can pick their preferred time slots and confirm their booking. On confirm, users will be redirected to the "Payment" page.
* My Bookings: users can see upcoming and past bookings with details (date, time, pitch, price, status). Additionally, they can take these actions: view, cancel, reschedule, download receipt.
* Payment: this page offers users the ability to securely complete their booking payments. It displays total cost to be paid, allows users to pick one of the accepted payment options and shows a confirmation once the payment has gone through successfully.
* Profile Settings: this page gives users the control over their account and booking history. Users can update their personal information, notifications settings, manage payment preferences and saved cards.

### Advanced feauture proposal:

Infinite Scrolling for field List

We want implementing infinite scrolling for the fields list in our booking system. Instead of requesting and displaying the full list of fields at once, the frontend will:
Initially load a small batch of reservations (e.g., the first 10).Detect when the user reaches the bottom of the list (using an IntersectionObserver).Automatically request the next batch from the backend via a paginated endpoint.Append the newly fetched entries to the existing list without reloading or navigating away from the page.
The backend will not return a huge list at once, instead it will support incremental fetching through pagination.

### Entity-Relationship (ER) Diagram

![ER Diagram](./images/ER_Diagram.png)

## Teaser (MS3)

![Teaser](./images/teaser.png)
