# 🎨 Sales Automation Platform - Visual Guide

## 🌐 Access Your Platform

### Frontend (Main Application)
**URL**: http://localhost:5173

This is your main interface - open this in your browser!

### Backend API
**URL**: http://localhost:8000
**Interactive Docs**: http://localhost:8000/docs

## 🎯 User Interface Overview

### 1. Login Page
- Beautiful gradient background (blue to cyan)
- Clean white login card
- Email and password fields
- Demo credentials shown at bottom

### 2. Dashboard (Home)
After login, you'll see:
- **4 Stat Cards** at the top:
  - Total Leads (blue icon)
  - Campaigns (green icon)
  - Emails Sent (purple icon)
  - Open Rate (orange icon)
- **Leads by Status** breakdown below
- Modern card design with shadows

### 3. Leads Page
- **Add Lead** button (top right, blue)
- **Table view** with columns:
  - Name
  - Email
  - Company
  - Status (colored badge)
  - Actions (Edit/Delete icons)
- **Modal popup** for adding/editing leads

### 4. Campaigns Page
- **Create Campaign** button (top right, blue)
- **Card grid layout** showing:
  - Campaign name
  - Status badge (active/draft/completed)
  - Subject line
  - Sent/Opened counts
  - Edit/Delete buttons
- **AI Generate** button in campaign editor

## 🎨 Design Features

### Color Scheme
- **Primary**: Blue (#0284c7)
- **Sidebar**: Gradient blue
- **Success**: Green
- **Warning**: Orange
- **Danger**: Red
- **Background**: Light gray (#f9fafb)

### UI Elements
- Rounded corners (rounded-lg, rounded-xl)
- Soft shadows
- Hover effects
- Smooth transitions
- Icon-based navigation
- Status badges with colors

### Typography
- Clean sans-serif font
- Bold headings
- Clear hierarchy
- Readable sizes

## 🔐 Getting Started

### Step 1: Create Your Account
1. Open http://localhost:5173
2. You'll see the login page
3. For now, use the API to create a user:
   - Go to http://localhost:8000/docs
   - Find POST /api/auth/register
   - Click "Try it out"
   - Enter:
     ```json
     {
       "email": "admin@example.com",
       "password": "password123",
       "full_name": "Admin User"
     }
     ```
   - Click "Execute"

### Step 2: Login
1. Go back to http://localhost:5173
2. Enter your credentials
3. Click "Sign In"

### Step 3: Add Your First Lead
1. Click "Leads" in the sidebar
2. Click "Add Lead" button
3. Fill in the form:
   - First Name
   - Last Name
   - Email
   - Company (optional)
   - Phone (optional)
   - Source (optional)
   - Notes (optional)
4. Click "Create Lead"

### Step 4: Create a Campaign
1. Click "Campaigns" in the sidebar
2. Click "Create Campaign"
3. Fill in:
   - Campaign Name
   - Email Subject
   - Email Content (or click "AI Generate")
4. Click "Create Campaign"

## 🤖 AI Features

### Email Generation
1. In campaign editor, click "AI Generate"
2. AI will create professional email content
3. Edit as needed
4. Save campaign

**Note**: Add your OpenAI API key in `backend/.env` for this to work:
```
OPENAI_API_KEY=sk-your-key-here
```

## 📊 Analytics

The dashboard shows:
- **Total Leads**: Count of all leads
- **Total Campaigns**: Number of campaigns created
- **Emails Sent**: Total emails sent
- **Open Rate**: Percentage of opened emails
- **Leads by Status**: Breakdown by status

## 🎯 Lead Statuses

- **New**: Just added
- **Contacted**: Reached out
- **Qualified**: Potential customer
- **Converted**: Became customer
- **Lost**: Not interested

## 📧 Email Features

### Campaign Management
- Create unlimited campaigns
- Draft/Active/Paused/Completed states
- Track performance metrics
- Schedule campaigns (future feature)

### Email Tracking
- Sent count
- Opened count
- Clicked count
- Individual email logs

## 🛠️ Tips & Tricks

1. **Quick Navigation**: Use sidebar for instant page switching
2. **Keyboard Friendly**: Tab through forms easily
3. **Responsive**: Works on desktop, tablet, mobile
4. **Real-time**: Data updates automatically
5. **Error Handling**: Clear error messages

## 🎨 Customization

Want to change colors? Edit:
- `frontend/tailwind.config.js` - Color scheme
- `frontend/src/index.css` - Global styles
- Component files - Individual styling

## 📱 Mobile Responsive

The platform adapts to:
- Desktop (1920px+)
- Laptop (1280px)
- Tablet (768px)
- Mobile (375px)

## 🚀 Performance

- Fast page loads
- Instant navigation
- Optimized images
- Lazy loading
- Efficient API calls

Enjoy your beautiful sales automation platform! 🎊
