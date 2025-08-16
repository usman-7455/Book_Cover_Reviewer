# API Setup Guide

## Getting Your Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key

## Setting Up Environment Variable

Create a `.env` file in your project root directory and add:

```
VITE_GEMINI_API_KEY=your_actual_api_key_here
```

Replace `your_actual_api_key_here` with the API key you copied.

## Important Notes

- The `.env` file should be in the root directory (same level as package.json)
- Never commit your `.env` file to version control
- Restart your development server after creating the `.env` file
- The API key should start with "AI" followed by a long string

## Troubleshooting

If you're still seeing the loading spinner:
1. Check that your `.env` file is in the correct location
2. Verify your API key is correct
3. Restart your development server
4. Check the browser console for error messages 