# MSAL Angular Demo

This is an Angular application that uses MSAL (Microsoft Authentication Library) to connect to an Entra ID (Azure AD) registered application as a Single Page Application (SPA).

## Prerequisites

- Node.js
- NPM

## Setup Entra ID Application

1.  Navigate to the [Microsoft Entra Admin Center](https://entra.microsoft.com/).
2.  Go to **Applications** > **App registrations**.
3.  Click **New registration**.
4.  Enter a name for your application (e.g., `AngularSPA`).
5.  For **Supported account types**, select **Accounts in this organizational directory only** (or whichever applies to your scenario).
6.  Under **Redirect URI**, select **Single-page application (SPA)** and enter `http://localhost:4200`.
7.  Click **Register**.
8.  Copy the **Application (client) ID** and **Directory (tenant) ID** from the Overview page.

## Configuration

1.  Open `src/environments/environment.ts`.
2.  Replace `Enter_the_Application_Id_Here` with your **Application (client) ID**.
3.  Replace `Enter_the_Tenant_Info_Here` with your **Directory (tenant) ID** (or `common`, `organizations`, `consumers` if applicable).
    - Example: `authority: 'https://login.microsoftonline.com/your-tenant-id-guid'`

## Installation

Run `npm install` to install the dependencies.

## Running the Application

Run `npm start` (or `ng serve`) to start the development server.
Navigate to `http://localhost:4200/`.

## Usage

1.  Click the **Login** button.
2.  Sign in with your Microsoft account.
3.  Once logged in, you will see a **Logout** button and a **Profile** link.
4.  Click **Profile** to view the protected route (currently just a placeholder).
5.  Click **Logout** to sign out.
