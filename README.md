# ParamsPage

Turn URL parameters into a beautiful confirmation page. No backend needed.

## What is this?

ParamsPage is a minimal developer utility that converts URL query parameters into a clean, human-readable confirmation page.

**Use case:** Your form builder or automation tool redirects to a URL — ParamsPage renders that URL into a polished confirmation page instantly.

## Usage

Redirect users to:

```
https://params.page/?h=Order%20Created&icon=✅&order_id=8293&customer=John
```

They'll see:

```
✅ Order Created

Order ID      8293
Customer      John
```

## URL Parameter Spec

### Reserved Parameters

| Key    | Description                          | Example                              |
|--------|--------------------------------------|--------------------------------------|
| `h`    | Heading text                         | `?h=Payment%20Success`               |
| `s`    | Subheading / description             | `?s=Your%20order%20was%20placed`      |
| `icon` | Emoji or symbol before the heading   | `?icon=💳`                           |

### Data Parameters

All other parameters are rendered as key-value fields:

```
?order_id=8293&customer=John&status=confirmed
```

Keys are auto-formatted: `order_id` → **Order ID**, `customer_name` → **Customer Name**

## Interactive Builder

Visit [params.page](https://params.page) with no parameters to use the interactive URL builder with live preview.

## Local Development

```bash
# Clone the repo
git clone https://github.com/your-username/params.page.git
cd params.page

# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Tech Stack

- **Vite** — fast builds
- **React** — UI composition
- **TypeScript** — type safety
- **TailwindCSS** — utility-first styling

## Deployment

Build output is fully static. Deploy anywhere:

```bash
npm run build
# Output in dist/
```

Works on GitHub Pages, Cloudflare Pages, Netlify, Vercel, or any static host.

## License

MIT — see [LICENSE](./LICENSE)
