# Authentication System

Crafted uses a comprehensive authentication system built on top of Appwrite with support for email/password and OAuth social login.

## 🚀 Features

- ✅ **Email/Password Authentication** - Traditional login with strong password requirements
- ✅ **Social Login** - GitHub and Google OAuth integration
- ✅ **Secure Registration** - Password strength validation and confirmation
- ✅ **Session Management** - Persistent login sessions with automatic refresh
- ✅ **Profile Creation** - Automatic user profile generation with unique handles
- ✅ **Error Handling** - Comprehensive error messages and validation
- ✅ **Mobile Responsive** - Works seamlessly on all devices
- ✅ **Server Actions** - Modern Next.js 15 server-side authentication

## 🎯 User Flow

### Registration
1. User visits `/auth` and switches to "Sign Up" tab
2. Fills in name, email, and password with real-time validation
3. Password strength indicator shows requirements
4. Server action validates and creates account
5. Automatic login and redirect to dashboard
6. User profile created with unique handle

### Login
1. User visits `/auth` (default "Sign In" tab)
2. Enters email and password
3. Optional "Remember me" functionality
4. Server action validates credentials
5. Successful login redirects to dashboard

### Social Login
1. User clicks "Sign in with GitHub/Google"
2. Redirected to OAuth provider
3. User authorizes application
4. Callback processed at `/auth/oauth-callback`
5. User profile created/updated automatically
6. Redirect to dashboard with success message

## 🔧 Technical Implementation

### Server Actions
Located in `src/lib/auth-actions.ts`:
- `loginAction` - Email/password login
- `registerAction` - New user registration
- `logoutAction` - User logout
- `githubLoginAction` - GitHub OAuth initiation
- `googleLoginAction` - Google OAuth initiation
- `handleOAuthCallback` - Process OAuth callbacks

### Form Validation
Using Zod schemas in `src/lib/validations/auth.ts`:
- Email format validation
- Password strength requirements
- Confirmation password matching
- Real-time error display

### Authentication Provider
Context provider in `src/components/providers/auth-provider.tsx`:
- Global auth state management
- Session persistence
- Automatic profile creation for OAuth users
- Loading states and error handling

### Form Components
- `LoginForm` - Email/password login with show/hide password
- `RegisterForm` - Registration with password strength indicator
- `SocialLogin` - GitHub and Google OAuth buttons

## 🛡️ Security Features

### Password Requirements
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- Visual strength indicator during registration

### Session Security
- Secure HTTP-only cookies via Appwrite
- Automatic session refresh
- Proper logout with session cleanup
- CSRF protection via server actions

### OAuth Security
- State parameter validation
- Secure callback handling
- Automatic profile linking
- Provider-specific error handling

## 🎨 UI/UX Features

### Form Design
- Clean, modern interface with Shadcn UI
- Tab-based login/register switching
- Loading states with spinners
- Error states with field-specific messaging
- Success feedback with toast notifications

### Responsive Design
- Mobile-first responsive layout
- Touch-friendly OAuth buttons
- Accessible form controls
- Keyboard navigation support

### Visual Feedback
- Real-time password strength indicator
- Form validation with error highlighting
- Loading spinners during authentication
- Success/error toast notifications
- Smooth transitions and animations

## 📱 OAuth Configuration

### GitHub Setup
1. Create OAuth App in GitHub Developer Settings
2. Set callback URL: `{APPWRITE_ENDPOINT}/v1/account/sessions/oauth2/callback/github/{PROJECT_ID}`
3. Configure in Appwrite Console with Client ID/Secret

### Google Setup  
1. Create OAuth Client in Google Cloud Console
2. Set callback URL: `{APPWRITE_ENDPOINT}/v1/account/sessions/oauth2/callback/google/{PROJECT_ID}`
3. Configure in Appwrite Console with Client ID/Secret

See [OAuth Setup Guide](./OAUTH_SETUP.md) for detailed instructions.

## 🔄 Error Handling

### Client-Side Errors
- Form validation errors with field highlighting
- Network error handling with retry options
- OAuth failure redirects with error messages
- User-friendly error messages

### Server-Side Errors
- Comprehensive error catching in server actions
- Specific error messages for different failure types
- Proper HTTP status code handling
- Logging for debugging

### OAuth Errors
- Invalid callback parameter handling
- Provider-specific error messages
- Graceful fallback to manual login
- Clear user guidance for resolution

## 🧪 Testing Authentication

### Manual Testing
1. **Email Registration**: Test with valid/invalid emails and passwords
2. **Login Flow**: Test correct/incorrect credentials
3. **OAuth Flow**: Test GitHub and Google login
4. **Error States**: Test various error conditions
5. **Mobile Testing**: Test on different screen sizes

### Test Accounts
For development testing:
- Create test accounts with various email providers
- Test OAuth with personal GitHub/Google accounts
- Verify profile creation and handle generation

## 📊 Authentication Analytics

### Metrics to Track
- Registration conversion rates
- Login success/failure rates  
- OAuth provider preferences
- Session duration and engagement
- Error frequency and types

### Implementation
- Use Appwrite's built-in analytics
- Custom event tracking for user flows
- Error monitoring and alerting
- Performance metrics for auth flows

## 🚀 Future Enhancements

### Planned Features
- **Password Reset** - Forgot password functionality
- **Email Verification** - Verify email addresses on registration
- **Two-Factor Authentication** - SMS/TOTP 2FA support
- **Magic Links** - Passwordless authentication
- **Social Providers** - Discord, Twitter, LinkedIn OAuth
- **Enterprise SSO** - SAML/OIDC for organizations

### Security Improvements
- Rate limiting on auth endpoints
- Account lockout after failed attempts
- Suspicious activity detection
- Session monitoring and alerts

## 🛠️ Development Guide

### Adding New OAuth Providers
1. Configure provider in Appwrite Console
2. Add provider constant to auth actions
3. Create provider-specific action function
4. Add UI button to SocialLogin component
5. Test OAuth flow thoroughly

### Customizing Forms
1. Update validation schemas in `validations/auth.ts`
2. Modify form components for new fields
3. Update server actions to handle new data
4. Test validation and error handling

### Styling Changes
1. Forms use Tailwind CSS classes
2. UI components follow Shadcn design system
3. Responsive breakpoints defined in Tailwind config
4. Color scheme supports dark/light themes

---

**🔐 Your authentication system is secure, user-friendly, and ready for production!**