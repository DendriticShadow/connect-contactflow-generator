# Connect Automation Frontend

React-based web application for automating Amazon Connect resource creation.

## Local Development

### Prerequisites
- Node.js 18+ and npm
- The backend infrastructure does NOT need to be deployed for local UI testing

### Getting Started

1. **Install dependencies** (if not already done):
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   - Copy `.env.example` to `.env.local` if needed
   - For local UI testing, the default `.env.local` values work fine
   - You'll update these with real values after deploying AWS infrastructure

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Access the application**:
   - Open your browser to: `http://localhost:5173`
   - Click "Login with AWS Cognito" (this is mocked for local testing)
   - Fill out the form to see the UI in action

### Features You Can Test Locally

- Login screen UI
- Instance selector dropdown (uses mock data)
- Hours of Operation form with visual time picker
- Queue configuration form
- Contact Flow configuration form
- Phone number claiming checkbox
- Form validation (submit button disabled until required fields are filled)
- Progress tracker sidebar
- Responsive layout

### What Won't Work Locally (Until Infrastructure is Deployed)

- Real Cognito authentication
- Actual API calls to AWS
- Real Connect instance data
- Actual resource creation
- Step Functions execution tracking

### Building for Production

```bash
npm run build
```

This creates a `dist/` folder with optimized static files ready for S3 deployment.

### Deploying to S3 + CloudFront

After infrastructure is deployed:

```bash
# Build the app
npm run build

# Sync to S3 bucket (replace with your bucket name)
aws s3 sync dist/ s3://connect-automation-frontend-{account-id}/ --delete

# Invalidate CloudFront cache (replace with your distribution ID)
aws cloudfront create-invalidation --distribution-id {distribution-id} --paths "/*"
```

### Project Structure

```
src/
├── components/           # React components
│   ├── InstanceSelector.jsx
│   ├── HoursOfOperationForm.jsx
│   ├── TimePicker.jsx
│   ├── QueueForm.jsx
│   ├── ContactFlowForm.jsx
│   └── ProgressTracker.jsx
├── services/            # API and auth services (future)
│   ├── api.js          # API Gateway calls
│   └── auth.js         # Cognito authentication
├── App.jsx             # Main application component
├── App.css             # Main styles
└── main.jsx            # Entry point
```

### Next Steps

1. Test the UI locally and verify all forms work
2. Deploy AWS infrastructure (Cognito, API Gateway, Step Functions, Lambda)
3. Update `.env.local` with real AWS resource IDs
4. Implement real Cognito authentication
5. Implement API Gateway integration
6. Test end-to-end workflow
7. Deploy to S3 + CloudFront

### Troubleshooting

**Issue:** `npm run dev` fails with module errors
- **Solution:** Delete `node_modules` and `package-lock.json`, then run `npm install` again

**Issue:** Browser shows blank page
- **Solution:** Check browser console for errors, ensure dev server is running on port 5173

**Issue:** Styles not loading
- **Solution:** Hard refresh the browser (Ctrl+Shift+R or Cmd+Shift+R)

### Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **CSS Modules** - Component-scoped styling
- **AWS Amplify** (future) - Cognito authentication
- **Axios** (future) - API calls
