import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import {
  INITIAL_PRODUCTS,
  INITIAL_CATEGORIES,
  INITIAL_COUPONS,
  INITIAL_REVIEWS,
  INITIAL_ORDERS,
  DEMO_USERS,
} from './src/data/mockData.js';
import { Product, Order, Coupon, Review, User, AiBaristaRecommendation } from './src/types/index.js';

const app = express();
const PORT = 3000;

app.use(express.json());

// In-Memory Database State
let products: Product[] = [...INITIAL_PRODUCTS];
let categories = [...INITIAL_CATEGORIES];
let coupons: Coupon[] = [...INITIAL_COUPONS];
let reviews: Review[] = [...INITIAL_REVIEWS];
let orders: Order[] = [...INITIAL_ORDERS];
let users: User[] = [...DEMO_USERS];

// API ROUTES

// Health Check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Products API
app.get('/api/products', (req: Request, res: Response) => {
  const { category, search, diet } = req.query;
  let filtered = [...products];

  if (category && category !== 'all') {
    filtered = filtered.filter((p) => p.categoryId === category);
  }

  if (search) {
    const query = (search as string).toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.categoryName.toLowerCase().includes(query)
    );
  }

  if (diet === 'vegetarian') {
    filtered = filtered.filter((p) => p.isVegetarian);
  } else if (diet === 'vegan') {
    filtered = filtered.filter((p) => p.isVegan);
  }

  res.json(filtered);
});

app.post('/api/products', (req: Request, res: Response) => {
  const newProduct: Product = {
    ...req.body,
    id: `prod-${Date.now()}`,
    rating: 5.0,
    reviewCount: 0,
    isAvailable: true,
  };
  products.unshift(newProduct);
  res.status(201).json(newProduct);
});

app.put('/api/products/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }
  products[index] = { ...products[index], ...req.body };
  res.json(products[index]);
});

app.delete('/api/products/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  products = products.filter((p) => p.id !== id);
  res.json({ success: true, id });
});

// Categories API
app.get('/api/categories', (req: Request, res: Response) => {
  res.json(categories);
});

// Orders API
app.get('/api/orders', (req: Request, res: Response) => {
  const { customerId } = req.query;
  if (customerId) {
    return res.json(orders.filter((o) => o.customerId === customerId));
  }
  res.json(orders);
});

app.get('/api/orders/:id', (req: Request, res: Response) => {
  const order = orders.find((o) => o.id === req.params.id || o.orderNumber === req.params.id);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  res.json(order);
});

app.post('/api/orders', (req: Request, res: Response) => {
  const newOrder: Order = {
    ...req.body,
    id: `ord-${Date.now()}`,
    orderNumber: `ARC-${Math.floor(10000 + Math.random() * 90000)}`,
    orderStatus: 'received',
    paymentStatus: req.body.paymentMethod === 'cash_on_delivery' ? 'pending' : 'completed',
    createdAt: new Date().toISOString(),
    estimatedDeliveryTime: new Date(Date.now() + 25 * 60 * 1000).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    }),
    driverName: 'Liam O\'Connor',
    driverPhone: '+1 (555) 321-7788',
  };
  orders.unshift(newOrder);
  res.status(201).json(newOrder);
});

app.put('/api/orders/:id/status', (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;
  const orderIndex = orders.findIndex((o) => o.id === id || o.orderNumber === id);
  if (orderIndex === -1) {
    return res.status(404).json({ error: 'Order not found' });
  }
  orders[orderIndex].orderStatus = status;
  res.json(orders[orderIndex]);
});

// Coupons API
app.get('/api/coupons', (req: Request, res: Response) => {
  res.json(coupons);
});

app.post('/api/coupons/verify', (req: Request, res: Response) => {
  const { code, subtotal } = req.body;
  const coupon = coupons.find((c) => c.code.toUpperCase() === (code || '').trim().toUpperCase() && c.isActive);
  if (!coupon) {
    return res.status(404).json({ error: 'Invalid or expired coupon code' });
  }
  if (subtotal && subtotal < coupon.minPurchase) {
    return res
      .status(400)
      .json({ error: `Minimum order amount of $${coupon.minPurchase.toFixed(2)} required for coupon ${coupon.code}` });
  }
  res.json(coupon);
});

