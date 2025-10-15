# Crafted Setup Scripts

This directory contains automated scripts for setting up and managing your Appwrite backend.

## 📁 Scripts Overview

### `setup-appwrite.js`
**Purpose**: Complete Appwrite backend setup for Crafted

**What it does**:
- Creates database and collections
- Sets up proper schemas and indexes
- Configures storage bucket
- Sets security permissions

**Usage**:
```bash
npm run setup:appwrite
```

### `verify-setup.js`
**Purpose**: Verify that your Appwrite setup is working correctly

**What it does**:
- Checks database connectivity
- Verifies all collections exist
- Tests basic operations
- Validates storage configuration

**Usage**:
```bash
npm run verify:appwrite
```

### Combined Setup
**Purpose**: Run both setup and verification in sequence

**Usage**:
```bash
npm run appwrite:full-setup
```

## 🔧 Requirements

### Environment Variables
Ensure these are set in your `.env.local`:

```env
# Required
NEXT_PUBLIC_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
NEXT_PUBLIC_APPWRITE_PROJECT_ID=your_project_id
APPWRITE_API_KEY=your_server_api_key

# Optional (will use defaults)
NEXT_PUBLIC_APPWRITE_DATABASE_ID=crafted-db
NEXT_PUBLIC_APPWRITE_STORAGE_BUCKET_ID=crafted-storage
```

### API Key Permissions
Your `APPWRITE_API_KEY` must have these scopes:
- `databases.read`
- `databases.write`
- `collections.read`
- `collections.write`
- `attributes.read`
- `attributes.write`
- `indexes.read`
- `indexes.write`
- `buckets.read`
- `buckets.write`

## 🚀 Quick Start

1. **Set up environment**:
   ```bash
   cp .env.example .env
   # Edit .env with your credentials
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run setup**:
   ```bash
   npm run appwrite:full-setup
   ```

## 📊 Output Examples

### Successful Setup
```
🚀 Starting Appwrite setup for Crafted...

[1/6] Creating database...
✅ Database created: Crafted Database

[2/6] Creating storage bucket...
✅ Storage bucket created: Crafted Storage

[3/6] Creating Users collection...
  ✓ Created attribute: userId
  ✓ Created attribute: email
  ...
✅ Users collection created with attributes and indexes

🎉 Appwrite setup completed successfully!
```

### Verification Results
```
🔍 Verifying Appwrite setup for Crafted...

✅ Database found: Crafted Database
✅ Storage bucket found: Crafted Storage
✅ Collection found: Users
ℹ️  Found 14 attributes: userId, email, name, handle...

📋 Setup Verification Summary:
──────────────────────────────────────────────────
✅ PASS Database Connection
✅ PASS Storage Bucket
✅ PASS Users Collection
✅ PASS Projects Collection
✅ PASS Likes Collection
✅ PASS Bookmarks Collection
✅ PASS Database Operations
✅ PASS Storage Operations
──────────────────────────────────────────────────
Total: 8 | Passed: 8 | Failed: 0

🎉 All checks passed! Your Crafted backend is ready.
```

## 🛠 Troubleshooting

### Common Issues

1. **Permission Denied**
   ```
   ❌ Permission denied for this operation
   ```
   **Solution**: Check your API key has all required scopes

2. **Project Not Found**
   ```
   ❌ Project with ID 'xxx' not found
   ```
   **Solution**: Verify `NEXT_PUBLIC_APPWRITE_PROJECT_ID` is correct

3. **Network Error**
   ```
   ❌ fetch failed
   ```
   **Solution**: Check internet connection and endpoint URL

4. **Resource Already Exists**
   ```
   ⚠️ Database already exists, skipping...
   ```
   **Note**: This is normal - scripts handle existing resources gracefully

### Manual Verification

If scripts fail, check manually in Appwrite Console:
1. Database section → Should see `crafted-db`
2. Collections → Should see 4 collections
3. Storage → Should see `crafted-storage` bucket

## 🔄 Re-running Scripts

Both scripts are **idempotent** - safe to run multiple times:
- Existing resources are detected and skipped
- Only missing resources are created
- No data is lost or duplicated

## 📞 Support

If you encounter issues:
1. Check the detailed error messages in console output
2. Verify all environment variables are set correctly
3. Ensure API key has proper permissions
4. Review the [Appwrite Setup Guide](../docs/APPWRITE_SETUP.md)

## 🔐 Security Notes

- **Never commit** `.env.local` to version control
- **Rotate API keys** after initial setup
- **Use minimal scopes** for production keys
- **Store production keys** securely (Vercel secrets, etc.)