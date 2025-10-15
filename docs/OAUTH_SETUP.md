# OAuth Setup Guide

This guide explains how to configure GitHub and Google OAuth for Crafted authentication.

## 🔧 Appwrite OAuth Configuration

### 1. Access OAuth Settings
1. Go to your Appwrite Console
2. Navigate to **Auth** → **Settings**
3. Scroll down to **OAuth2 Providers**

### 2. GitHub OAuth Setup

#### Create GitHub OAuth App
1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click **New OAuth App**
3. Fill in the details:
   - **Application name**: `Crafted - Portfolio Builder`
   - **Homepage URL**: `https://yourdomain.com` (or `http://localhost:3000` for development)
   - **Authorization callback URL**: `https://cloud.appwrite.io/v1/account/sessions/oauth2/callback/github/{PROJECT_ID}`
     - Replace `{PROJECT_ID}` with your actual Appwrite project ID
     - For self-hosted: Replace `cloud.appwrite.io` with your Appwrite endpoint
4. Click **Register application**
5. Copy the **Client ID** and **Client Secret**

#### Configure in Appwrite
1. In Appwrite Console, find **GitHub** in OAuth2 Providers
2. Click **Enable**
3. Enter your **App ID** (Client ID) and **App Secret** (Client Secret)
4. Click **Update**

### 3. Google OAuth Setup

#### Create Google OAuth App
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Navigate to **APIs & Services** → **Credentials**
4. Click **Create Credentials** → **OAuth client ID**
5. Choose **Web application**
6. Configure:
   - **Name**: `Crafted Portfolio Builder`
   - **Authorized JavaScript origins**: 
     - `http://localhost:3000` (development)
     - `https://yourdomain.com` (production)
   - **Authorized redirect URIs**:
     - `https://cloud.appwrite.io/v1/account/sessions/oauth2/callback/google/{PROJECT_ID}`
     - Replace `{PROJECT_ID}` with your Appwrite project ID
7. Click **Create**
8. Copy the **Client ID** and **Client Secret**

#### Configure in Appwrite
1. In Appwrite Console, find **Google** in OAuth2 Providers
2. Click **Enable**
3. Enter your **App ID** (Client ID) and **App Secret** (Client Secret)
4. Click **Update**

## 🔄 OAuth Flow in Crafted

### Authentication Flow
1. User clicks "Sign in with GitHub/Google" button
2. User is redirected to provider's OAuth page
3. User authorizes the application
4. Provider redirects to Appwrite OAuth callback
5. Appwrite redirects to `/auth/oauth-callback` with session tokens
6. Crafted processes the callback and creates/updates user profile
7. User is redirected to dashboard

### Success/Failure Handling
- **Success**: User redirected to `/auth/oauth-callback`
- **Failure**: User redirected to `/auth?error=oauth_failed`
- **Error Handling**: Toast notifications show success/error messages

## 🌐 Environment Configuration

### Development URLs
```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Production URLs
```env
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

### OAuth Callback URLs
- **Success**: `{NEXT_PUBLIC_APP_URL}/auth/oauth-callback`
- **Failure**: `{NEXT_PUBLIC_APP_URL}/auth?error=oauth_failed`

## 🔐 Security Best Practices

### OAuth App Security
1. **Restrict Origins**: Only add necessary domains to authorized origins
2. **HTTPS Only**: Use HTTPS for all production URLs
3. **Rotate Secrets**: Regularly rotate OAuth client secrets
4. **Monitor Usage**: Watch for unusual OAuth activity

### Appwrite Security
1. **Domain Validation**: Configure allowed domains in Appwrite
2. **Session Security**: Set appropriate session timeouts
3. **Rate Limiting**: Enable rate limiting for auth endpoints

## 🧪 Testing OAuth

### Development Testing
1. Start your development server: `npm run dev`
2. Go to `http://localhost:3000/auth`
3. Click "Sign in with GitHub" or "Sign in with Google"
4. Complete OAuth flow
5. Verify redirect to dashboard

### Debugging OAuth Issues

#### Common Issues
1. **Invalid Redirect URI**
   - Check callback URLs match exactly
   - Ensure PROJECT_ID is correct
   - Verify protocol (http vs https)

2. **OAuth App Not Found**
   - Verify Client ID/Secret are correct
   - Check OAuth app is enabled in provider

3. **Permission Denied**
   - Ensure OAuth scopes are configured
   - Check user has access to OAuth app

#### Debug Steps
1. Check browser network tab for failed requests
2. Verify Appwrite Console logs
3. Test OAuth URLs manually
4. Ensure environment variables are set correctly

## 📱 Mobile OAuth (Future)

For mobile apps, additional configuration is needed:
- **iOS**: Configure URL schemes and Universal Links
- **Android**: Configure intent filters and App Links
- **React Native**: Use linking libraries for deep linking

## 🆘 Troubleshooting

### OAuth Not Working?
1. **Check Appwrite Console**:
   - Verify OAuth providers are enabled
   - Check client credentials are correct
   - Review auth logs for errors

2. **Verify URLs**:
   - Callback URLs match exactly
   - No trailing slashes or extra parameters
   - Correct protocol (http/https)

3. **Environment Variables**:
   - `NEXT_PUBLIC_APP_URL` is correctly set
   - No typos in OAuth credentials

4. **Network Issues**:
   - Check firewall/proxy settings
   - Verify DNS resolution
   - Test from different network

### Getting Help
- **Appwrite Docs**: [OAuth Documentation](https://appwrite.io/docs/client/account#accountCreateOAuth2Session)
- **GitHub OAuth**: [GitHub OAuth Docs](https://docs.github.com/en/developers/apps/building-oauth-apps)
- **Google OAuth**: [Google OAuth Docs](https://developers.google.com/identity/protocols/oauth2)

---

**✅ Once configured, your users can seamlessly sign in with their GitHub or Google accounts!**