app.post('/api/coupons', (req: Request, res: Response) => {
  const newCoupon: Coupon = {
    ...req.body,
    code: req.body.code.toUpperCase().trim(),
    isActive: true,
  };
  coupons.push(newCoupon);
  res.status(201).json(newCoupon);
});

// Reviews API
app.get('/api/reviews', (req: Request, res: Response) => {
  const { productId } = req.query;
  if (productId) {
    return res.json(reviews.filter((r) => r.productId === productId));
  }
  res.json(reviews);
});

app.post('/api/reviews', (req: Request, res: Response) => {
  const newReview: Review = {
    ...req.body,
    id: `rev-${Date.now()}`,
    createdAt: new Date().toISOString().split('T')[0],
    verifiedPurchase: true,
  };
  reviews.unshift(newReview);
  res.status(201).json(newReview);
});

// Users API
app.get('/api/users', (req: Request, res: Response) => {
  res.json(users);
});

// AI BARISTA RECOMMENDATION ENDPOINT
app.post('/api/ai-barista', async (req: Request, res: Response) => {
  const { userPrompt, preference, timeOfDay, mood } = req.body;

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    // Fallback recommendation when API key is missing
    const recommended = products.filter((p) => p.isBestSeller).slice(0, 2);
    return res.json({
      recommendedProductIds: recommended.map((p) => p.id),
      headline: 'Barista Special Recommendation',
      reasoning: `Based on your request "${userPrompt || 'popular flavors'}", we selected our top customer favorites!`,
      pairingSuggestion: 'Pair your beverage with a freshly baked French croissant or pistachio tart.',
      customizationAdvice: 'Try oat milk and 50% sweetness for a smooth, creamy balance.',
    } as AiBaristaRecommendation);
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    const menuCatalog = products.map((p) => ({
      id: p.id,
      name: p.name,
      category: p.categoryName,
      price: p.price,
      description: p.description,
      dietary: { vegetarian: p.isVegetarian, vegan: p.isVegan },
    }));

    const systemPrompt = `You are an expert master barista at "Artisan Roast Café".
Your goal is to recommend the ideal coffee/drink and food pairing based on the user's prompt.

Here is our live menu catalog:
${JSON.stringify(menuCatalog, null, 2)}

Respond with strict JSON ONLY in the following format:
{
  "recommendedProductIds": ["prod-id1", "prod-id2"],
  "headline": "Short snappy recommendation title",
  "reasoning": "A warm, engaging 2-sentence explanation of why these items match their craving/mood",
  "pairingSuggestion": "Short tip on why the food and beverage taste great together",
  "customizationAdvice": "Specific milk/sugar/topping tip for best flavor"
}`;

    const userContext = `User prompt: "${userPrompt || 'Recommend a tasty drink and snack'}". Context: Mood=${mood || 'relaxed'}, Time=${timeOfDay || 'afternoon'}, Preference=${preference || 'balanced'}.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        { role: 'user', parts: [{ text: `${systemPrompt}\n\n${userContext}` }] },
      ],
      config: {
        responseMimeType: 'application/json',
      },
    });

    const responseText = response.text || '';
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed: AiBaristaRecommendation = JSON.parse(jsonMatch[0]);
      return res.json(parsed);
    } else {
      throw new Error('Could not parse JSON from AI response');
    }
  } catch (err: any) {
    console.error('AI Barista error:', err);
    const recommended = products.slice(0, 2);
    return res.json({
      recommendedProductIds: recommended.map((p) => p.id),
      headline: 'Barista Choice Recommendation',
      reasoning: 'We matched your preference with our signature roasted coffee and handcrafted pastries.',
      pairingSuggestion: 'Perfect balance of rich espresso and buttery pastry.',
      customizationAdvice: 'Ask for oat milk and light ice for an ultra smooth taste.',
    });
  }
});

// Vite Middleware for Development / Static for Production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Artisan Roast Café server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
