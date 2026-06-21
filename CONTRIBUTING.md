# Contributing to Trading Command Center

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and constructive
- Help others learn and grow
- Give credit where due
- Focus on the problem, not the person

## How to Contribute

### Reporting Bugs

Before submitting a bug report:
1. Check if the issue already exists
2. Gather information (browser, OS, steps to reproduce)
3. Try to reproduce on a clean `.env.local`

**Create a bug report with:**
- Clear, descriptive title
- Exact reproduction steps
- Expected vs. actual behavior
- Screenshots (if applicable)
- Environment (OS, Node version, browser)

### Suggesting Enhancements

**Create an enhancement issue with:**
- Clear, descriptive title
- Detailed description of the feature
- Why this would be useful
- Possible implementation approach (optional)

### Pull Requests

1. **Fork** the repository
2. **Create a branch** for your feature: `git checkout -b feature/amazing-feature`
3. **Make your changes** (see Code Guidelines below)
4. **Test locally:** `npm run dev`
5. **Commit** with clear messages: `git commit -m "Add amazing feature"`
6. **Push** to your fork: `git push origin feature/amazing-feature`
7. **Create a Pull Request** with:
   - Clear description of changes
   - Link to related issues
   - Screenshots for UI changes

## Code Guidelines

### JavaScript/React

```javascript
// ✅ Good: Clear naming, simple logic
const getStockPrice = async (symbol) => {
  const response = await fetch(`/api/price?symbol=${symbol}`);
  return response.json();
};

// ❌ Avoid: Unclear naming, complex nesting
const gsp = async (s) => {
  return (await fetch(`/api/price?symbol=${s}`)).json();
};
```

### Component Structure

```javascript
// Place imports at top
import { useState } from 'react';

// Component name matches filename
export default function Dashboard() {
  const [data, setData] = useState(null);

  // Logic before JSX
  const handleRefresh = () => {
    // Handle refresh
  };

  // JSX last
  return (
    <div className="dashboard">
      {/* JSX */}
    </div>
  );
}
```

### Styling

- Use Tailwind CSS classes (not inline styles)
- Keep Tailwind config in `tailwind.config.js`
- Use semantic color names
- Mobile-first responsive design

```javascript
// ✅ Good
<button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
  Click me
</button>

// ❌ Avoid
<button style={{ padding: '8px 16px', backgroundColor: '#2563eb' }}>
  Click me
</button>
```

### Environment Variables

- Define in `.env.example`
- Document in README
- Never commit `.env.local`
- Use descriptive names: `GEMINI_API_KEY` not `KEY`

### Error Handling

```javascript
// ✅ Good: Handle errors gracefully
try {
  const data = await fetch('/api/data');
  if (!data.ok) throw new Error(`API error: ${data.status}`);
  return data.json();
} catch (error) {
  console.error('Failed to fetch data:', error);
  return null;
}

// ❌ Avoid: Silent failures
const data = await fetch('/api/data').then(r => r.json());
```

## Testing

Before submitting:
1. **Local test:** `npm run dev` then open http://localhost:3000
2. **Test login:** Password works correctly
3. **Test APIs:** Stock prices, SEC filings load
4. **Test AI:** Ask AI analyst a question
5. **Check browser console:** No errors or warnings
6. **Test on different browsers** if possible

## Commit Messages

```
[Feature/Fix/Docs] Brief description (50 chars max)

Optional: Longer explanation of why and what changed.
Keep it clear and specific.

Fixes #123
```

Examples:
- `[Feature] Add portfolio tracking to dashboard`
- `[Fix] Prevent API rate-limit errors on refresh`
- `[Docs] Update deployment guide for Azure`

## Release Process

1. Update version in `package.json`
2. Update `CHANGELOG.md` with changes
3. Create a Git tag: `git tag v1.0.0`
4. Push tag: `git push origin v1.0.0`
5. GitHub Actions will create a release

## Project Structure Guidelines

```
trading-system/
├── src/
│   ├── app/
│   │   ├── api/          ← API routes (one file = one endpoint)
│   │   ├── page.js       ← Keep main dashboard here
│   │   └── layout.js     ← Keep root layout here
│   └── lib/
│       └── data.js       ← Constants, configs, utility functions
├── public/              ← Static assets (favicon, images)
└── styles/             ← CSS (keep minimal, use Tailwind)
```

**Keep it organized:**
- One component per file
- Place related logic together
- Use descriptive filenames

## Performance Tips

- Use `next/Image` for images (automatic optimization)
- Lazy load heavy components
- Minimize API calls in render
- Cache API responses appropriately
- Check performance in DevTools

## Security Checklist

Before submitting:
- [ ] No hardcoded secrets or API keys
- [ ] No logging sensitive data
- [ ] Input validation on user data
- [ ] Proper error messages (don't leak system info)
- [ ] Environment variables for sensitive values
- [ ] No `.env` files committed

## Questions?

- 📖 Check the [README](README.md)
- 💬 Open a [Discussion](https://github.com/Amandeep-maan/trading-command-center/discussions)
- 🐛 File an [Issue](https://github.com/Amandeep-maan/trading-command-center/issues)

## Recognition

Contributors will be:
- Listed in the README
- Thanked in release notes
- Added to the CONTRIBUTORS file

Thank you for making this project better! 🎉
